const { randomUUID } = require("node:crypto");

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function respond(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff"
    },
    body: JSON.stringify(body)
  };
}

function parseBody(event) {
  try {
    return JSON.parse(event.body || "{}");
  } catch {
    throw new HttpError(400, "El cuerpo de la solicitud no es JSON válido.");
  }
}

function assertMethod(event, method) {
  if (event.httpMethod !== method) throw new HttpError(405, "Método no permitido.");
}

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new HttpError(503, `Falta configurar ${name} en Netlify.`);
  return value;
}

function supabaseConfig() {
  return {
    url: requiredEnv("SUPABASE_URL").replace(/\/+$/, ""),
    key: requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
    anonKey: requiredEnv("SUPABASE_ANON_KEY")
  };
}

async function supabaseRequest(path, { method = "GET", body, prefer, key } = {}) {
  const config = supabaseConfig();
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key || config.key,
      Authorization: `Bearer ${key || config.key}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {})
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });
  const text = await response.text();
  let result = null;
  if (text) {
    try {
      result = JSON.parse(text);
    } catch {
      throw new HttpError(502, "Supabase devolvió una respuesta inesperada.");
    }
  }
  if (!response.ok) {
    const message = response.status === 409
      ? "El registro ya existe."
      : "No se pudo completar la operación en Supabase.";
    throw new HttpError(response.status >= 500 ? 502 : response.status, message);
  }
  return result;
}

async function supabaseRpc(name, body) {
  const config = supabaseConfig();
  const response = await fetch(`${config.url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  const text = await response.text();
  let result = null;
  if (text) {
    try {
      result = JSON.parse(text);
    } catch {
      throw new HttpError(502, "Supabase devolvió una respuesta inesperada.");
    }
  }
  if (!response.ok) {
    throw new HttpError(response.status >= 500 ? 502 : response.status, result?.message || "La operación de base de datos no se pudo completar.");
  }
  return result;
}

function generateId() {
  return randomUUID();
}

function normalizeText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function normalizeCode(value) {
  return normalizeText(value, 40).toUpperCase();
}

async function requireStaff(event) {
  const authorization = event.headers?.authorization || event.headers?.Authorization || "";
  const accessToken = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!accessToken) throw new HttpError(401, "Inicia sesión con una cuenta del equipo.");

  const config = supabaseConfig();
  const response = await fetch(`${config.url}/auth/v1/user`, {
    headers: { apikey: config.anonKey, Authorization: `Bearer ${accessToken}` }
  });
  if (!response.ok) throw new HttpError(401, "La sesión ha caducado. Inicia sesión de nuevo.");
  const user = await response.json();
  if (user.app_metadata?.role !== "staff") throw new HttpError(403, "Esta cuenta no tiene acceso al panel de sala.");
  return user;
}

function fail(error) {
  if (error instanceof HttpError) return respond(error.statusCode, { error: error.message });
  console.error("Netlify function error:", error);
  return respond(500, { error: "No se pudo completar la solicitud. Inténtalo de nuevo." });
}

module.exports = {
  HttpError,
  assertMethod,
  fail,
  generateId,
  normalizeCode,
  normalizeText,
  parseBody,
  requiredEnv,
  respond,
  requireStaff,
  supabaseConfig,
  supabaseRequest,
  supabaseRpc
};
