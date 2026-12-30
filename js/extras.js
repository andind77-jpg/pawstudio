// Fitur tambahan (v10). Dimuat setelah app.js; hapus tag <script> ini untuk menonaktifkan.
(() => {
  const $ = s => document.querySelector(s);
  const el = (tag, props = {}, kids = []) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const COLORS = { white:'#fff', black:'#222', pink:'#f2b5c4', blue:'#8fb4d9', navy:'#27365c', green:'#8aa57f', red:'#c8434a', grey:'#aaa', gray:'#aaa',
    beige:'#e4d3bb', cream:'#f6edda', brown:'#8a5a3b', khaki:'#b6a57a', yellow:'#f0d264', purple:'#9b7bb5', orange:'#e8954f', apricot:'#f3c9a5', coffee:'#6f4a34' };
  // Cocokkan kata terakhir yang dikenal, mis. "Light Pink" -> pink
  const hex = name => COLORS[name.toLowerCase().split(/[\s\/-]+/).reverse().find(w => Object.hasOwn(COLORS, w))];
  const listed = typeof PRODUCTS === 'undefined' ? [] : PRODUCTS.filter(p => !p.hidden);

  // 1. Bar pengumuman (sesuai halaman Shipping)
  $('header').before(el('a', { className: 'x-bar', href: '/shipping', textContent: 'US shipping: flat $9.99 per order' }));

  // 2. Kategori cepat (HP), otomatis dari kategori produk
  const cats = [...new Set(listed.map(p => p.category).filter(Boolean))].sort();
  if (cats.length) $('header').after(el('div', { className: 'x-cats' }, cats.map(c => el('a', { href: 'shop.html?cat=' + c,
    textContent: c.split('/').pop().split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ') }))));

  // 3. Quick View
  const dialog = el('dialog', { className: 'x-quick' });
  document.body.append(dialog);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  function open(p, color) {
    const sizes = p.sizes || SIZES;
    const img = el('img', { src: p.colorImages?.[color] || p.image, alt: p.name });
    const price = el('div', { innerHTML: priceHTML(p) });
    const choices = (name, list, picked) => el('fieldset', {}, [el('legend', { textContent: name === 'Color' ? p.optionName || name : name }), ...list.map(v =>
      el('label', { className: 'chip' }, [el('input', { type: 'radio', name, value: v, required: true, checked: v === picked }), el('span', { textContent: v })]))]);
    const note = el('p', { role: 'status' });
    const close = el('button', { type: 'button', className: 'x-close', textContent: '×', ariaLabel: 'Close', onclick: () => dialog.close() });
    const form = el('form', {}, [el('h3', { textContent: p.name }), price, choices('Size', sizes), choices('Color', p.colors || [], color),
      el('button', { className: 'btn', textContent: 'Add to cart' }), note,
      el('p', {}, [el('a', { href: 'product.html?id=' + p.id, textContent: 'View full details & size guide' })])]);
    form.onchange = e => {
      const d = new FormData(form); price.innerHTML = `<span class="price">${priceInner(p, d.get('Size'), d.get('Color'))}</span>`;
      if (e.target.name === 'Color' && p.colorImages?.[e.target.value]) img.src = p.colorImages[e.target.value];
    };
    form.onsubmit = e => {
      e.preventDefault();
      const d = new FormData(form), size = d.get('Size'), c = d.get('Color');
      const cart = getCart(), item = cart.find(i => i.id === p.id && i.size === size && i.color === c);
      if (item) item.qty = Math.min(item.qty + 1, 10); else cart.push({ id: p.id, size, color: c, qty: 1 });
      saveCart(cart);
      if ($('#cart')) cartPage();
      note.replaceChildren('✓ Added to your cart! ', el('a', { href: 'cart.html', textContent: 'Go to cart & checkout' }));
    };
    if (color) price.innerHTML = `<span class="price">${priceInner(p, null, color)}</span>`;
    dialog.replaceChildren(close, img, form);
    dialog.showModal();
  }

  // 4. Titik warna + tombol Quick View di setiap kartu produk
  // Klik di dalam kartu (yang berupa link) tidak boleh berpindah halaman
  const button = (props, run) => el('button', { type: 'button', ...props, onclick: e => { e.preventDefault(); e.stopPropagation(); run(); } });
  new Set([...document.querySelectorAll('.grid .card'), ...($('.carousel')?.allCards || [])]).forEach(card => {
    const p = find(new URL(card.href).searchParams.get('id'));
    if (!p) return;
    let color;
    // Nama desain ("Pug Set", "Design 60925") bukan warna, jadi tanpa titik
    const designs = (p.colors || []).some(n => /\bset$|^design\b/i.test(n));
    const known = designs ? [] : (p.colors || []).filter(hex);
    if (known.length) {
      const dots = known.slice(0, 5).map(name => {
        const dot = button({ className: 'x-dot', title: name, ariaLabel: 'Color ' + name }, () => {
          color = name;
          if (p.colorImages?.[name]) card.querySelector('img').src = p.colorImages[name];
          dot.parentNode.querySelectorAll('.x-dot').forEach(d => d.classList.toggle('on', d === dot));
        });
        dot.style.background = hex(name);
        return dot;
      });
      const more = p.colors.length - dots.length;
      card.querySelector('h3').before(el('span', { className: 'x-dots' }, more ? [...dots, el('small', { textContent: '+' + more })] : dots));
    }
    card.append(button({ className: 'x-view', textContent: 'Quick View' }, () => open(p, color)));
  });

  // Link dari Google Shopping (?size=..&color=..) langsung memilih varian, supaya harga dan foto sesuai
  const query = new URLSearchParams(location.search);
  for (const name of ['Size', 'Color']) {
    const radio = [...document.querySelectorAll(`#product input[name=${name}]`)].find(r => r.value === query.get(name.toLowerCase()));
    if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change')); }
  }

  // 5. Banner kepedulian hewan di beranda (kalimat dari halaman Donation; tidak ada klaim donasi)
  const latest = $('[data-grid="latest"]');
  if (latest) latest.closest('section').after(el('section', { className: 'x-care' }, [
    el('h2', { textContent: 'Care That Starts With Kindness.' }),
    el('p', { textContent: 'PAW STUDIO supports care for animal welfare. It’s a value close to our hearts.' }),
    el('p', {}, [el('small', { textContent: 'We don’t have an official donation program yet, and product purchases don’t include an automatic contribution.' })]),
    el('a', { className: 'btn', href: 'donation.html', textContent: 'Learn More' })]));
})();
