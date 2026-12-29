// Membuat sitemap.xml dari halaman HTML, js/products.js, dan js/posts.js
const fs = require('fs'), vm = require('vm');
const SITE = 'https://www.pawstudio.store';
const read = f => fs.readFileSync(f, 'utf8');

// Halaman: ambil canonical; lewati halaman noindex dan halaman transaksi
const skip = ['404.html', 'cart.html', 'thanks.html', 'product.html'];
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html') && !skip.includes(f)).sort()
  .map(read).filter(s => !/name="robots"[^>]*noindex/i.test(s))
  .map(s => s.match(/rel="canonical" href="([^"]+)"/)?.[1]).filter(Boolean);

// Produk: aturan tampil sama dengan app.js (tidak hidden, bukan contoh .svg)
const products = vm.runInNewContext(read('js/products.js') + '\n;PRODUCTS', {})
  .filter(p => !p.hidden && !p.image.endsWith('.svg'))
  .map(p => `${SITE}/product?id=${encodeURIComponent(p.id)}`);
if (!products.length) throw new Error('Tidak ada produk terbaca, sitemap tidak diubah.');

// Artikel blog (format sama dengan yang dibaca app.js)
const match = fs.existsSync('js/posts.js') && read('js/posts.js').match(/const POSTS = (\[[\s\S]*\]);/);
const posts = match ? JSON.parse(match[1]).map(b => `${SITE}/blog?post=${encodeURIComponent(b.slug)}`) : [];

const urls = [...new Set([...pages, ...products, ...posts])];
const esc = u => u.replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${esc(u)}</loc></url>\n`).join('') + '</urlset>\n');
console.log(`${pages.length} halaman, ${products.length} produk, ${posts.length} artikel`);
