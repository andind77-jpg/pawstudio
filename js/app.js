const SHIPPING = 9.99, KEY = 'pawstudio-cart';
const $ = s => document.querySelector(s);
const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const find = id => PRODUCTS.find(p => p.id === id);
const priceOf = (p, size) => p.sizePrices?.[size] ?? p.sale ?? p.price;
const priceHTML = p => p.sizePrices ? `<span class="price">From ${money(Math.min(...Object.values(p.sizePrices)))}</span>` : p.sale ? `<span class="price">${money(p.sale)} <s>${money(p.price)}</s></span>` : `<span class="price">${money(p.price)}</span>`;

// Cart stores only id, size, color and quantity. Prices always come from products.js.
let memory = [];
function getCart() {
  try { memory = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
  return memory.filter(i => find(i.id) && i.qty > 0);
}
function saveCart(cart) {
  memory = cart;
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  updateCount();
}
function updateCount() { $('#count').textContent = getCart().reduce((n,i) => n + i.qty, 0); }

const NAV = [
  ['shop', 'Shop'],
  ['mission', 'Our Mission'],
  ['donation', 'Donation'],
  ['behind-the-craft', 'Behind the Craft'],
  ['about', 'Our Story'],
  ['contact', 'Contact']
];
function layout() {
  $('header').innerHTML = `<a class="logo" href="index.html">PAW STUDIO</a>
    <button id="menu" aria-expanded="false">Menu</button>
    <nav>${NAV.map(([f,t]) => `<a href="${f}.html">${t}</a>`).join('')}</nav>
    <a class="bag" href="cart.html">Cart (<span id="count">0</span>)</a>`;
  $('footer').innerHTML = `<div><strong class="logo">PAW STUDIO</strong><p>Comfort With Character.</p></div>
    <p><a href="shipping.html">Shipping & Returns</a><br><a href="contact.html">Contact Us</a><br>© ${new Date().getFullYear()} PAW STUDIO</p>`;
  $('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
  updateCount();
}

// Any element like <div data-grid="cat"> gets filled with matching products.
function grids() {
  document.querySelectorAll('[data-grid]').forEach(el => {
    const f = el.dataset.grid;
    const list = PRODUCTS.filter(p => !p.hidden && (f === 'all' || p.pet === f || p.type === f || (f === 'sale' && p.sale)));
    el.innerHTML = list.map(p => `<a class="card" href="product.html?id=${p.id}">
      <img src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="500">
      <h3>${p.name}</h3>${priceHTML(p)}</a>`).join('');
  });
}

function productPage() {
  const box = $('#product'); if (!box) return;
  const p = find(new URLSearchParams(location.search).get('id'));
  if (!p) { box.innerHTML = '<p>That product was not found. <a href="shop.html">Browse all products</a>.</p>'; return; }
  document.title = `${p.seoTitle || p.name} | PAW STUDIO`;
  $('meta[name=description]').content = p.metaDescription || p.description;
  const canon = document.querySelector('link[rel=canonical]') || document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }));
  canon.href = `https://pawstudio.store/product.html?id=${p.id}`;
  const ld = document.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description,
    image: [p.image, ...(p.photos || [])].map(i => 'https://pawstudio.store/' + i), sku: p.id, brand: { '@type': 'Brand', name: 'PAW STUDIO' },
    offers: { '@type': 'Offer', priceCurrency: 'USD', price: (p.sale ?? p.price).toFixed(2), availability: 'https://schema.org/InStock', url: 'https://pawstudio.store/product.html?id=' + p.id } });
  if (p.collection) document.head.appendChild(ld);
  const choices = (name, list) => `<fieldset><legend>${name}</legend>${list.map(v => `<label class="chip"><input type="radio" name="${name}" value="${v}" required><span>${v}</span></label>`).join('')}</fieldset>`;
  const media = `<img src="${p.image}" alt="${p.alt || p.name}" width="400" height="500">` +
    (p.videos || []).map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('') +
    (p.photos || []).map(src => `<img src="${src}" alt="${p.alt || p.name}, more views" loading="lazy">`).join('');
  const guide = p.sizeGuide ? `<h2>Size guide (inches)</h2><div class="size-wrap"><table class="size-guide"><tr>${(p.guideHead || ['Size','Bust','Shoulder','Top length','Sleeve','Waist','Hips','Pants']).map(h => `<th>${h}</th>`).join('')}</tr>${p.sizeGuide.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><p>${p.guideNote || 'Asian sizing runs small. We suggest ordering 1–2 sizes up. Measurements may vary by about 1 inch, and colors may look slightly different on screen.'}</p>` : '';
  const models = p.models ? `<p>Style</p><p>${p.models.map(([label,id]) => `<a class="model${id === p.id ? ' active' : ''}" href="product.html?id=${id}">${label}</a>`).join(' ')}</p>` : '';
  box.innerHTML = `${p.videos || p.photos ? `<div class="gallery">${media}</div>` : media}
    <form><p><a href="index.html">Home</a> › <a href="shop.html">Shop</a> › <a href="shop.html?cat=${p.category}">${(p.category || '').split('/').pop().replace('-', ' ')}</a></p><h1>${p.name}</h1>${priceHTML(p)}${p.hook ? `<p><strong>${p.hook}</strong></p>` : ''}<p>${p.description}</p>${models}${p.tags ? `<p>Tags: ${p.tags.map(t => `<a href="shop.html?q=${t}">${t}</a>`).join(', ')}</p>` : ''}
    ${choices('Size', p.sizes || SIZES)}${choices('Color', p.colors)}
    <button class="btn">Add to cart</button><p role="status" id="note"></p>${guide}</form>`;
  if (p.colorImages) box.querySelectorAll('input[name=Color]').forEach(r => r.onchange = () => { box.querySelector('img').src = p.colorImages[r.value]; });
  if (p.sizePrices) box.querySelectorAll('input[name=Size]').forEach(r => r.onchange = () => { box.querySelector('form .price').textContent = money(priceOf(p, r.value)); });
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const d = new FormData(e.target), size = d.get('Size'), color = d.get('Color');
    const cart = getCart(), item = cart.find(i => i.id === p.id && i.size === size && i.color === color);
    if (item) item.qty = Math.min(item.qty + 1, 10); else cart.push({id:p.id, size, color, qty:1});
    saveCart(cart);
    $('#note').innerHTML = 'Added to cart. <a href="cart.html">View cart</a>';
  };
}

