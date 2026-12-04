const {
  assertMethod,
  fail,
  HttpError,
  normalizeText,
  parseBody,
  respond,
  supabaseConfig
} = require("./lib/shared");

exports.handler = async (event) => {
  try {
    assertMethod(event, "POST");
    const body = parseBody(event);
    const email = normalizeText(body.email, 254).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      throw new HttpError(400, "Introduce el correo y la contraseña de tu cuenta de equipo.");
    }

    const config = supabaseConfig();
    const tokenResponse = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: config.anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const token = await tokenResponse.json();
    if (!tokenResponse.ok || !token.access_token) throw new HttpError(401, "Credenciales no válidas.");

    const userResponse = await fetch(`${config.url}/auth/v1/user`, {
      headers: { apikey: config.anonKey, Authorization: `Bearer ${token.access_token}` }
    });
    const user = userResponse.ok ? await userResponse.json() : null;
    if (user?.app_metadata?.role !== "staff") {
      throw new HttpError(403, "La cuenta no tiene permisos de sala.");
    }
    return respond(200, {
      accessToken: token.access_token,
      expiresIn: token.expires_in
    });
  } catch (error) {
    return fail(error);
  }
};
