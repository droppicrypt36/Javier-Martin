const {
  HttpError,
  assertMethod,
  fail,
  generateId,
  normalizeCode,
  normalizeText,
  parseBody,
  respond,
  supabaseRequest
} = require("./lib/shared");

const serviceTimes = new Set(["13:00", "13:30", "14:00", "14:30", "20:00", "20:30", "21:00", "21:30"]);

function madridToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

exports.handler = async (event) => {
  try {
    assertMethod(event, "POST");
    const body = parseBody(event);
    const name = normalizeText(body.name, 100);
    const email = normalizeText(body.email, 254).toLowerCase();
    const phone = normalizeText(body.phone, 40);
    const date = normalizeText(body.date, 10);
    const time = normalizeText(body.time, 5);
    const guests = Number(body.guests);
    const notes = normalizeText(body.notes, 1000);
    const referralCode = normalizeCode(body.referralCode);

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length < 6) {
      throw new HttpError(400, "Revisa nombre, correo y teléfono.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < madridToday() || !serviceTimes.has(time)) {
      throw new HttpError(400, "Selecciona una fecha futura y una hora disponible.");
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      throw new HttpError(400, "El número de comensales debe estar entre 1 y 8.");
    }
    if (body.consent !== true) throw new HttpError(400, "Es necesario aceptar el uso de datos para gestionar la reserva.");

    if (referralCode) {
      const ambassadors = await supabaseRequest(
        `ambassadors?referral_code=eq.${encodeURIComponent(referralCode)}&is_active=eq.true&select=id&limit=1`
      );
      if (!ambassadors?.length) throw new HttpError(400, "El código de embajador no es válido.");
    }

    const reservation = {
      id: generateId(),
      guest_name: name,
      guest_email: email,
      guest_phone: phone,
      reservation_date: date,
      reservation_time: time,
      guests,
      notes: notes || null,
      referral_code: referralCode || null,
      consent_at: new Date().toISOString(),
      qr_token: generateId(),
      status: "REQUESTED"
    };
    const inserted = await supabaseRequest("reservations", {
      method: "POST",
      body: reservation,
      prefer: "return=representation"
    });
    const saved = inserted?.[0];
    if (!saved) throw new HttpError(502, "No se recibió la referencia de la reserva.");

    return respond(201, {
      reservation: {
        id: saved.id,
        date: saved.reservation_date,
        time: saved.reservation_time,
        guests: saved.guests,
        qrToken: saved.qr_token
      }
    });
  } catch (error) {
    return fail(error);
  }
};