function cartPage() {
  const box = $('#cart'); if (!box) return;
  const cart = getCart();
  $('#checkout').hidden = !cart.length;
  if (!cart.length) { box.innerHTML = '<p>Your cart is empty. <a href="shop.html">Find your pajamas</a>.</p>'; return; }
  const sub = cart.reduce((s,i) => s + priceOf(find(i.id), i.size) * i.qty, 0);
  box.innerHTML = cart.map((i,n) => { const p = find(i.id); return `<div class="line">
    <img src="${p.image}" alt="" width="80" height="100">
    <div><strong>${p.name}</strong><br><span class="variant"></span><br>${money(priceOf(p, i.size))}</div>
    <input type="number" min="1" max="10" value="${i.qty}" data-n="${n}" aria-label="Quantity of ${p.name}">
    <button class="link" data-remove="${n}">Remove</button></div>`; }).join('') +
    `<p class="totals">Subtotal: ${money(sub)}<br>US shipping: ${money(SHIPPING)}<br><strong>Estimated total: ${money(sub + SHIPPING)}</strong></p>`;
  box.querySelectorAll('.variant').forEach((el,n) => el.textContent = `${cart[n].size} / ${cart[n].color}`);
  box.querySelectorAll('[data-n]').forEach(el => el.onchange = () => {
    cart[el.dataset.n].qty = Math.max(1, Math.min(10, Math.floor(+el.value) || 1)); saveCart(cart); cartPage();
  });
  box.querySelectorAll('[data-remove]').forEach(el => el.onclick = () => { cart.splice(el.dataset.remove,1); saveCart(cart); cartPage(); });
}

