import { z } from "zod";
import { sanitizeText } from "../utils/sanitize.js";

const cleanSingleLine = (val) =>
  typeof val === "string" ? sanitizeText(val, { multiline: false }) : val;

const cleanMultiLine = (val) =>
  typeof val === "string" ? sanitizeText(val, { multiline: true }) : val;

const optionalUtmField = z.preprocess((val) => {
  if (val === null || val === undefined) return null;
  const cleaned = cleanSingleLine(String(val));
  return cleaned.length > 0 ? cleaned.slice(0, 200) : null;
}, z.string().max(200).nullable());

/**
 * Zod schema matching the Supabase contact_messages RLS length constraints,
 * input sanitization, honeypot field, and nullable UTM tracking fields.
 */
export const contactSchema = z.object({
  name: z.preprocess(
    cleanSingleLine,
    z
      .string({ error: "Name is required." })
      .min(1, "Please enter your name.")
      .max(100, "Name must be 100 characters or fewer.")
  ),
  email: z.preprocess(
    cleanSingleLine,
    z
      .email("Please enter a valid email address.")
      .min(3, "Please enter a valid email address.")
      .max(254, "Email must be 254 characters or fewer.")
  ),
  message: z.preprocess(
    cleanMultiLine,
    z
      .string({ error: "Message is required." })
      .min(1, "Please enter a message.")
      .max(2000, "Message must be 2000 characters or fewer.")
  ),
  website: z.string().optional().default(""),
  utm_source: optionalUtmField.optional().default(null),
  utm_medium: optionalUtmField.optional().default(null),
  utm_campaign: optionalUtmField.optional().default(null),
  utm_term: optionalUtmField.optional().default(null),
  utm_content: optionalUtmField.optional().default(null),
});
