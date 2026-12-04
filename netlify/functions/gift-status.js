const {
  assertMethod,
  fail,
  HttpError,
  respond,
  supabaseRequest
} = require("./lib/shared");

exports.handler = async (event) => {
  try {
    assertMethod(event, "GET");
    const sessionId = event.queryStringParameters?.session_id || "";
    if (!/^cs_test_[a-zA-Z0-9_]+$/.test(sessionId)) throw new HttpError(400, "La sesión de pago no es válida.");
    const cards = await supabaseRequest(
      `gift_cards?stripe_checkout_id=eq.${encodeURIComponent(sessionId)}&select=card_code,amount_cents,currency,recipient_name,status,expires_at&limit=1`
    );
    if (!cards?.length) throw new HttpError(404, "No se encontró la tarjeta asociada a este pago.");
    const card = cards[0];
    if (card.status !== "ACTIVE") return respond(202, { status: "pending" });
    return respond(200, {
      status: "active",
      code: card.card_code,
      amountCents: card.amount_cents,
      recipient: card.recipient_name,
      expiresAt: card.expires_at
    });
  } catch (error) {
    return fail(error);
  }
};
