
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
    const orderId = input.orderId;

    if (
      typeof orderId !== 'string' ||
      !/^[A-Z0-9-]{10,50}$/.test(orderId)
    ) {
      return response(400, { error: 'Invalid PayPal order ID.' });
    }

    const token = await getAccessToken();

    const paypalRes = await fetch(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: '{}'
      }
    );

    const result = await paypalRes.json();

    if (!paypalRes.ok) {
      console.error('PayPal capture failed:', result);
      return response(502, {
        error: 'PayPal could not complete this payment.'
      });
    }

    const capture = result.purchase_units?.[0]?.payments?.captures?.[0];

    if (
      result.status !== 'COMPLETED' ||
      capture?.status !== 'COMPLETED' ||
      capture?.amount?.currency_code !== 'USD'
    ) {
      return response(402, {
        error: 'Payment has not been completed.'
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