// Search on the shop page: shop.html?q=dachshund
function search() {
  const grid = $('[data-grid="all"]'); if (!grid) return;
  const form = document.createElement('form');
  form.innerHTML = '<input type="search" name="q" placeholder="Search: dachshund, cat, shorts" aria-label="Search products"> <button class="btn">Search</button>';
  grid.before(form);
  const q = (new URLSearchParams(location.search).get('q') || '').trim().toLowerCase();
  if (!q) return;
  form.q.value = q;
  const words = q.split(/\s+/).map(w => w.replace(/s$/, ''));
  const textOf = p => ' ' + [p.name, p.pet, p.type, ...(p.tags || [])].join(' ').toLowerCase();
  const ids = PRODUCTS.filter(p => !p.hidden && words.every(w => textOf(p).includes(' ' + w))).map(p => p.id);
  grid.querySelectorAll('.card').forEach(a => { if (!ids.includes(new URL(a.href).searchParams.get('id'))) a.remove(); });
  if (!ids.length) grid.textContent = 'No products found yet. Try another word.';
}

// Category and collection filters. Only groups that have products are shown.
function categories() {
  const grid = $('[data-grid="all"]'); if (!grid) return;
  // Label dibuat otomatis, jadi kategori baru langsung muncul tanpa ubah kode
  const special = {'matching':'Matching Collection','home-living':'Home & Living','for-humans/wallets':'Wallets & Pouches'};
  const labelOf = g => special[g] || g.split('/').pop().split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  const shown = PRODUCTS.filter(p => !p.hidden);
  const inGroup = (p, g) => p.collection === g || p.category === g || (p.category || '').startsWith(g + '/');
  const groups = [...new Set(shown.flatMap(p => [(p.category || '').split('/')[0], p.category, p.collection]).filter(Boolean))].sort();
  const bar = document.createElement('p');
  bar.innerHTML = [`<a href="shop.html">All</a>`, ...groups.map(g => `<a href="shop.html?cat=${g}">${labelOf(g)}</a>`)].join(' · ');
  grid.before(bar);
  const params = new URLSearchParams(location.search), cat = params.get('cat');
  // Halaman Shop tanpa filter: kelompokkan per kategori dengan judul
  if (!cat && !params.get('q')) {
    const cards = [...grid.querySelectorAll('.card')];
    [...new Set(shown.map(p => p.category || 'other'))].sort().forEach(c => {
      const title = Object.assign(document.createElement('h2'), { textContent: labelOf(c) });
      title.style.gridColumn = '1 / -1';
      grid.append(title, ...cards.filter(a => (find(new URL(a.href).searchParams.get('id')).category || 'other') === c));
    });
  }
  if (!cat) return;
  const ids = shown.filter(p => inGroup(p, cat)).map(p => p.id);
  grid.querySelectorAll('.card').forEach(a => { if (!ids.includes(new URL(a.href).searchParams.get('id'))) a.remove(); });
}

layout(); grids(); categories(); search(); productPage(); cartPage();

// PAYPAL CHECKOUT
const form = $('#checkout');
const note = $('#checkout-note');

async function postFunction(name, data) {
 const res = await fetch(`/api/${name}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.error || 'Something went wrong.');
  }

  return result;
}

// Handle return from PayPal
const params = new URLSearchParams(location.search);
const paypalToken = params.get('token');

if (params.get('paypal') === 'cancel') {
  if (note) note.textContent = 'Payment was cancelled. Your cart is still saved.';
}

if (paypalToken) {
  if (note) note.textContent = 'Verifying your PayPal payment...';

  postFunction('capture-order', { orderId: paypalToken })
    .then(result => {
      if (!result.success || result.status !== 'COMPLETED') {
        throw new Error('Payment could not be verified.');
      }

      saveCart([]);
      location.href = 'thanks.html';
    })
    .catch(error => {
      if (note) {
        note.textContent = error.message +
          ' Please contact us before trying to pay again.';
      }
    });
}

// Start checkout
if (form) {
  form.onsubmit = async e => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"], button:not([type])');
    const originalText = button ? button.textContent : '';

    try {
      if (button) {
        button.disabled = true;
        button.textContent = 'Connecting to PayPal...';
      }

      note.textContent = 'Creating your order...';

      const data = new FormData(form);

      const shipping = {
        name: data.get('name'),
        email: data.get('email'),
        address: data.get('address'),
        city: data.get('city'),
        state: data.get('state'),
        zip: data.get('zip')
      };

      const result = await postFunction('create-order', {
        items: getCart(),
        shipping
      });

      if (!result.approvalUrl) {
        throw new Error('PayPal approval link was not received.');
      }

      location.href = result.approvalUrl;

    } catch (error) {
      note.textContent = error.message;

      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  };
}

