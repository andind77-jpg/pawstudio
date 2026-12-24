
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
    const {
      PAYPAL_CLIENT_ID,
      PAYPAL_CLIENT_SECRET,
      PAYPAL_MERCHANT_ID
    } = process.env;

    if (!PAYPAL_CLIENT_ID ||
        !PAYPAL_CLIENT_SECRET ||
        !PAYPAL_MERCHANT_ID) {
      throw new Error('PayPal credentials are not configured.');
    }

    const input = JSON.parse(event.body || '{}');
    const orderId = input.orderId;

    if (
      typeof orderId !== 'string' ||
      !/^[A-Z0-9-]{10,50}$/.test(orderId)
    ) {
      return response(400, { error: 'Invalid PayPal order ID.' });
    }

    const token = await getAccessToken();

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    // 1. Retrieve and verify the order before capture.
    const orderRes = await fetch(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${encodeURIComponent(orderId)}`,
      { method: 'GET', headers }
    );

    const order = await orderRes.json();

    if (!orderRes.ok) {
      console.error('PayPal order lookup failed:', order);
      return response(502, { error: 'Unable to verify PayPal order.' });
    }

    const unit = order.purchase_units?.[0];
    const orderAmount = unit?.amount;

    if (
      order.status !== 'APPROVED' ||
      order.intent !== 'CAPTURE' ||
      order.purchase_units?.length !== 1 ||
      unit?.payee?.merchant_id !== PAYPAL_MERCHANT_ID ||
      orderAmount?.currency_code !== 'USD' ||
      !/^\d+\.\d{2}$/.test(orderAmount?.value || '')
    ) {
      return response(402, {
        error: 'PayPal order verification failed.'
      });
    }

    // 2. Capture the verified order.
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
      console.error('PayPal capture failed:', result);
      return response(502, {
        error: 'PayPal could not complete this payment.'
      });
    }

    const capturedUnit = result.purchase_units?.[0];
    const capture = capturedUnit?.payments?.captures?.[0];

    // 3. Verify the captured payment.
    if (
      result.status !== 'COMPLETED' ||
      capture?.status !== 'COMPLETED' ||
      capture?.amount?.currency_code !== 'USD' ||
      capture?.amount?.value !== orderAmount.value ||
      capturedUnit?.payee?.merchant_id !== PAYPAL_MERCHANT_ID
    ) {
      return response(402, {
        error: 'Payment verification failed.'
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
    console.error('Capture order error:', error);
    return response(500, {
      error: 'Unable to verify PayPal payment.'
    });
  }
};
