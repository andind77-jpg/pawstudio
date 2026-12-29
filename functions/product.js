// Gives every product its own title, description, images and structured data for Google.
import { esc, url, loadList } from './_shared.js';

export async function onRequestGet({ request, env, next }) {
  const page = await next();
  const id = new URL(request.url).searchParams.get('id');
  const p = (await loadList(request, env, '/js/products.js', 'PRODUCTS')).find(x => x.id === id);
  const missing = !p || p.image.endsWith('.svg');
  if (missing) return new HTMLRewriter()
    .on('head', { element: e => e.append('<meta name="robots" content="noindex">', { html: true }) })
    .transform(new Response(page.body, { status: 404, headers: page.headers }));

  const link = url(`product?id=${p.id}`);
  const images = [...new Set([p.image, ...(p.photos || [])])];
  const prices = p.sizePrices ? Object.values(p.sizePrices) : [p.sale ?? p.price];
  const data = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, sku: p.id,
    image: images.map(url), brand: { '@type': 'Brand', name: 'PAW STUDIO' },
    offers: { '@type': 'Offer', url: link, priceCurrency: 'USD', price: Math.min(...prices).toFixed(2), availability: 'https://schema.org/InStock' } };
  const head = `<link rel="canonical" href="${link}">
<meta property="og:type" content="product"><meta property="og:title" content="${esc(p.name)}">
<meta property="og:image" content="${url(p.image)}"><meta property="og:url" content="${link}">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  // Visible before JavaScript runs; app.js then replaces it with the interactive version.
  const body = `<div><h1>${esc(p.name)}</h1><p>$${Math.min(...prices).toFixed(2)}</p><p>${esc(p.description)}</p>
${images.map(i => `<img src="/${esc(i)}" alt="${esc(p.alt || p.name)}" loading="lazy">`).join('')}
${(p.videos || []).map(v => `<video src="/${esc(v.src)}" poster="/${esc(v.poster)}" controls preload="none"></video>`).join('')}</div>`;

  return new HTMLRewriter()
    .on('title', { element: e => e.setInnerContent(`${p.seoTitle || p.name} | PAW STUDIO`) })
    .on('meta[name="description"]', { element: e => e.setAttribute('content', p.metaDescription || p.description) })
    .on('head', { element: e => e.append(head, { html: true }) })
    .on('#product', { element: e => e.setInnerContent(body, { html: true }) })
    .transform(page);
}
