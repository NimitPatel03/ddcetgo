import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";
const rawOrigins = process.env.CLIENT_ORIGIN || (nodeEnv === "production" ? "" : "http://localhost:5173");

const clientOrigins = rawOrigins
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

/**
 * Validated runtime configuration loaded strictly from environment variables.
 */
export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv,
  clientOrigins,
  supabaseUrl: (process.env.SUPABASE_URL || "").trim(),
  supabaseKey: (process.env.SUPABASE_KEY || "").trim(),
};

if (!env.supabaseUrl || !env.supabaseKey) {
  throw new Error(
    "Missing SUPABASE_URL or SUPABASE_KEY in server/.env. Check server/.env.example."
  );
}

if (env.nodeEnv === "production") {
  if (env.clientOrigins.length === 0) {
    throw new Error(
      "Missing CLIENT_ORIGIN in production. Set an explicit allowlist origin."
    );
  }
  if (env.clientOrigins.includes("*")) {
    throw new Error(
      "Wildcard '*' is not allowed in CLIENT_ORIGIN in production."
    );
  }
}
