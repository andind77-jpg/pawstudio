const SHIPPING = 9.99, KEY = 'pawstudio-cart';
const $ = s => document.querySelector(s);
const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const find = id => PRODUCTS.find(p => p.id === id);
const priceOf = (p, size, color) => p.variantPrices?.[color]?.[size] ?? p.sizePrices?.[size] ?? p.sale ?? p.price;
// PROMO: the charged price is "sizePrices". A crossed-out price shows only for sizes listed
// in "wasPrices" with a higher number. Optional "promoLabel", e.g. "Launch Sale".
const tag = (p, size, color, from) => { const n = priceOf(p, size, color), was = p.wasPrices?.[size];
  return `${from ? 'From ' : ''}${money(n)}${was > n ? ` <s>${money(was)}</s> <small>${p.promoLabel || 'Sale'}</small>` : ''}`; };
// Price for the current choice; "From" the lowest one while choices are still open.
const priceInner = (p, size, color) => {
  const all = (size ? [size] : p.sizes || SIZES).flatMap(s => (color ? [color] : p.colors || ['']).map(c => [s, c]));
  const low = all.reduce((x, y) => priceOf(p, ...y) < priceOf(p, ...x) ? y : x);
  return tag(p, ...low, all.some(v => priceOf(p, ...v) !== priceOf(p, ...low)));
};
const priceHTML = p => `<span class="price">${priceInner(p)}</span>`;

