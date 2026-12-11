import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { contactLimiter } from "../middleware/rateLimiter.js";
import { contactSchema } from "../validation/contactSchema.js";

const router = Router();

/**
 * POST /api/contact
 * Validates and sanitizes contact form input + optional UTM fields,
 * then performs an insert-only write to Supabase. Never reads stored rows.
 */
router.post("/", contactLimiter, async (req, res, next) => {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return res.status(400).json({
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      });
    }

    const {
      name,
      email,
      message,
      website,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
    } = parsed.data;

    // Honeypot triggered by automated spam bots: silently acknowledge without writing.
    if (website && website.trim().length > 0) {
      return res.status(201).json({
        success: true,
        message: "Thank you! Your message has been received.",
      });
    }

    // Insert-only write (default minimal return avoids triggering RLS SELECT).
    const { error } = await supabase.from("contact_messages").insert([
      {
        name,
        email,
        message,
        utm_source,
        utm_medium,
        utm_campaign,
        utm_term,
        utm_content,
      },
    ]);

    if (error) {
      return res.status(502).json({
        error: "Unable to save your message right now.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Thank you! Your message has been received. We will reply soon.",
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
