// Google Analytics 4. Dimuat setelah app.js; tidak mengubah proses pembayaran.
(() => {
  if (!/(^|\.)pawstudio\.store$/.test(location.hostname)) return; // abaikan preview/lokal
  const ID = 'G-LECBJ42V9P', PENDING = 'pawstudio-ga-order';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', ID);
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=' + ID }));

  // Kesalahan di pelacakan tidak boleh mengganggu toko
  const safe = fn => { try { fn(); } catch (e) { console.warn('analytics', e); } };
  const item = (p, size, color, quantity = 1) => ({ item_id: p.id, item_name: p.name, item_category: p.category,
    item_variant: [size, color].filter(Boolean).join(' / ') || undefined, price: priceOf(p, size), quantity });
  const items = cart => cart.map(i => item(find(i.id), i.size, i.color, i.qty));
  const total = list => +list.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2);
  const send = (name, list, extra = {}) => gtag('event', name, { currency: 'USD', value: total(list), items: list, ...extra });

  // view_item: halaman produk
  safe(() => {
    const p = document.querySelector('#product') && find(new URLSearchParams(location.search).get('id'));
    if (p) send('view_item', [item(p)]);
  });

  // add_to_cart: halaman produk, Quick View, dan tambah jumlah di keranjang
  const save = window.saveCart;
  window.saveCart = cart => {
    safe(() => {
      const before = getCart();
      const added = cart.map(i => {
        const old = before.find(o => o.id === i.id && o.size === i.size && o.color === i.color);
        return { ...i, qty: i.qty - (old ? old.qty : 0) };
      }).filter(i => i.qty > 0);
      if (added.length) send('add_to_cart', items(added));
    });
    save(cart);
  };

  // begin_checkout: saat PayPal memberikan link persetujuan
  const post = window.postFunction;
  window.postFunction = async (name, data) => {
    const result = await post(name, data);
    if (name === 'create-order' && result.approvalUrl) safe(() => {
      const list = items(data.items);
      send('begin_checkout', list);
      const id = new URL(result.approvalUrl).searchParams.get('token');
      if (id) localStorage.setItem(PENDING, JSON.stringify({ id, list, time: Date.now() }));
    });
    return result;
  };

  // purchase: thanks.html hanya dibuka setelah pembayaran terverifikasi, dan keranjang sudah kosong
  if (/\/thanks(\.html)?$/.test(location.pathname)) safe(() => {
    const order = JSON.parse(localStorage.getItem(PENDING));
    if (!order || getCart().length || Date.now() - order.time > 3 * 3600e3) return;
    send('purchase', order.list, { transaction_id: order.id, shipping: SHIPPING });
    localStorage.removeItem(PENDING);
  });
})();
