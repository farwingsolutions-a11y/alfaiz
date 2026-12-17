'use client';

import { useEffect } from 'react';
import { loadIndex, runSearch } from '@/lib/search';
import { site } from '@/data/site';

type ToolResult = { content: { type: 'text'; text: string }[] };
type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = { registerTool?: (t: Tool) => unknown; unregisterTool?: (name: string) => void };

const text = (v: unknown): ToolResult => ({ content: [{ type: 'text', text: typeof v === 'string' ? v : JSON.stringify(v, null, 2) }] });

const tools: Tool[] = [
  {
    name: 'search_products',
    description: `Search the ${site.short} product catalogue (tools and industrial hardware, Sharjah UAE) by product name, brand or category. Returns name, brand, availability and page URL. Prices are on request.`,
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What to look for, e.g. "dewalt angle grinder" or "air compressor 100L"' },
        limit: { type: 'number', description: 'Maximum number of products to return (default 8, max 20)' },
      },
      required: ['query'],
    },
    annotations: { readOnlyHint: true },
    async execute(args) {
      const q = String(args.query || '').trim();
      if (!q) return text('Provide a search query.');
      const limit = Math.min(Math.max(Number(args.limit) || 8, 1), 20);
      const res = runSearch(await loadIndex(), q, { products: limit, collections: 3 });
      return text({
        total: res.total,
        products: res.products.map((p) => ({ name: p.n, brand: p.b, available: !!p.a, url: `${site.url}/products/${p.h}/`, price: 'on request' })),
        categories: res.collections.map((c) => ({ title: c.t, url: `${site.url}/collections/${c.h}/` })),
      });
    },
  },
  {
    name: 'get_contact_details',
    description: `Get ${site.short}'s phone, WhatsApp, email and address, and how to request a quote.`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      return text({
        name: site.name,
        phone: site.phone,
        whatsapp: `https://wa.me/${site.whatsapp}`,
        email: site.email,
        address: `${site.street}, ${site.city}, ${site.country}`,
        quotes: `Prices are on request: send the product list by WhatsApp or email. ${site.url}/pricing/`,
      });
    },
  },
  {
    name: 'open_product_page',
    description: 'Open a product page in this browser tab, where the user can pick a size and add it to the cart for a quote. Use the product URL or handle returned by search_products.',
    inputSchema: {
      type: 'object',
      properties: { handle: { type: 'string', description: 'Product handle (the part of the URL after /products/) or the full product URL' } },
      required: ['handle'],
    },
    async execute(args) {
      const m = /\/products\/([^/?#]+)/.exec(String(args.handle || ''));
      const handle = (m ? m[1] : String(args.handle || '')).trim().toLowerCase();
      if (!/^[a-z0-9][a-z0-9-]*$/.test(handle)) return text('That is not a valid product handle.');
      window.location.assign(`/products/${handle}/`);
      return text(`Opening /products/${handle}/`);
    },
  },
];

/** WebMCP: lets in-browser agents search the catalogue, read contact details and open a product page. Skipped when the browser has no navigator.modelContext. */
export function WebMcp() {
  useEffect(() => {
    const mc = (navigator as unknown as { modelContext?: ModelContext }).modelContext;
    if (!mc || typeof mc.registerTool !== 'function') return;
    const done: string[] = [];
    for (const t of tools) {
      try {
        mc.registerTool(t);
        done.push(t.name);
      } catch {
        /* already registered, or this browser rejects the tool */
      }
    }
    return () => {
      for (const n of done) {
        try {
          mc.unregisterTool?.(n);
        } catch {
          /* ignore */
        }
      }
    };
  }, []);
  return null;
}
