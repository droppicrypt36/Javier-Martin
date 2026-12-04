const { createHmac, timingSafeEqual } = require("node:crypto");
const {
  fail,
  HttpError,
  requiredEnv,
  respond,
  supabaseRequest
} = require("./lib/shared");

function verifyStripeSignature(rawBody, signatureHeader, secret) {
  const parts = signatureHeader.split(",").map((part) => part.split("=", 2));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value);
  if (!timestamp || !Number.isFinite(Number(timestamp)) || !signatures.length
    || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest();
  return signatures.some((signature) => {
    const supplied = Buffer.from(signature, "hex");
    return supplied.length === expected.length && timingSafeEqual(supplied, expected);
  });
}
exports._verifyStripeSignature = verifyStripeSignature;

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") throw new HttpError(405, "Método no permitido.");
    const signature = event.headers?.["stripe-signature"] || event.headers?.["Stripe-Signature"] || "";
    if (!signature) throw new HttpError(400, "Falta la firma de Stripe.");
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body || "", "base64")
      : Buffer.from(event.body || "", "utf8");
    if (!verifyStripeSignature(rawBody, signature, requiredEnv("STRIPE_WEBHOOK_SECRET"))) {
      throw new HttpError(400, "Firma de Stripe no válida.");
    }

    let stripeEvent;
    try {
      stripeEvent = JSON.parse(rawBody.toString("utf8"));
    } catch {
      throw new HttpError(400, "El evento de Stripe no es JSON válido.");
    }
    if (stripeEvent.livemode !== false) throw new HttpError(400, "Este endpoint solo acepta eventos Stripe de prueba.");
    if (stripeEvent.type === "checkout.session.expired") {
      const expiredSession = stripeEvent.data?.object;
      const expiredGiftId = expiredSession?.metadata?.gift_card_id;
      if (expiredGiftId && expiredSession?.id?.startsWith("cs_test_")) {
        await supabaseRequest(
          `gift_cards?id=eq.${encodeURIComponent(expiredGiftId)}&status=eq.PENDING&stripe_checkout_id=eq.${encodeURIComponent(expiredSession.id)}`,
          { method: "PATCH", body: { status: "CANCELLED" }, prefer: "return=minimal" }
        );
      }
      return respond(200, { received: true });
    }
    if (stripeEvent.type !== "checkout.session.completed") return respond(200, { received: true });

    const session = stripeEvent.data?.object;
    if (!session?.id?.startsWith("cs_test_") || session.mode !== "payment" || session.payment_status !== "paid") {
      return respond(200, { received: true });
    }
    const giftCardId = session.metadata?.gift_card_id;
    if (!giftCardId) throw new HttpError(400, "La sesión no incluye una tarjeta asociada.");

    const cards = await supabaseRequest(
      `gift_cards?id=eq.${encodeURIComponent(giftCardId)}&select=id,status,amount_cents,currency,stripe_checkout_id&limit=1`
    );
    const card = cards?.[0];
    if (!card) throw new HttpError(404, "No se encontró la tarjeta vinculada al pago.");
    if (card.status === "ACTIVE" && card.stripe_checkout_id === session.id) {
      return respond(200, { received: true });
    }
    if (card.status !== "PENDING"
      || card.stripe_checkout_id !== session.id
      || card.amount_cents !== session.amount_total
      || card.currency !== session.currency) {
      throw new HttpError(400, "El pago no coincide con los datos de la tarjeta.");
    }

    await supabaseRequest(
      `gift_cards?id=eq.${encodeURIComponent(giftCardId)}&status=eq.PENDING&stripe_checkout_id=eq.${encodeURIComponent(session.id)}`,
      {
        method: "PATCH",
        body: {
          status: "ACTIVE",
          paid_at: new Date().toISOString(),
          stripe_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null
        },
        prefer: "return=minimal"
      }
    );
    return respond(200, { received: true });
  } catch (error) {
    return fail(error);
  }
};
