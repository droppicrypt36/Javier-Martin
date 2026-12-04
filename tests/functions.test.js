const test = require("node:test");
const assert = require("node:assert/strict");
const { createHmac } = require("node:crypto");
const reservations = require("../netlify/functions/reservations");
const checkout = require("../netlify/functions/create-checkout");
const stripeWebhook = require("../netlify/functions/stripe-webhook");

async function withEnv(values, callback) {
  const previous = Object.fromEntries(Object.keys(values).map((key) => [key, process.env[key]]));
  for (const [key, value] of Object.entries(values)) process.env[key] = value;
  try {
    return await callback();
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

function event(body, method = "POST") {
  return { httpMethod: method, body: JSON.stringify(body), headers: {} };
}

async function responseJson(result) {
  return { statusCode: result.statusCode, body: JSON.parse(result.body) };
}

test("reservations reject unsupported date and time before writing", async () => {
  const result = await responseJson(await reservations.handler(event({
    name: "Alex Example",
    email: "alex@example.com",
    phone: "+34123456789",
    date: "not-a-date",
    time: "12:15",
    guests: "2",
    consent: true
  })));
  assert.equal(result.statusCode, 400);
  assert.match(result.body.error, /fecha futura/);
});

test("reservation privacy consent is required", async () => {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const result = await responseJson(await reservations.handler(event({
    name: "Alex Example",
    email: "alex@example.com",
    phone: "+34123456789",
    date: tomorrow,
    time: "20:00",
    guests: "2",
    consent: false
  })));
  assert.equal(result.statusCode, 400);
  assert.match(result.body.error, /aceptar/);
});

test("gift checkout only accepts configured fixed amounts", async () => {
  const result = await responseJson(await checkout.handler(event({
    amount: "12.50",
    email: "alex@example.com"
  })));
  assert.equal(result.statusCode, 400);
  assert.match(result.body.error, /importe/);
});

test("reservation writes a consented request and returns its unique QR token", async () => {
  await withEnv({
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_ANON_KEY: "test-anon",
    SUPABASE_SERVICE_ROLE_KEY: "test-service"
  }, async () => {
    const originalFetch = global.fetch;
    global.fetch = async (url, options) => {
      assert.match(String(url), /\/rest\/v1\/reservations$/);
      assert.equal(options.method, "POST");
      const saved = JSON.parse(options.body);
      return new Response(JSON.stringify([saved]), { status: 201 });
    };
    try {
      const result = await responseJson(await reservations.handler(event({
        name: "Alex Example",
        email: "alex@example.com",
        phone: "+34123456789",
        date: "2099-12-24",
        time: "20:00",
        guests: "2",
        consent: true
      })));
      assert.equal(result.statusCode, 201);
      assert.match(result.body.reservation.qrToken, /^[0-9a-f-]{36}$/i);
    } finally {
      global.fetch = originalFetch;
    }
  });
});

test("gift cards stay pending until a signed, paid Stripe webhook", async () => {
  await withEnv({
    SITE_URL: "https://restaurant.example",
    STRIPE_SECRET_KEY: "sk_test_example",
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_ANON_KEY: "test-anon",
    SUPABASE_SERVICE_ROLE_KEY: "test-service"
  }, async () => {
    const originalFetch = global.fetch;
    let savedCard;
    global.fetch = async (url, options) => {
      if (String(url).startsWith("https://api.stripe.com")) {
        return new Response(JSON.stringify({ id: "cs_test_checkout", url: "https://checkout.stripe.com/test" }), { status: 200 });
      }
      if (String(url).includes("/rest/v1/gift_cards") && options.method === "POST") {
        savedCard = JSON.parse(options.body);
        return new Response("", { status: 201 });
      }
      if (String(url).includes("/rest/v1/gift_cards") && options.method === "PATCH") {
        return new Response(null, { status: 204 });
      }
      throw new Error(`Unexpected request: ${url}`);
    };
    try {
      const result = await responseJson(await checkout.handler(event({
        amount: "10000",
        email: "alex@example.com",
        recipient: "Alex"
      })));
      assert.equal(result.statusCode, 200);
      assert.equal(savedCard.status, "PENDING");
      assert.match(result.body.checkoutUrl, /checkout\.stripe\.com/);
    } finally {
      global.fetch = originalFetch;
    }
  });
});

test("Stripe webhook signature accepts current signed payload and rejects stale signatures", () => {
  const secret = "whsec_test_only";
  const timestamp = Math.floor(Date.now() / 1000);
  const payload = Buffer.from('{"type":"checkout.session.completed"}');
  const digest = createHmac("sha256", secret).update(`${timestamp}.`).update(payload).digest("hex");
  assert.equal(stripeWebhook._verifyStripeSignature(payload, `t=${timestamp},v1=${digest}`, secret), true);
  assert.equal(stripeWebhook._verifyStripeSignature(payload, `t=${timestamp - 600},v1=${digest}`, secret), false);
  assert.equal(stripeWebhook._verifyStripeSignature(payload, `t=${timestamp},v1=invalid`, secret), false);
});

test("paid Stripe webhook activates only its matching pending gift card", async () => {
  const secret = "whsec_webhook_test";
  const session = {
    id: "cs_test_checkout",
    mode: "payment",
    payment_status: "paid",
    amount_total: 10000,
    currency: "eur",
    payment_intent: "pi_test",
    metadata: { gift_card_id: "8a5c9d6d-0b0c-4e8d-a5a2-42d80e542550" }
  };
  const payload = Buffer.from(JSON.stringify({
    type: "checkout.session.completed",
    livemode: false,
    data: { object: session }
  }));
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHmac("sha256", secret).update(`${timestamp}.`).update(payload).digest("hex");

  await withEnv({
    STRIPE_WEBHOOK_SECRET: secret,
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_ANON_KEY: "test-anon",
    SUPABASE_SERVICE_ROLE_KEY: "test-service"
  }, async () => {
    const originalFetch = global.fetch;
    let activation;
    global.fetch = async (url, options) => {
      if (options.method === "GET") {
        return new Response(JSON.stringify([{
          id: session.metadata.gift_card_id,
          status: "PENDING",
          amount_cents: session.amount_total,
          currency: session.currency,
          stripe_checkout_id: session.id
        }]), { status: 200 });
      }
      activation = JSON.parse(options.body);
      return new Response(null, { status: 204 });
    };
    try {
      const result = await stripeWebhook.handler({
        httpMethod: "POST",
        body: payload.toString("utf8"),
        headers: { "stripe-signature": `t=${timestamp},v1=${signature}` }
      });
      assert.equal(result.statusCode, 200);
      assert.equal(activation.status, "ACTIVE");
      assert.equal(activation.stripe_payment_intent, "pi_test");
    } finally {
      global.fetch = originalFetch;
    }
  });
});
