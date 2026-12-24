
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
    throw new Error(`PayPal authentication failed: HTTP ${res.status}`);
  }

  return data.access_token;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return response(405, { error: 'Method not allowed.' });
  }

  let stage = 'initialization';

  try {
    const {
      PAYPAL_CLIENT_ID,
      PAYPAL_CLIENT_SECRET,
      PAYPAL_MERCHANT_ID
    } = process.env;

    if (!PAYPAL_CLIENT_ID ||
        !PAYPAL_CLIENT_SECRET ||
        !PAYPAL_MERCHANT_ID) {
      throw new Error('Required PayPal environment variable is missing.');
    }

    stage = 'reading_order_id';

    const input = JSON.parse(event.body || '{}');
    const orderId = input.orderId;

    if (
      typeof orderId !== 'string' ||
      !/^[A-Z0-9-]{10,50}$/.test(orderId)
    ) {
      return response(400, {
        error: 'Invalid PayPal order ID.',
        stage
      });
    }

    stage = 'getting_access_token';
    const token = await getAccessToken();

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    stage = 'looking_up_order';

    const orderRes = await fetch(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${encodeURIComponent(orderId)}`,
      { method: 'GET', headers }
    );

    const order = await orderRes.json();

    if (!orderRes.ok) {
      console.error('Order lookup failed:', {
        status: orderRes.status,
        name: order.name,
        message: order.message
      });

      return response(502, {
        error: 'PayPal order lookup failed.',
        stage,
        paypalStatus: orderRes.status,
        paypalError: order.name || 'Unknown'
      });
    }

    stage = 'verifying_order';

    const unit = order.purchase_units?.[0];
    const orderAmount = unit?.amount;

    if (order.status !== 'APPROVED') {
      return response(402, {
        error: 'Order is not approved.',
        stage,
        orderStatus: order.status
      });
    }

    if (order.intent !== 'CAPTURE') {
      return response(402, {
        error: 'Order intent is not CAPTURE.',
        stage
      });
    }

    if (order.purchase_units?.length !== 1) {
      return response(402, {
        error: 'Unexpected number of purchase units.',
        stage
      });
    }

    if (unit?.payee?.merchant_id !== PAYPAL_MERCHANT_ID) {
      return response(402, {
        error: 'Merchant ID does not match.',
        stage,
        merchantIdPresent: Boolean(unit?.payee?.merchant_id)
      });
    }

    if (
      orderAmount?.currency_code !== 'USD' ||
      !/^\d+\.\d{2}$/.test(orderAmount?.value || '')
    ) {
      return response(402, {
        error: 'Invalid order amount or currency.',
        stage
      });
    }

    stage = 'capturing_payment';

    const captureRes = await fetch(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: 'POST',
        headers,
        body: '{}'
      }
    );

    const result = await captureRes.json();

    if (!captureRes.ok) {
      console.error('PayPal capture failed:', {
        status: captureRes.status,
        name: result.name,
        message: result.message
      });

      return response(502, {
        error: 'PayPal capture failed.',
        stage,
        paypalStatus: captureRes.status,
        paypalError: result.name || 'Unknown'
      });
    }

    stage = 'verifying_capture';

    const capturedUnit = result.purchase_units?.[0];
    const capture = capturedUnit?.payments?.captures?.[0];

    if (result.status !== 'COMPLETED' ||
        capture?.status !== 'COMPLETED') {
      console.error('Capture status verification failed:', {
        orderStatus: result.status,
        captureStatus: capture?.status
      });

      return response(402, {
        error: 'Payment capture status is not COMPLETED.',
        stage,
        orderStatus: result.status,
        captureStatus: capture?.status || 'Missing'
      });
    }

    if (
      capture?.amount?.currency_code !== 'USD' ||
      capture?.amount?.value !== orderAmount.value
    ) {
      console.error('Capture amount verification failed.');

      return response(402, {
        error: 'Captured amount does not match order amount.',
        stage
      });
    }

    if (capturedUnit?.payee?.merchant_id !== PAYPAL_MERCHANT_ID) {
      console.error('Captured merchant ID verification failed.');

      return response(402, {
        error: 'Captured merchant ID does not match.',
        stage
      });
    }

    return response(200, {
      success: true,
      status: 'COMPLETED',
      orderId: result.id,
      captureId: capture.id,
      amount: capture.amount.value,
      currency: capture.amount.currency_code
    });

  } catch (error) {
    console.error('Capture order error:', {
      stage,
      message: error.message
    });

    return response(500, {
      error: 'Unable to verify PayPal payment.',
      stage,
      detail: error.message
    });
  }
};
