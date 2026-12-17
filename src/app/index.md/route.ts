import { collections, products } from '@/lib/catalog';
import { site } from '@/data/site';

export const dynamic = 'force-static';

/** /index.md — the homepage as Markdown. Served for `Accept: text/markdown` requests to / (see public/.htaccess). */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const picked = products.filter((p) => p.featured).sort((a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0));
  const featured = (picked.length ? picked : products.filter((p) => p.images.length)).slice(0, 8);
  const cats = collections.filter((c) => c.kind === 'category').sort((a, b) => b.count - a.count).slice(0, 12);
  const brands = collections.filter((c) => c.kind === 'brand').sort((a, b) => b.count - a.count).slice(0, 12);

  const text = [
    `# ${site.name}`,
    '',
    `${site.name} is a tools and industrial hardware supplier in ${site.city}, ${site.country}, serving businesses and workshops across the UAE and exporting to ${site.exportCountries.join(', ')}. Genuine power tools, hand tools, compressors, welding, safety and site equipment from ${brands.slice(0, 4).map((b) => b.title).join(', ')} and more. Supplying UAE trades since ${site.since}.`,
    '',
    '## Prices',
    `Prices are given on request. Send your product list by WhatsApp, email or phone. See [Pricing and quotes](${u('/pricing/')}).`,
    '',
    '## Contact',
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Address: ${site.street}, ${site.city}, ${site.country}`,
    `- [Contact page](${u('/pages/contact/')})`,
    '',
    '## Featured products',
    ...featured.map((p) => `- [${p.name}](${u(`/products/${p.handle}/`)})${p.brand ? ` (${p.brand})` : ''}`),
    '',
    '## Categories',
    ...cats.map((c) => `- [${c.title}](${u(`/collections/${c.handle}/`)}): ${c.count} products`),
    '',
    '## Brands',
    ...brands.map((c) => `- [${c.title}](${u(`/collections/${c.handle}/`)}): ${c.count} products`),
    '',
    '## More',
    `- [All products](${u('/collections/all/')}) (${products.length} products)`,
    `- [About us](${u('/pages/about-us/')})`,
    `- [FAQ](${u('/pages/faq/')})`,
    `- [Bulk and special product requests](${u('/pages/bulk-special-product-request/')})`,
    `- [llms.txt](${u('/llms.txt')}) and [sitemap](${u('/sitemap.xml')})`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
