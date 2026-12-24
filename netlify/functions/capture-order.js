
const PAYPAL_API = 'https://api-m.sandbox.paypal.com';

const {
  PAYPAL_CLIENT_ID,
  PAYPAL_CLIENT_SECRET,
  PAYPAL_MERCHANT_ID
} = process.env;

function response(statusCode, data) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
}

async function getAccessToken() {
  const credentials = Buffer.from(
    `${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`
  ).toString('base64');

  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  const data = await res.json();

  if (!res.ok || !data.access_token) {
    throw new Error('Could not connect to PayPal.');
  }

  return data.access_token;
}

function verifyOrder(order) {
  const unit = order.purchase_units?.[0];

  if (order.intent !== 'CAPTURE') {
    throw new Error('Invalid payment intent.');
  }

  if (!unit || order.purchase_units.length !== 1) {
    throw new Error('Invalid purchase unit.');
  }

  if (unit.payee?.merchant_id !== PAYPAL_MERCHANT_ID) {
    throw new Error('Merchant ID does not match.');
  }

  if (unit.amount?.currency_code !== 'USD') {
    throw new Error('Invalid order currency.');
  }

  if (!/^\d+(\.\d{1,2})?$/.test(unit.amount?.value || '')) {
    throw new Error('Invalid order amount.');
  }

  return unit;
}

function verifyCapture(capture, orderAmount) {
  if (!capture || capture.status !== 'COMPLETED') {
    throw new Error('Payment capture is not completed.');
  }

  if (
    capture.amount?.currency_code !== 'USD' ||
    capture.amount?.value !== orderAmount.value
  ) {
    throw new Error('Captured amount does not match.');
  }

  return {
    success: true,
    status: 'COMPLETED',
    captureId: capture.id,
    amount: capture.amount.value,
    currency: 'USD'
  };
}

exports.handler = async function (event) {
  let stage = 'starting';

  try {
    if (event.httpMethod !== 'POST') {
      return response(405, { error: 'Method not allowed.' });
    }

    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET || !PAYPAL_MERCHANT_ID) {
      throw new Error('PayPal environment variables are missing.');
    }

    const { orderId } = JSON.parse(event.body || '{}');

    if (!orderId || !/^[A-Z0-9]+$/i.test(orderId)) {
      return response(400, { error: 'Invalid order ID.' });
    }

    stage = 'getting access token';
    const accessToken = await getAccessToken();

    stage = 'checking PayPal order';

    const orderRes = await fetch(
      `${PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(orderId)}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` }
      }
    );

    const order = await orderRes.json();

    if (!orderRes.ok) {
      throw new Error(order.message || 'Could not retrieve PayPal order.');
    }

    const unit = verifyOrder(order);
    const orderAmount = unit.amount;

    // Already completed: verify the existing capture.
    // Never capture this order a second time.
    if (order.status === 'COMPLETED') {
      stage = 'verifying existing capture';

      const capture = unit.payments?.captures?.find(
        item => item.status === 'COMPLETED'
      );

      const result = verifyCapture(capture, orderAmount);

      return response(200, {
        ...result,
        orderId: order.id
      });
    }

    if (order.status !== 'APPROVED') {
      throw new Error(`Order status is ${order.status}, not APPROVED.`);
    }

    stage = 'capturing payment';

    const captureRes = await fetch(
      `${PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: '{}'
      }
    );

    const capturedOrder = await captureRes.json();

    if (!captureRes.ok) {
      throw new Error(
        capturedOrder.message || 'PayPal capture failed.'
      );
    }

    if (capturedOrder.status !== 'COMPLETED') {
      throw new Error('PayPal payment is not completed.');
    }

    const capturedUnit = capturedOrder.purchase_units?.[0];

    const capture = capturedUnit?.payments?.captures?.find(
      item => item.status === 'COMPLETED'
    );

    stage = 'verifying new capture';

    const result = verifyCapture(capture, orderAmount);

    return response(200, {
      ...result,
      orderId: capturedOrder.id
    });

  } catch (error) {
    console.error('Capture error:', stage, error.message);

    return response(400, {
      success: false,
      error: error.message,
      stage
    });
  }
};
