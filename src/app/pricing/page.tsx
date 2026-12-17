import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, JsonLd } from '@/components/Section';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Pricing & Quotes — How Prices Work',
  description: `Al Faiz Electric & Hardware gives prices on request. Add products to your cart and send the list by WhatsApp or email, or call ${site.phone} for a quote.`,
  alternates: { canonical: '/pricing/' },
};

const steps = [
  { title: 'Choose your products', text: 'Browse the catalogue and add what you need to the cart. Pick a size or model where the product comes in several.' },
  { title: 'Send the list', text: 'Send the cart to us by WhatsApp or email, or call us with a model number, product list or BOQ.' },
  { title: 'Get your quote', text: 'We reply with the price and availability for your items, including bulk quantities and delivery across the UAE.' },
];

export default function PricingPage() {
  return (
    <div className="footer-gradient-light">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${site.url}/pricing/#webpage`,
          url: `${site.url}/pricing/`,
          name: 'Pricing & Quotes',
          isPartOf: { '@id': `${site.url}/#website` },
          about: { '@id': `${site.url}/#organization` },
        }}
      />
      <div className="wrap pb-20 pt-6">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { label: 'Pricing & Quotes' }]} />
        <div className="mt-8 flex max-w-[720px] flex-col gap-5">
          <span className="eyebrow text-accent">Prices on request</span>
          <h1 className="text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.04] tracking-[-0.035em]">Pricing &amp; quotes</h1>
          <p className="text-[16px] leading-relaxed text-ink-2">
            Prices on this website are given on request, so every quote reflects current stock, quantity and delivery. There is no
            price list to download; the quickest way to a price is to send us the products you need.
          </p>
          <ol className="mt-2 flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-accent ring-1 ring-line-soft">{i + 1}</span>
                <span className="flex flex-col pt-0.5">
                  <span className="text-[15px] font-semibold">{s.title}</span>
                  <span className="text-[14px] text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/collections/all/" className="btn">Browse products</Link>
            <Link href="/cart/" className="btn">Open cart</Link>
            <Link href="/pages/bulk-special-product-request/" className="btn">Bulk &amp; special requests</Link>
          </div>
          <p className="mt-2 text-[14px] text-muted">
            Prefer to talk? Call{' '}
            <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-2">{site.phone}</a> or email{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">{site.email}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
