const {
  HttpError,
  assertMethod,
  fail,
  generateId,
  normalizeText,
  parseBody,
  requiredEnv,
  respond,
  supabaseRequest
} = require("./lib/shared");

const allowedAmounts = new Set([5000, 7500, 10000, 15000, 20000]);

exports.handler = async (event) => {
  try {
    assertMethod(event, "POST");
    const body = parseBody(event);
    const amountCents = Number(body.amount);
    const email = normalizeText(body.email, 254).toLowerCase();
    const recipient = normalizeText(body.recipient, 60);
    if (!allowedAmounts.has(amountCents)) throw new HttpError(400, "El importe de la tarjeta no está disponible.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Introduce un correo válido.");

    const stripeSecret = requiredEnv("STRIPE_SECRET_KEY");
    if (!stripeSecret.startsWith("sk_test_")) {
      throw new HttpError(503, "Esta aplicación solo admite claves Stripe de pruebas.");
    }
    const siteUrl = requiredEnv("SITE_URL").replace(/\/+$/, "");
    const giftCardId = generateId();
    const cardCode = `JMR-${generateId().replace(/-/g, "").slice(0, 20).toUpperCase()}`;
    const expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);

    await supabaseRequest("gift_cards", {
      method: "POST",
      body: {
        id: giftCardId,
        card_code: cardCode,
        amount_cents: amountCents,
        currency: "eur",
        recipient_name: recipient || null,
        purchaser_email: email,
        status: "PENDING",
        expires_at: expiresAt.toISOString()
      },
      prefer: "return=minimal"
    });

    const checkout = new URLSearchParams();
    checkout.set("mode", "payment");
    checkout.set("payment_method_types[0]", "card");
    checkout.set("customer_email", email);
    checkout.set("client_reference_id", giftCardId);
    checkout.set("success_url", `${siteUrl}/?gift=success&session_id={CHECKOUT_SESSION_ID}`);
    checkout.set("cancel_url", `${siteUrl}/?gift=cancelled`);
    checkout.set("line_items[0][quantity]", "1");
    checkout.set("line_items[0][price_data][currency]", "eur");
    checkout.set("line_items[0][price_data][unit_amount]", String(amountCents));
    checkout.set("line_items[0][price_data][product_data][name]", "Tarjeta regalo · Javier Martín");
    checkout.set("line_items[0][price_data][product_data][description]", recipient
      ? `Tarjeta regalo para ${recipient}`
      : "Una experiencia gastronómica Javier Martín");
    checkout.set("metadata[gift_card_id]", giftCardId);

    const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecret}`,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: checkout.toString()
    });
    const stripeSession = await stripeResponse.json();
    if (!stripeResponse.ok || !stripeSession.url || !stripeSession.id) {
      throw new HttpError(502, "Stripe no pudo iniciar el pago de prueba.");
    }

    await supabaseRequest(`gift_cards?id=eq.${encodeURIComponent(giftCardId)}&status=eq.PENDING`, {
      method: "PATCH",
      body: { stripe_checkout_id: stripeSession.id },
      prefer: "return=minimal"
    });
    return respond(200, { checkoutUrl: stripeSession.url });
  } catch (error) {
    return fail(error);
  }
};
