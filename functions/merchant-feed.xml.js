// Feed Google Merchant Center, dibuat otomatis dari products.js (satu baris per warna/desain dan ukuran).
import { esc, url, isLive, loadList } from './_shared.js';

// Nama "warna" di products.js yang sebenarnya nama desain -> warna untuk Google. Periksa dengan foto aslinya.
const DESIGN_COLOR = { 'dachshund-short-sleeve-pajamas-for-women': 'Multicolor', 'dachshund-print-t-shirt-for-women': 'White', 'dachshund-slippers-for-women': 'White/Black/Brown' };

const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const tag = (name, value) => value ? `<g:${name}>${esc(String(value))}</g:${name}>` : '';

function items(p) {
  const kids = (p.tags || []).includes('kids');
  const wearable = p.category !== 'home-living';
  return (p.colors?.length ? p.colors : ['']).flatMap(color => (p.sizes || []).map(size => {
    const price = p.sizePrices?.[size] ?? p.sale ?? p.price;
    const was = p.wasPrices?.[size];
    const image = p.colorImages?.[color] || p.image;
    const extra = (p.photos || []).filter(i => i !== image).slice(0, 10);
    const design = DESIGN_COLOR[p.id];
    const link = url(`product?id=${p.id}`) + `&size=${encodeURIComponent(size)}&color=${encodeURIComponent(color)}`;
    return '<item>' +
      tag('id', `${p.id.slice(0, 40)}-${hash(`${p.id}|${color}|${size}`)}`) +
      tag('item_group_id', p.id.slice(0, 50)) +
      tag('title', `${p.name} - ${[color, size].filter(Boolean).join(', ')}`.slice(0, 150)) +
      tag('description', p.description) +
      tag('link', link) +
      tag('image_link', url(image)) +
      extra.map(i => tag('additional_image_link', url(i))).join('') +
      tag('availability', 'in_stock') +
      tag('condition', 'new') +
      tag('price', `${(was > price ? was : price).toFixed(2)} USD`) +
      (was > price ? tag('sale_price', `${price.toFixed(2)} USD`) : '') +
      tag('brand', 'PAW STUDIO') +
      tag('identifier_exists', 'no') +
      tag('color', design || color) +
      (design ? tag('pattern', color) : '') +
      tag('size', size) +
      (p.type === 'footwear' ? tag('size_system', 'EU') : '') +
      (wearable ? tag('gender', kids ? 'unisex' : 'female') + tag('age_group', kids ? 'kids' : 'adult') : '') +
      tag('product_type', p.category) +
      '</item>';
  }));
}

export async function onRequestGet({ request, env }) {
  const products = (await loadList(request, env, '/js/products.js', 'PRODUCTS')).filter(isLive);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel>
<title>PAW STUDIO</title><link>${esc(url(''))}</link><description>PAW STUDIO products</description>
${products.flatMap(items).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
