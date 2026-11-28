// Central place for site-wide SEO facts. Update SITE_URL once you have your
// real production domain (Cloudflare Pages / custom domain) and it flows
// through every meta tag, canonical link and structured-data block.
//
// NOTE: public/sitemap.xml, public/robots.txt, index.html and
// scripts/generate-static-pages.mjs are static files/scripts that can't
// import this — if you change SITE_URL here, update those four to match
// (see the comment at the top of each).

// Flip this to `true` only once the real domain above is bought, DNS is
// pointed at your host, and you're ready for Google to actually index the
// site. Until then it stays `false` so that if you deploy to a temporary
// URL (Cloudflare's *.pages.dev, GitHub Pages, etc.) to test or show a
// client, search engines are told not to index it — this avoids Google
// indexing the wrong URL now and splitting/losing ranking signal once you
// move to the real domain later. This does NOT stop people opening the
// link you send them; it only asks well-behaved crawlers not to index it.
export const IS_LAUNCHED = true;

export const SITE_URL = 'https://www.bloombyasanda.co.za';
export const SITE_NAME = 'Bloom by Asanda';
export const SITE_TAGLINE = 'Online handbags in Durban, South Africa';

export const DEFAULT_DESCRIPTION =
  'Shop for handbags online from Bloom, a Durban-based handbag boutique. Totes, crossbody bags, mini bags and clutches, with secure checkout and nationwide delivery across South Africa via WhatsApp ordering.';

export const DEFAULT_KEYWORDS = [
  'handbags Durban',
  'handbags online South Africa',
  'buy handbags online Durban',
  'ladies handbags Durban',
  'crossbody bags South Africa',
  'tote bags online',
  'leather handbags Durban',
  'affordable handbags South Africa',
  'handbag boutique KwaZulu-Natal',
  'WhatsApp shopping Durban',
];

export const BUSINESS = {
  legalName: 'Bloom by Asanda',
  whatsappNumber: '27750443440',
  whatsappIntl: '+27750443440',
  email: 'info@bloombyasanda.co.za',
  addressLocality: 'Durban',
  addressRegion: 'KwaZulu-Natal',
  addressCountry: 'ZA',
  areaServed: ['Durban', 'Pietermaritzburg', 'KwaZulu-Natal', 'South Africa'],
  priceRange: 'R R R',
};

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
