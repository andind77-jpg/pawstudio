
const PRODUCTS = {
  'midnight-whiskers': { name: 'Midnight Whiskers Pajama Set', price: 36 },
  'nap-club': { name: 'Cat Nap Club Sleep Shirt', price: 32 },
  'purr-lounge': { name: 'Purr Print Lounge Pants', price: 28 },
  'calico-pants': { name: 'Calico Corner Wide Pants', price: 36 },
  'good-dog': { name: 'Good Dog Pajama Set', price: 44 },
  'puppy-dream': { name: 'Puppy Dream Nightgown', price: 30 },
  'walkies-pants': { name: 'Sunday Walkies Lounge Pants', price: 34 },
  'dachshund-pants': { name: 'Long Dog Lounge Pants', price: 29 },
  'cat-embroidered-pajama-set-women': { name: 'Funny Cat Embroidered Pajama Set', price: 27.45 },
  'floral-heart-ruffle-pajama-set-women': { name: 'Love Floral Heart Pajama Set', price: 27.45 },
  'dachshund-polka-dot-short-pajama-set-women': { name: 'Dachshund Polka Dot Short Pajama Set', price: 33.87 }
};

const SHIPPING = 9.99;
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const COLORS = ['Cocoa', 'Blush', 'Ivory', 'Oat', 'White', 'Dusty Pink', 'Pink', 'Pink Cream', 'Dark Pink'];

const PAYPAL_API = 'https://api-m.paypal.com';

function response(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}

async function readPayPalResponse(res) {
  const raw = await res.text();

  try {
    return JSON.parse(raw);
  } catch {
    return {
      error: 'invalid_response',
      error_description: `PayPal returned an unreadable response. HTTP ${res.status}`
    };
  }
}

async function getAccessToken(env) {
  if (!env.PAYPAL_CLIENT_ID || !env.PAYPAL_CLIENT_SECRET) {
    throw new Error('PayPal credentials are missing in Cloudflare.');
  }

  const credentials = btoa(
    `${env.PAYPAL_CLIENT_ID.trim()}:${env.PAYPAL_CLIENT_SECRET.trim()}`
  );

  const res = await fetch(
    `${PAYPAL_API}/v1/oauth2/token`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    }
  );

  const data = await readPayPalResponse(res);

  if (!res.ok || !data.access_token) {
    console.error('PayPal OAuth diagnostic:', {
      status: res.status,
      error: data.error || 'unknown_error',
      description: data.error_description || 'No description returned'
    });

    throw new Error(
      `PayPal authentication failed. HTTP ${res.status}.`
    );
  }

  return data.access_token;
}

export async function onRequestPost({ request, env }) {
  try {
    let input;

    try {
      input = await request.json();
    } catch {
      return response({ error: 'Invalid request body.' }, 400);
    }

    if (!input || typeof input !== 'object') {
      return response({ error: 'Invalid request data.' }, 400);
    }

    const { items, shipping } = input;

    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
      return response({ error: 'Invalid cart.' }, 400);
    }

    const required = [
      'name',
      'email',
      'address',
      'city',
      'state',
      'zip'
    ];

    for (const field of required) {
      if (
        typeof shipping?.[field] !== 'string' ||
        !shipping[field].trim()
      ) {
        return response({ error: `Missing ${field}.` }, 400);
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim())) {
      return response({ error: 'Invalid email address.' }, 400);
    }

    if (!/^[0-9]{5}(-[0-9]{4})?$/.test(shipping.zip.trim())) {
      return response({ error: 'Invalid US ZIP code.' }, 400);
    }

    let subtotal = 0;
    const paypalItems = [];

    for (const item of items) {
      const product = PRODUCTS[item.id];
      const qty = Number(item.qty);

      if (
        !product ||
        !Number.isInteger(qty) ||
        qty < 1 ||
        qty > 10 ||
        !SIZES.includes(item.size) ||
        !COLORS.includes(item.color)
      ) {
        return response({ error: 'Invalid cart item.' }, 400);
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

    const token = await getAccessToken(env);

    const siteUrl = new URL(request.url).origin;

    const orderBody = {
      intent: 'CAPTURE',
      purchase_units: [
        {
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
            name: {
              full_name: shipping.name.trim()
            },
            address: {
              address_line_1: shipping.address.trim(),
              admin_area_2: shipping.city.trim(),
              admin_area_1: shipping.state.trim(),
              postal_code: shipping.zip.trim(),
              country_code: 'US'
            }
          }
        }
      ],
      application_context: {
        brand_name: 'PAW STUDIO',
        user_action: 'PAY_NOW',
        return_url: `${siteUrl}/cart.html`,
        cancel_url: `${siteUrl}/cart.html?paypal=cancel`
      }
    };

    const paypalRes = await fetch(
      `${PAYPAL_API}/v2/checkout/orders`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderBody)
      }
    );

    const order = await readPayPalResponse(paypalRes);

    if (!paypalRes.ok) {
      console.error('PayPal create order diagnostic:', {
        status: paypalRes.status,
        name: order.name || 'unknown_error',
        message: order.message || 'No message returned',
        details: Array.isArray(order.details)
          ? order.details.map(detail => ({
              issue: detail.issue,
              description: detail.description
            }))
          : []
      });

      return response({
        error: 'PayPal could not create the order.'
      }, 502);
    }

    const approval = order.links?.find(
      link => link.rel === 'approve'
    );

    if (!order.id || !approval?.href) {
      console.error('PayPal order response is missing approval data:', {
        hasOrderId: Boolean(order.id),
        hasApprovalLink: Boolean(approval?.href)
      });

      return response({
        error: 'PayPal approval link is missing.'
      }, 502);
    }

    return response({
      id: order.id,
      approvalUrl: approval.href
    });

  } catch (error) {
    console.error('Create order diagnostic:', {
      message: error.message || 'Unknown server error'
    });

    return response({
      error: 'Unable to create PayPal order.'
    }, 500);
  }
}
