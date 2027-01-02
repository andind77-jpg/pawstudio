// Gives every product its own title, description, images and structured data for Google.
import { esc, url, loadList } from './_shared.js';
import { DESIGNS, motifPath } from './_designs.js';

export async function onRequestGet({ request, env, next }) {
  const page = await next();
  const id = new URL(request.url).searchParams.get('id');
  const p = (await loadList(request, env, '/js/products.js', 'PRODUCTS')).find(x => x.id === id);
  const missing = !p || p.image.endsWith('.svg');
  if (missing) return new HTMLRewriter()
    .on('head', { element: e => e.append('<meta name="robots" content="noindex">', { html: true }) })
    .transform(new Response(page.body, { status: 404, headers: page.headers }));

  const color = new URL(request.url).searchParams.get('color');
  // A motif with its own entry in _designs.js gets its own title, description and canonical address.
  const motif = p.colors?.includes(color) && p.colorImages?.[color] ? DESIGNS[p.id]?.[color] : null;
  const name = motif ? motif[0] : p.name;
  const text = motif ? motif[1] : p.description;
  const link = url(motif ? motifPath(p.id, color) : `product?id=${p.id}`);
  const images = [...new Set([motif ? p.colorImages[color] : p.image, p.image, ...(p.photos || [])])];
  const prices = p.sizePrices ? Object.values(p.sizePrices) : [p.sale ?? p.price];
  const data = { '@context': 'https://schema.org', '@type': 'Product', name, description: text, sku: motif ? `${p.id}-${color}` : p.id,
    image: images.map(url), brand: { '@type': 'Brand', name: 'PAW STUDIO' },
    offers: { '@type': 'Offer', url: link, priceCurrency: 'USD', price: Math.min(...prices).toFixed(2), availability: 'https://schema.org/InStock' } };
  const head = `<link rel="canonical" href="${esc(link)}"${motif ? ` data-title="${esc(name)}" data-description="${esc(text)}"` : ''}>
<meta property="og:type" content="product"><meta property="og:title" content="${esc(name)}">
<meta property="og:image" content="${url(p.colorImages?.[color] || p.image)}"><meta property="og:url" content="${esc(motif || !p.colors?.includes(color) ? link : `${link}&color=${encodeURIComponent(color)}`)}">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  // Visible before JavaScript runs; app.js then replaces it with the interactive version.
  const body = `<div><h1>${esc(name)}</h1><p>$${Math.min(...prices).toFixed(2)}</p><p>${esc(text)}</p>
${images.map(i => `<img src="/${esc(i)}" alt="${esc(p.alt || p.name)}" loading="lazy">`).join('')}
${(p.videos || []).map(v => `<video src="/${esc(v.src)}" poster="/${esc(v.poster)}" controls preload="none"></video>`).join('')}</div>`;

  return new HTMLRewriter()
    .on('title', { element: e => e.setInnerContent(`${motif ? name : p.seoTitle || p.name} | PAW STUDIO`) })
    .on('meta[name="description"]', { element: e => e.setAttribute('content', motif ? text : p.metaDescription || p.description) })
    .on('head', { element: e => e.append(head, { html: true }) })
    .on('#product', { element: e => e.setInnerContent(body, { html: true }) })
    .transform(page);
}
