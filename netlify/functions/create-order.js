
const PRODUCTS = {
  'midnight-whiskers': { name: 'Midnight Whiskers Pajama Set', price: 36 },
  'nap-club': { name: 'Cat Nap Club Sleep Shirt', price: 32 },
  'purr-lounge': { name: 'Purr Print Lounge Pants', price: 28 },
  'calico-pants': { name: 'Calico Corner Wide Pants', price: 36 },
  'good-dog': { name: 'Good Dog Pajama Set', price: 44 },
  'puppy-dream': { name: 'Puppy Dream Nightgown', price: 30 },
  'walkies-pants': { name: 'Sunday Walkies Lounge Pants', price: 34 },
  'dachshund-pants': { name: 'Long Dog Lounge Pants', price: 29 }
};

const SHIPPING = 9.99;
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const COLORS = ['Cocoa', 'Blush', 'Ivory', 'Oat'];

const response = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});

async function getAccessToken() {
  const credentials = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString('base64');

  const res = await fetch(
    'https://api-m.sandbox.paypal.com/v1/oauth2/token',
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    }
  );

  const data = await res.json();

  if (!res.ok || !data.access_token) {
    throw new Error('Could not authenticate with PayPal.');
  }

  return data.access_token;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return response(405, { error: 'Method not allowed.' });
  }

  try {
    if (!process.env.PAYPAL_CLIENT_ID ||
        !process.env.PAYPAL_CLIENT_SECRET) {
      throw new Error('PayPal credentials are not configured.');
    }

    const input = JSON.parse(event.body || '{}');
    const { items, shipping } = input;

    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
      return response(400, { error: 'Invalid cart.' });
    }

    const required = ['name', 'email', 'address', 'city', 'state', 'zip'];

    for (const field of required) {
      if (typeof shipping?.[field] !== 'string' ||
          !shipping[field].trim()) {
        return response(400, { error: `Missing ${field}.` });
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) {
      return response(400, { error: 'Invalid email address.' });
    }

    if (!/^[0-9]{5}(-[0-9]{4})?$/.test(shipping.zip)) {
      return response(400, { error: 'Invalid US ZIP code.' });
    }

    let subtotal = 0;
    const paypalItems = [];

    for (const item of items) {
      const product = PRODUCTS[item.id];
      const qty = Number(item.qty);

      if (!product ||
          !Number.isInteger(qty) || qty < 1 || qty > 10 ||
          !SIZES.includes(item.size) ||
          !COLORS.includes(item.color)) {
        return response(400, { error: 'Invalid cart item.' });
      }

      subtotal += product.price * qty;

      paypalItems.push({
        name: `${product.name} - ${item.size} - ${item.color}`,
        sku: item.id,
        quantity: String(qty),
        category: 'PHYSICAL_GOODS',
        unit_amount: {
          currency_code: 'USD',
          value: product.price.toFixed(2)
        }
      });
    }

    const total = subtotal + SHIPPING;
    const token = await getAccessToken();

    const siteUrl = process.env.URL ||
      'https://pawstudiostore.netlify.app';

    const orderBody = {
      intent: 'CAPTURE',
      purchase_units: [{
        description: 'PAW STUDIO order',
        amount: {
          currency_code: 'USD',
          value: total.toFixed(2),
          breakdown: {
            item_total: {
              currency_code: 'USD',
              value: subtotal.toFixed(2)
            },
            shipping: {
              currency_code: 'USD',
              value: SHIPPING.toFixed(2)
            }
          }
        },
        items: paypalItems,
        shipping: {
          name: { full_name: shipping.name.trim() },
          address: {
            address_line_1: shipping.address.trim(),
            admin_area_2: shipping.city.trim(),
            admin_area_1: shipping.state.trim(),
            postal_code: shipping.zip.trim(),
            country_code: 'US'
          }
        }
      }],
      application_context: {
        brand_name: 'PAW STUDIO',
        user_action: 'PAY_NOW',
        return_url: `${siteUrl}/cart.html`,
        cancel_url: `${siteUrl}/cart.html?paypal=cancel`
      }
    };

    const paypalRes = await fetch(
      'https://api-m.sandbox.paypal.com/v2/checkout/orders',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderBody)
      }
    );

    const order = await paypalRes.json();

    if (!paypalRes.ok) {
      console.error('PayPal create order failed:', order);
      return response(502, { error: 'PayPal could not create the order.' });
    }

    const approval = order.links?.find(link => link.rel === 'approve');

    if (!approval) {
      return response(502, { error: 'PayPal approval link is missing.' });
    }

    return response(200, {
      id: order.id,
      approvalUrl: approval.href
    });

  } catch (error) {
    console.error('Create order error:', error);
    return response(500, { error: 'Unable to create PayPal order.' });
  }
};
