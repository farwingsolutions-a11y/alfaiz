// Structured data for the shop (Google Business / local search). Used on the home and contact pages.
import { site } from './site';

/** BMW Road, Industrial Area 1, Sharjah (plus code 8C92+M4). */
const GEO = { latitude: 25.3194, longitude: 55.4003 };

export function storeSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HardwareStore',
    parentOrganization: { '@id': `${site.url}/#organization` },
    '@id': `${site.url}/#store`,
    name: site.name,
    legalName: site.legal,
    url: site.url,
    image: `${site.url}/images/hero.jpg`,
    logo: `${site.url}/icon.svg`,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.since),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: 'Sharjah',
      addressCountry: 'AE',
    },
    geo: { '@type': 'GeoCoordinates', ...GEO },
    areaServed: ['AE', 'OM', 'SA', 'IQ', 'MV', 'CD', 'KE', 'MU'],
    hasMap: site.mapsUrl,
    sameAs: [site.instagram],
  };
}

/** Plain Organization node (first JSON-LD block on the home page) so crawlers and agents read name, url, phone and address directly. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legal,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/images/hero.jpg`,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.since),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: 'Sharjah',
      addressCountry: 'AE',
    },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: site.phone, email: site.email, areaServed: 'AE' }],
    sameAs: [site.instagram],
  };
}
