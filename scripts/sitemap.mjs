// Writes dist/sitemap.xml after "astro build": every page, with its language alternates as found in the page head.
import fs from 'fs';
import path from 'path';
const SITE = 'https://www.vool.com';
const dist = 'dist';
const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name === 'index.html') pages.push(p);
  }
})(dist);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const urls = [];
for (const file of pages.sort()) {
  const html = fs.readFileSync(file, 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/i.test(html) || /http-equiv="refresh"/i.test(html)) continue;
  const loc = SITE + '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/').replace(/^\.?$/, '') ;
  const canonical = (loc.endsWith('/') ? loc : loc + '/').replace(/([^:])\/\/+$/, '$1/');
  if (canonical.includes('/404/')) continue;
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `    <xhtml:link rel="alternate" hreflang="${m[1]}" href="${esc(m[2])}"/>`);
  urls.push(`  <url>\n    <loc>${esc(canonical)}</loc>\n${alts.join('\n')}${alts.length ? '\n' : ''}  </url>`);
}
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log('sitemap.xml:', urls.length, 'pages');
