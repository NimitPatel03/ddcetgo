function stripControlChars(str, multiline) {
  let out = "";
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code === 127) continue;
    if (code < 32) {
      if (multiline && (code === 10 || code === 13)) {
        out += str[i];
      } else if (!multiline) {
        out += " ";
      }
      continue;
    }
    out += str[i];
  }
  return out;
}

/**
 * Strips HTML tags and ASCII control characters, then trims and enforces max length.
 */
export function sanitizeInput(value, { multiline = false, maxLength = 2000 } = {}) {
  if (typeof value !== "string") return "";

  let cleaned = value.replace(/<[^>]*>/g, "");
  cleaned = stripControlChars(cleaned, multiline);

  if (multiline) {
    cleaned = cleaned.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n");
  } else {
    cleaned = cleaned.replace(/\s+/g, " ");
  }

  return cleaned.trim().slice(0, maxLength);
}