// Old sample products (.svg drawings) stay out of listings.
PRODUCTS.forEach(p => { if (p.image.endsWith('.svg')) p.hidden = true; });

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
    <p class="foot-links"><a href="/blog">Blog</a> <a href="/shipping">Shipping & Returns</a> <a href="/privacy">Privacy Policy</a> <a href="/terms">Terms of Service</a> <a href="/disclaimer">Disclaimer</a> <a href="/contact">Contact Us</a> <span>© ${new Date().getFullYear()} PAW STUDIO</span></p>`;
  $('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
  updateCount();
}

// Any element like <div data-grid="cat"> gets filled with matching products.
function grids() {
  document.querySelectorAll('[data-grid]').forEach(el => {
    const f = el.dataset.grid;
    const list = f === 'latest' ? PRODUCTS.filter(p => !p.hidden).reverse() : PRODUCTS.filter(p => !p.hidden && (f === 'all' || p.pet === f || p.type === f || (f === 'sale' && p.sale)));
    el.innerHTML = list.map(p => `<a class="card" href="product.html?id=${p.id}">
      <img src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="500">
      <h3>${p.name}</h3>${priceHTML(p)}</a>`).join('');
  });
}

function productPage() {
  const box = $('#product'); if (!box) return;
  const p = find(new URLSearchParams(location.search).get('id'));
  if (!p) { box.innerHTML = '<p>That product was not found. <a href="shop.html">Browse all products</a>.</p>'; return; }
  // On a motif page the server already set the title, description and canonical address.
  const motif = $('link[rel=canonical][data-title]');
  if (!motif) {
  document.title = `${p.seoTitle || p.name} | PAW STUDIO`;
  $('meta[name=description]').content = p.metaDescription || p.description;
  const canon = document.querySelector('link[rel=canonical]') || document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }));
  canon.href = `https://www.pawstudio.store/product?id=${p.id}`;
  }
  const ld = document.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description,
    image: [p.image, ...(p.photos || [])].map(i => 'https://pawstudio.store/' + i), sku: p.id, brand: { '@type': 'Brand', name: 'PAW STUDIO' },
    offers: { '@type': 'Offer', priceCurrency: 'USD', price: (p.sale ?? p.price).toFixed(2), availability: 'https://schema.org/InStock', url: 'https://pawstudio.store/product.html?id=' + p.id } });
  if (p.collection && !$('script[type="application/ld+json"]')) document.head.appendChild(ld);
  const choices = (name, list) => `<fieldset><legend>${name === 'Color' ? p.optionName || name : name}</legend>${list.map(v => `<label class="chip"><input type="radio" name="${name}" value="${v}" required><span>${name === 'Color' && p.colorImages?.[v] ? `<img class="swatch" src="${p.colorImages[v]}" alt="">` : ''}${v}</span></label>`).join('')}</fieldset>`;
  const media = `<img src="${p.image}" alt="${p.alt || p.name}" width="400" height="500">` +
    (p.videos || []).map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('') +
    (p.photos || []).map(src => `<img src="${src}" alt="${p.alt || p.name}, more views" loading="lazy">`).join('');
  const guide = p.sizeGuide ? `<h2>Size guide (inches)</h2><div class="size-wrap"><table class="size-guide"><tr>${(p.guideHead || ['Size','Bust','Shoulder','Top length','Sleeve','Waist','Hips','Pants']).map(h => `<th>${h}</th>`).join('')}</tr>${p.sizeGuide.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><p>${p.guideNote || 'Asian sizing runs small. We suggest ordering 1–2 sizes up. Measurements may vary by about 1 inch, and colors may look slightly different on screen.'}</p>` : '';
  const models = p.models ? `<p>Style</p><p>${p.models.map(([label,id]) => `<a class="model${id === p.id ? ' active' : ''}" href="product.html?id=${id}">${find(id) ? `<img src="${find(id).image}" alt="">` : ''}${label}</a>`).join(' ')}</p>` : '';
  box.innerHTML = `${p.videos || p.photos ? `<div class="gallery">${media}</div>` : media}
    <form><h1>${motif ? motif.dataset.title : p.name}</h1>${models}${choices('Color', p.colors)}${choices('Size', p.sizes || SIZES)}
    <button class="btn">Add to cart</button><div role="status" id="note"></div>${p.hook ? `<p><strong>${p.hook}</strong></p>` : ''}<p>${p.description}</p>${p.tags ? `<p>Tags: ${p.tags.map(t => `<a href="shop.html?q=${t}">${t}</a>`).join(', ')}</p>` : ''}<p><a href="index.html">Home</a> › <a href="shop.html">Shop</a> › <a href="shop.html?cat=${p.category}">${(p.category || '').split('/').pop().replace('-', ' ')}</a></p>${guide}</form>`;
  slider(box, p);
  // Every choice has its own link: ?id=...&color=...&size=...
  const wanted = new URLSearchParams(location.search), f = box.querySelector('form');
  f.addEventListener('change', e => {
    const key = { Color: 'color', Size: 'size' }[e.target.name]; if (!key) return;
    const u = new URL(location.href); u.searchParams.set(key, e.target.value); history.replaceState(null, '', u);
  });
  for (const [key, name] of [['color', 'Color'], ['size', 'Size']]) {
    const input = [...f.querySelectorAll(`input[name=${name}]`)].find(i => i.value === wanted.get(key));
    if (input) { input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  // Big price box above the button; both prices follow the chosen size and colour.
  box.querySelector('form .btn').insertAdjacentHTML('beforebegin', `<div class="price-box" role="status"><small>Price</small>${priceHTML(p)}</div>`);
  box.querySelector('form').addEventListener('change', e => {
    const d = new FormData(e.currentTarget);
    box.querySelectorAll('form .price').forEach(el => el.innerHTML = priceInner(p, d.get('Size'), d.get('Color')));
    box.querySelector('.price-box').animate([{ transform: 'scale(1.04)', background: '#fde7ec' }, { transform: 'none' }], 500);
  });
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const d = new FormData(e.target), size = d.get('Size'), color = d.get('Color');
    const cart = getCart(), item = cart.find(i => i.id === p.id && i.size === size && i.color === color);
    if (item) item.qty = Math.min(item.qty + 1, 10); else cart.push({id:p.id, size, color, qty:1});
    saveCart(cart);
    $('#note').innerHTML = `<div class="added"><strong>✓ Added to your cart!</strong><p>Next step: open your cart, fill in your shipping details, then pay with PayPal.</p><a class="go" href="cart.html">Go to cart &amp; checkout</a><a href="shop.html">Continue shopping</a></div>`;
    $('#note').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
}

// One large photo at a time: swipe it, use the arrows, or pick a colour.
function slider(box, p) {
  const track = box.querySelector('.gallery') || box.querySelector(':scope > img');
  const wrap = document.createElement('div'); wrap.className = 'slider';
  const strip = document.createElement('div'); strip.className = 'slides';
  strip.append(...(track.matches('img') ? [track] : track.children));
  if (track.matches('.gallery')) track.remove();
  wrap.append(strip); box.prepend(wrap);
  const slides = [...strip.children];
  let now = 0;
  const count = Object.assign(document.createElement('span'), { className: 'count' });
  // All other photos sit small under the big one. The one clicked swaps places with the big one.
  const thumbs = Object.assign(document.createElement('div'), { className: 'thumbs' });
  let shown = 0;
  const styles = (p.models || []).filter(([, id]) => id !== p.id && find(id))
    .flatMap(([label, id]) => [find(id).image, ...(find(id).photos || [])].map(src => [label, id, src]));
  let picks = slides.map((s, i) => i).slice(1);
  thumbs.style.gridTemplateColumns = `repeat(${Math.min(5, Math.max(3, picks.length + styles.length))}, 1fr)`;
  const draw = () => thumbs.replaceChildren(...picks.map(n => {
    const s = slides[n], video = s.tagName === 'VIDEO';
    const b = Object.assign(document.createElement('button'), { type: 'button', className: video ? 'video' : '' });
    b.setAttribute('aria-label', `${video ? 'Show video' : 'Show photo'} ${n + 1}`);
    b.append(Object.assign(document.createElement('img'), { src: video ? s.getAttribute('poster') || p.image : s.getAttribute('src'), alt: '' }));
    b.onclick = () => show(n);
    return b;
  }), ...styles.map(([label, id, src]) => {
    // Photos of the other style. Clicking opens that style, so the cart gets the right item.
    const link = Object.assign(document.createElement('a'), { href: `product.html?id=${id}`, className: 'other-style' });
    link.append(Object.assign(document.createElement('img'), { src, alt: `${label} style` }), Object.assign(document.createElement('span'), { textContent: label }));
    return link;
  }));
  const sync = () => { if (now === shown) return; const i = picks.indexOf(now); if (i >= 0) picks[i] = shown; shown = now; draw(); };
  const show = n => {
    now = (n + slides.length) % slides.length;
    strip.scrollTo({ left: now * strip.clientWidth, behavior: 'instant' });
    slides[now].animate([{ opacity: .3 }, { opacity: 1 }], 300);
    strip.querySelectorAll('video').forEach(v => { if (v !== slides[now]) v.pause(); });
    sync(); label(); follow();
  };
  // Photo, choice and address stay together: the photo on screen selects its own design.
  const follow = () => {
    const src = slides[now].getAttribute('src'), inputs = [...box.querySelectorAll('input[name=Color]')];
    if (p.colorImages?.[inputs.find(i => i.checked)?.value] === src) return;
    const input = inputs.find(i => p.colorImages?.[i.value] === src);
    if (input) { input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  const label = () => count.textContent = `${now + 1} / ${slides.length}`;
  if (slides.length > 1) {
    for (const [name, step, sign] of [['prev', -1, '‹'], ['next', 1, '›']]) {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: name, textContent: sign });
      b.setAttribute('aria-label', step < 0 ? 'Previous photo' : 'Next photo');
      b.onclick = () => show(now + step); wrap.append(b);
    }
    wrap.append(count); label(); draw(); box.prepend(Object.assign(document.createElement('div'), { className: 'media' })); box.firstChild.append(wrap, thumbs);
    strip.addEventListener('scroll', () => { now = Math.round(strip.scrollLeft / strip.clientWidth); sync(); label(); follow(); strip.querySelectorAll('video').forEach(v => { if (v !== slides[now]) v.pause(); }); }, { passive: true });
  }
  box.querySelectorAll('input[name=Color]').forEach(r => r.addEventListener('change', () => {
    const src = p.colorImages?.[r.value]; if (!src) return;
    let n = slides.findIndex(s => s.tagName === 'IMG' && s.getAttribute('src') === src);
    if (n < 0) { n = 0; slides[0].src = src; draw(); }
    show(n);
    if (wrap.getBoundingClientRect().bottom < 200) wrap.scrollIntoView({ behavior: 'smooth' });
  }));
}

// Suggestions under each product. Headings follow the product and the month.
function recommend() {
  const box = $('#product'); if (!box) return;
  const p = find(new URLSearchParams(location.search).get('id')); if (!p) return;
  const skip = new Set([p.id, ...(p.models || []).map(([, id]) => id)]);
  const others = PRODUCTS.filter(x => !x.hidden && !skip.has(x.id)).sort(() => Math.random() - .5);
  const text = x => `${x.id} ${x.category || ''} ${x.type || ''}`;
  const kind = /pajama|sleep/.test(text(p)) ? 'Complete your cozy night set' : /tote|bag/.test(text(p)) ? 'Pack your travel set'
    : /blanket|home/.test(text(p)) ? 'Make home extra cozy' : /slipper|footwear/.test(text(p)) ? 'Pair it with your comfiest look' : 'Complete your look';
  const season = ['New year, new cozy', 'Gifts for your beloved', 'Gifts for your beloved', 'Spring favorites', 'Gifts for pet moms', 'Summer favorites',
    'Summer favorites', 'Your next favorite', 'Cozy season picks', 'Holiday gift ideas', 'Holiday gift ideas', 'New year, new cozy'][new Date().getMonth()];
  // First row: same pet lover, a different kind of item. Second row: gift ideas.
  const score = x => (x.pet === p.pet ? 1 : 0) + (x.category !== p.category ? 2 : 0);
  const first = [...others].sort((x, y) => score(y) - score(x)).slice(0, 4);
  const second = others.filter(x => !first.includes(x)).slice(0, 4);
  const row = (title, list) => list.length ? `<h2>${title}</h2><div class="grid recs">${list.map(x => `<a class="card" href="product.html?id=${x.id}">
    <img src="${x.image}" alt="${x.name}" loading="lazy" width="400" height="500"><h3>${x.name}</h3>${priceHTML(x)}</a>`).join('')}</div>` : '';
  box.insertAdjacentHTML('afterend', `<section class="suggest">${row(kind, first)}${row(season, second)}</section>`);
}

function cartPage() {
  const box = $('#cart'); if (!box) return;
  const cart = getCart();
  $('#checkout').hidden = !cart.length;
  if (!cart.length) { box.innerHTML = '<p>Your cart is empty. <a href="shop.html">Find your pajamas</a>.</p>'; return; }
  const sub = cart.reduce((s,i) => s + priceOf(find(i.id), i.size, i.color) * i.qty, 0);
  box.innerHTML = cart.map((i,n) => { const p = find(i.id); return `<div class="line">
    <img src="${p.colorImages?.[i.color] || p.image}" alt="" width="80" height="100">
    <div><strong>${p.name}</strong><br><span class="variant"></span><br>${money(priceOf(p, i.size, i.color))}</div>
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

// Share buttons on product and blog pages.
function share() {
  const box = $('[data-share]') || $('#product form'); if (!box) return;
  box.insertAdjacentHTML('beforeend', `<p class="share">Share: <a class="pin" target="_blank" rel="noopener">Pinterest</a> <a class="fb" target="_blank" rel="noopener">Facebook</a> <button type="button" class="link">Copy link</button></p>`);
  const copy = box.querySelector('.share button');
  let link;
  // The shared link keeps the chosen design, colour and size.
  const fill = () => {
    const u = new URL($('link[rel=canonical]').href), now = new URLSearchParams(location.search);
    for (const key of ['color', 'size']) if (now.get(key)) u.searchParams.set(key, now.get(key));
    link = u.href;
    const photo = $('.slider') ? $('.slides').children[Math.round($('.slides').scrollLeft / $('.slides').clientWidth) || 0] : $('#product img, #blog img');
    const picked = $('#product input[name=Color]:checked')?.closest('label').querySelector('img');
    const media = (picked || photo)?.src || '';
    box.querySelector('.pin').href = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(link)}&media=${encodeURIComponent(media)}&description=${encodeURIComponent(document.title)}`;
    box.querySelector('.fb').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`;
    copy.textContent = 'Copy link';
  };
  fill();
  box.addEventListener('change', fill);
  copy.onclick = () => navigator.clipboard.writeText(link).then(() => copy.textContent = 'Link copied');
}
// Product page: link to the blog posts that feature this product.
async function productStories() {
  const form = $('#product form'); if (!form) return;
  const id = new URLSearchParams(location.search).get('id');
  const match = (await (await fetch('/js/posts.js')).text()).match(/const POSTS = (\[[\s\S]*\]);/);
  const list = match ? JSON.parse(match[1]).filter(b => b.productId === id || (b.related || []).includes(id)) : [];
  if (list.length) form.insertAdjacentHTML('beforeend', '<h2>Read the story</h2>' + list.map(b => `<p><a href="/blog?post=${encodeURIComponent(b.slug)}">${b.title.replace(/</g, '&lt;')}</a></p>`).join(''));
}

// Customer reviews under each product (data in js/reviews.js).
async function reviews() {
  const box = $('#product'), id = new URLSearchParams(location.search).get('id');
  const p = find(id); if (!box || !p) return;
  const match = (await (await fetch('/js/reviews.js')).text()).match(/const REVIEWS = (\[[\s\S]*\]);/);
  const list = match ? JSON.parse(match[1]).filter(r => r.productId === id) : [];
  const clean = s => String(s || '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const stars = n => { const k = Math.max(1, Math.min(5, Math.round(n))); return `<span class="stars" aria-label="${k} out of 5 stars">${'★'.repeat(k)}${'☆'.repeat(5 - k)}</span>`; };
  const average = list.reduce((s, r) => s + r.stars, 0) / list.length;
  const mail = `mailto:hello@pawstudio.store?subject=${encodeURIComponent('Review: ' + p.name)}&body=${encodeURIComponent('First name:\nOrder number:\nStars (1-5):\nYour review:\n\nAttach a photo if you like. By sending this, you agree we may publish your first name, review and photo.')}`;
  box.insertAdjacentHTML('afterend', `<section class="reviews"><h2>Customer reviews</h2>
    ${list.length ? `<p>${stars(average)} ${average.toFixed(1)} from ${list.length} review${list.length > 1 ? 's' : ''}</p>` : '<p>No reviews yet. Be the first to share yours.</p>'}
    ${list.map(r => `<article>${stars(r.stars)}<p>${clean(r.text)}</p>${r.photo ? `<img src="/${clean(r.photo)}" alt="Customer photo of ${clean(p.name)}" loading="lazy">` : ''}<small>${clean(r.name)}, ${clean(r.date)}${r.note ? ` (${clean(r.note)})` : ''}</small></article>`).join('')}
    <p><a class="btn" href="${mail}">Write a review</a></p></section>`);
}

reviews();
// Homepage showcase: two rows of random products that slide to the left by themselves.
function carousel() {
  const el = $('.carousel'); if (!el) return;
  const cards = [...el.children];
  el.allCards = cards;
  cards.forEach(c => c.querySelector('img').loading = 'eager');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = () => Math.min(innerWidth <= 800 ? 4 : 8, cards.length);
  let queue = [], busy = false;
  // Random products; every product gets a turn before any repeats.
  const pick = () => {
    const set = [];
    while (set.length < count()) {
      if (!queue.length) queue = [...cards].sort(() => Math.random() - .5);
      const card = queue.shift();
      if (!set.includes(card)) set.push(card);
    }
    return set;
  };
  const here = { opacity: 1, transform: 'none' };
  const move = (card, from, to, delay) => card.animate([from, to], { duration: 450, delay, easing: 'ease', fill: 'both' });
  async function next() {
    if (busy) return; busy = true;
    const out = [...el.children].map((c, i) => move(c, here, { opacity: 0, transform: calm ? 'none' : 'translateX(-60px)' }, i * 30));
    await Promise.all(out.map(x => x.finished));
    const set = pick();
    el.replaceChildren(...set);
    out.forEach(x => x.cancel());
    set.forEach((c, i) => { c.getAnimations().forEach(x => x.cancel()); move(c, { opacity: 0, transform: calm ? 'none' : 'translateX(80px) scale(.85)' }, here, i * 60); });
    busy = false;
  }
  el.replaceChildren(...pick());
  // Waits while the mouse is on a product or Quick View is open.
  setInterval(() => { if (!document.hidden && !el.querySelector('.card:hover') && !$('dialog[open]')) next(); }, 3500);
  let x = 0;
  el.addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true });
  el.addEventListener('touchend', e => { if (Math.abs(e.changedTouches[0].clientX - x) > 50) next(); }, { passive: true });
  addEventListener('resize', () => { if (el.children.length !== count()) el.replaceChildren(...pick()); });
}

layout(); grids(); carousel(); categories(); search(); productPage(); recommend(); cartPage(); share(); productStories();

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

