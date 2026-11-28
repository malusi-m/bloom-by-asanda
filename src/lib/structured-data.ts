import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, BUSINESS } from '../config/site';
import type { Product } from '../data/products';

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.legalName,
  url: SITE_URL,
  image: DEFAULT_OG_IMAGE,
  logo: DEFAULT_OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  telephone: BUSINESS.whatsappIntl,
  email: BUSINESS.email,
  priceRange: BUSINESS.priceRange,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    addressCountry: BUSINESS.addressCountry,
  },
  areaServed: BUSINESS.areaServed,
  currenciesAccepted: 'ZAR',
  paymentAccepted: 'WhatsApp Order, EFT, Cash on Delivery',
});

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en-ZA',
  publisher: { '@id': `${SITE_URL}/#business` },
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
  })),
});

export const productJsonLd = (product: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.description,
  image: `${SITE_URL}${product.image}`,
  category: product.category.join(', '),
  brand: { '@type': 'Brand', name: SITE_NAME },
  // No aggregateRating/review block — there are no real customer reviews
  // yet. Fabricated review markup violates Google's structured data
  // policy and can get rich results manually suppressed. Add this back
  // once genuine reviews exist.
  offers: {
    '@type': 'Offer',
    url: `${SITE_URL}/shop`,
    priceCurrency: 'ZAR',
    price: product.price,
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    areaServed: 'ZA',
  },
});

export const productListJsonLd = (products: Product[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: productJsonLd(product),
  })),
});
