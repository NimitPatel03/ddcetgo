import { sanitizeInput } from "./sanitize";

const STORAGE_KEY = "ddcetgo_utm";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/**
 * Captures UTM query parameters on first visit (or when new UTM params appear)
 * and persists them in sessionStorage for the current browser session.
 */
export function captureUtmParams() {
  if (typeof window === "undefined") return;

  try {
    const params = new URLSearchParams(window.location.search);
    const incoming = {};
    let hasIncoming = false;

    for (const key of UTM_KEYS) {
      const raw = params.get(key);
      if (raw) {
        const cleaned = sanitizeInput(raw, { maxLength: 200 });
        if (cleaned) {
          incoming[key] = cleaned;
          hasIncoming = true;
        }
      }
    }

    const existingRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (hasIncoming && !existingRaw) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
    } else if (!existingRaw) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({}));
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
}

/**
 * Returns stored UTM parameters as nullable values (max 200 chars each).
 */
export function getUtmParams() {
  const result = {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_term: null,
    utm_content: null,
  };

  if (typeof window === "undefined") return result;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return result;
    const parsed = JSON.parse(raw);
    for (const key of UTM_KEYS) {
      if (typeof parsed[key] === "string" && parsed[key].trim()) {
        result[key] = sanitizeInput(parsed[key], { maxLength: 200 }) || null;
      }
    }
  } catch {
    // Ignore storage/parse errors
  }

  return result;
}

/**
 * Appends captured UTM parameters to PLAY_STORE_URL using Google Play's `referrer` query parameter.
 */
export function buildPlayStoreUrl(baseUrl) {
  if (!baseUrl || !baseUrl.trim()) return "";

  const utms = getUtmParams();
  const referrerParts = [];

  for (const key of UTM_KEYS) {
    if (utms[key]) {
      referrerParts.push(`${key}=${encodeURIComponent(utms[key])}`);
    }
  }

  if (referrerParts.length === 0) return baseUrl.trim();

  try {
    const url = new URL(baseUrl.trim());
    url.searchParams.set("referrer", referrerParts.join("&"));
    return url.toString();
  } catch {
    return baseUrl.trim();
  }
}
