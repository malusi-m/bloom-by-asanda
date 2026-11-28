// Runs automatically after `npm run build` (see package.json "postbuild").
//
// Why this exists: this site is a client-rendered React SPA. react-helmet-async
// (see src/components/seo/seo.tsx) updates <title>/<meta> tags correctly for
// Google, which executes JavaScript before indexing — but link-preview
// scrapers (WhatsApp, Facebook, X/Twitter, iMessage) and some simpler bots
// fetch raw HTML and never run the JS, so they'd only ever see the homepage's
// static tags from index.html, even when someone shares a /shop link.
//
// This script fixes that cheaply, without a full SSR setup: it takes the
// already-built dist/index.html and stamps out a real dist/<route>/index.html
// per extra route, with that route's own title/description/OG tags baked in
// as plain HTML. Cloudflare Pages (and most static hosts) serve an exact
// matching file over the SPA fallback in _redirects, so /shop gets its own
// real meta tags on first load while React Router still owns navigation
// after that.
//
// Add a new entry to ROUTES any time a new top-level route is added to the
// app, keeping title/description in sync with that page's <Seo /> props.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST_DIR = resolve(__dirname, '..', 'dist');
const SITE_URL = 'https://www.bloombyasanda.co.za';

const ROUTES = [
  {
    path: 'shop',
    title: 'Shop All Handbags Online | Bloom by Asanda Durban',
    description:
      'Browse the full Bloom handbag collection online — totes, crossbody bags, mini bags and clutches, handcrafted and delivered nationwide across South Africa from our Durban studio.',
  },
  {
    path: 'about',
    title: 'About Us | Bloom by Asanda Durban',
    description:
      'The story behind Bloom by Asanda — a Durban-based handbag boutique built on handpicked pieces, direct WhatsApp service, and nationwide delivery across South Africa.',
  },
  {
    path: 'contact',
    title: 'Contact Us | Bloom by Asanda Durban',
    description:
      'Get in touch with Bloom by Asanda, a handcrafted handbag boutique based in Durban, South Africa. Send a query by email or reach us directly on WhatsApp.',
  },
];

function injectRouteMeta(html, route) {
  const fullTitle = route.title;
  const url = `${SITE_URL}/${route.path}`;

  return html
    .replace(/<title>.*?<\/title>/, `<title>${fullTitle}</title>`)
    .replace(/(<meta name="description" content=")(.*?)(")/, `$1${route.description}$3`)
    .replace(/(<link rel="canonical" href=")(.*?)(")/, `$1${url}$3`)
    .replace(/(<meta property="og:title" content=")(.*?)(")/, `$1${fullTitle}$3`)
    .replace(/(<meta property="og:description" content=")(.*?)(")/, `$1${route.description}$3`)
    .replace(/(<meta property="og:url" content=")(.*?)(")/, `$1${url}$3`)
    .replace(/(<meta name="twitter:title" content=")(.*?)(")/, `$1${fullTitle}$3`)
    .replace(/(<meta name="twitter:description" content=")(.*?)(")/, `$1${route.description}$3`);
}

function main() {
  const templatePath = resolve(DIST_DIR, 'index.html');
  let template;
  try {
    template = readFileSync(templatePath, 'utf-8');
  } catch {
    console.warn('[generate-static-pages] dist/index.html not found, skipping.');
    return;
  }

  for (const route of ROUTES) {
    const html = injectRouteMeta(template, route);
    const outDir = resolve(DIST_DIR, route.path);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(resolve(outDir, 'index.html'), html);
    console.log(`[generate-static-pages] wrote dist/${route.path}/index.html`);
  }

  // GitHub Pages has no server-side rewrites like Cloudflare/Netlify's
  // _redirects. The standard workaround is serving a 404.html that's really
  // just index.html again — GitHub Pages returns it (with a 404 status, but
  // the browser still runs the JS) for any path it can't find a physical
  // file for, and React Router then reads the URL and renders the right
  // page client-side. Harmless if you end up on Cloudflare/Netlify instead.
  writeFileSync(resolve(DIST_DIR, '404.html'), template);
  console.log('[generate-static-pages] wrote dist/404.html (GitHub Pages SPA fallback)');
}

main();
