'use client';

// A product page is built once per deploy. If the product was edited in the admin after that build (photo, price, name,
// description, sizes…), the visitor's browser notices (one small cached request, see live-cache.ts) and shows the saved
// version straight away — no redeploy needed. Until then, and if Supabase can't be reached, the built page stays.

import { useEffect, useState, type ReactNode } from 'react';
import { loadProduct } from '@/lib/live-products';
import { LiveProductPage } from './LiveProductPage';

export function ProductFresh({ handle, updatedAt, children }: { handle: string; updatedAt: string; children: ReactNode }) {
  const [fresh, setFresh] = useState(false);
  useEffect(() => {
    let alive = true;
    loadProduct(handle)
      .then((p) => {
        if (!alive || !p?.updatedAt) return;
        if (Date.parse(p.updatedAt) > Date.parse(updatedAt) + 1000) setFresh(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [handle, updatedAt]);
  return fresh ? <LiveProductPage handle={handle} /> : <>{children}</>;
}
