// Sitemap is built from products.js and posts.js, so new items appear automatically.
import { esc, url, isLive, loadList } from './_shared.js';
import { DESIGNS, motifPath } from './_designs.js';

export async function onRequestGet({ request, env }) {
  const products = (await loadList(request, env, '/js/products.js', 'PRODUCTS')).filter(isLive);
  const posts = await loadList(request, env, '/js/posts.js', 'POSTS');
  const pages = ['', 'shop', 'cats', 'dogs', 'sleepwear', 'about', 'mission', 'donation', 'behind-the-craft', 'contact', 'shipping', 'privacy', 'terms', 'disclaimer'];
  const entry = (path, extra = '') => `<url><loc>${esc(url(path))}</loc>${extra}</url>`;
  const media = p => [...new Set([p.image, ...(p.photos || [])])].map(i => `<image:image><image:loc>${esc(url(i))}</image:loc></image:image>`).join('') +
    (p.videos || []).map(v => `<video:video><video:thumbnail_loc>${esc(url(v.poster))}</video:thumbnail_loc><video:title>${esc(p.name)}</video:title><video:description>${esc(p.metaDescription || p.name)}</video:description><video:content_loc>${esc(url(v.src))}</video:content_loc></video:video>`).join('');
  const motifs = products.flatMap(p => Object.keys(DESIGNS[p.id] || {}).filter(d => p.colorImages?.[d])
    .map(d => entry(motifPath(p.id, d), `<image:image><image:loc>${esc(url(p.colorImages[d]))}</image:loc></image:image>`)));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${[...pages.map(p => entry(p)), ...products.map(p => entry(`product?id=${p.id}`, media(p))), ...motifs,
  ...(posts.length ? [entry('blog'), ...posts.map(b => entry(`blog?post=${b.slug}`))] : [])].join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
