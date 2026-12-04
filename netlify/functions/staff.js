const { randomBytes } = require("node:crypto");
const {
  assertMethod,
  fail,
  HttpError,
  normalizeCode,
  normalizeText,
  parseBody,
  respond,
  requireStaff,
  supabaseRequest,
  supabaseRpc
} = require("./lib/shared");

const socialHosts = new Set([
  "instagram.com", "www.instagram.com",
  "tiktok.com", "www.tiktok.com",
  "x.com", "www.x.com",
  "twitter.com", "www.twitter.com",
  "facebook.com", "www.facebook.com",
  "threads.net", "www.threads.net",
  "youtube.com", "www.youtube.com"
]);
const ambassadorAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function createReferralCode() {
  const bytes = randomBytes(8);
  return `JM-${[...bytes].map((byte) => ambassadorAlphabet[byte % ambassadorAlphabet.length]).join("")}`;
}

function approvedSocialUrl(value) {
  if (typeof value !== "string" || value.length > 500) throw new HttpError(400, "El enlace de la mención no es válido.");
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new HttpError(400, "Introduce un enlace público válido.");
  }
  if (url.protocol !== "https:" || !socialHosts.has(url.hostname) || url.username || url.password) {
    throw new HttpError(400, "El enlace debe pertenecer a una red social admitida.");
  }
  return url.toString();
}

async function findActiveGift(code) {
  const safeCode = normalizeCode(code);
  if (!/^JMR-[A-F0-9]{20}$/.test(safeCode)) throw new HttpError(400, "El código QR de tarjeta no es válido.");
  const cards = await supabaseRequest(
    `gift_cards?card_code=eq.${encodeURIComponent(safeCode)}&status=eq.ACTIVE&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=id,card_code,amount_cents,expires_at,recipient_name&limit=1`
  );
  if (!cards?.length) throw new HttpError(404, "La tarjeta no está activa, ha caducado o ya se canjeó.");
  return cards[0];
}

exports.handler = async (event) => {
  try {
    assertMethod(event, "POST");
    const staffUser = await requireStaff(event);
    const body = parseBody(event);

    if (body.action === "validate-gift") {
      const card = await findActiveGift(body.code);
      return respond(200, { amountCents: card.amount_cents, expiresAt: card.expires_at });
    }

    if (body.action === "redeem-gift") {
      const card = await findActiveGift(body.code);
      const result = await supabaseRpc("redeem_gift_card", {
        p_card_code: card.card_code,
        p_staff_user_id: staffUser.id
      });
      return respond(200, result);
    }

    if (body.action === "validate-reservation") {
      const qrToken = normalizeText(body.qrToken, 80);
      if (!/^[0-9a-f-]{36}$/i.test(qrToken)) throw new HttpError(400, "El código QR de reserva no es válido.");
      const rows = await supabaseRequest(
        `reservations?qr_token=eq.${encodeURIComponent(qrToken)}&select=id,guest_name,reservation_date,reservation_time,guests,status,vip&limit=1`
      );
      if (!rows?.length) throw new HttpError(404, "No se encontró esta reserva.");
      const reservation = rows[0];
      return respond(200, {
        guestName: reservation.guest_name,
        date: reservation.reservation_date,
        time: reservation.reservation_time,
        guests: reservation.guests,
        status: reservation.status,
        vip: reservation.vip
      });
    }

    if (body.action === "mark-vip") {
      const qrToken = normalizeText(body.qrToken, 80);
      if (!/^[0-9a-f-]{36}$/i.test(qrToken)) throw new HttpError(400, "El código QR de reserva no es válido.");
      const updated = await supabaseRequest(
        `reservations?qr_token=eq.${encodeURIComponent(qrToken)}&status=neq.CANCELLED`,
        {
          method: "PATCH",
          body: { vip: true },
          prefer: "return=representation"
        }
      );
      if (!updated?.length) throw new HttpError(404, "No se pudo etiquetar la reserva como VIP.");
      return respond(200, { vip: true });
    }

    if (body.action === "attend-reservation") {
      const qrToken = normalizeText(body.qrToken, 80);
      if (!/^[0-9a-f-]{36}$/i.test(qrToken)) throw new HttpError(400, "El código QR de reserva no es válido.");
      const result = await supabaseRpc("attend_reservation", {
        p_qr_token: qrToken,
        p_staff_user_id: staffUser.id
      });
      return respond(200, result);
    }

    if (body.action === "verify-mention") {
      const referralCode = normalizeCode(body.referralCode);
      const mentionUrl = approvedSocialUrl(body.url);
      const ambassadors = await supabaseRequest(
        `ambassadors?referral_code=eq.${encodeURIComponent(referralCode)}&is_active=eq.true&select=id&limit=1`
      );
      if (!ambassadors?.length) throw new HttpError(404, "El código de embajador no está activo.");
      const result = await supabaseRpc("award_ambassador_points", {
        p_referral_code: referralCode,
        p_event_type: "social_mention",
        p_points: 50,
        p_source_id: mentionUrl,
        p_staff_user_id: staffUser.id,
        p_metadata: { mention_url: mentionUrl }
      });
      return respond(200, {
        duplicate: result.duplicate,
        pointsAwarded: result.points_awarded
      });
    }

    if (body.action === "create-ambassador") {
      const name = normalizeText(body.name, 100);
      const email = normalizeText(body.email, 254).toLowerCase();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new HttpError(400, "Introduce nombre y correo válidos.");
      }
      const referralCode = createReferralCode();
      await supabaseRequest("ambassadors", {
        method: "POST",
        body: {
          display_name: name,
          email,
          referral_code: referralCode,
          is_active: true
        },
        prefer: "return=minimal"
      });
      return respond(201, { referralCode });
    }

    if (body.action === "list-ambassadors") {
      const ambassadors = await supabaseRequest(
        "ambassadors?is_active=eq.true&select=display_name,referral_code,points&order=points.desc&limit=100"
      );
      return respond(200, {
        ambassadors: ambassadors.map((item) => ({
          name: item.display_name,
          referralCode: item.referral_code,
          points: item.points
        }))
      });
    }

    throw new HttpError(400, "Operación de sala no reconocida.");
  } catch (error) {
    return fail(error);
  }
};
