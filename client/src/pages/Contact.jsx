import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import SeoHead from "../components/SeoHead";
import { API_BASE_URL, APP_NAME, COMPANY_INFO } from "../config";
import { sanitizeInput } from "../utils/sanitize";
import { getUtmParams } from "../utils/utm";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
  website: "",
};

function validateForm(values) {
  const errors = {};
  const cleanedName = sanitizeInput(values.name, { maxLength: 100 });
  const cleanedEmail = sanitizeInput(values.email, { maxLength: 254 });
  const cleanedMessage = sanitizeInput(values.message, {
    multiline: true,
    maxLength: 2000,
  });

  if (!cleanedName) {
    errors.name = "Please enter your name.";
  } else if (cleanedName.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!cleanedEmail) {
    errors.email = "Please enter your email address.";
  } else if (
    cleanedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!cleanedMessage) {
    errors.message = "Please enter your message.";
  } else if (cleanedMessage.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return {
    errors,
    sanitized: {
      name: cleanedName,
      email: cleanedEmail,
      message: cleanedMessage,
    },
  };
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  // Explicit form status: "idle" | "sending" | "success" | "error"
  const [formStatus, setFormStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormStatus("idle");
    setStatusMessage("");

    const { errors, sanitized } = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const utmParams = getUtmParams();
    setFormStatus("sending");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: sanitized.name,
          email: sanitized.email,
          message: sanitized.message,
          website: form.website,
          ...utmParams,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormStatus("error");
        setStatusMessage(
          data.error || "Could not send your message right now."
        );
        return;
      }

      setForm(INITIAL_FORM);
      setFieldErrors({});
      setFormStatus("success");
      setStatusMessage(
        data.message ||
          "Thank you! Your message has been received. We will reply soon."
      );
    } catch {
      setFormStatus("error");
      setStatusMessage("Unable to reach the server right now.");
    }
  };

  return (
    <>
      <SeoHead
        title={`Contact Us — ${APP_NAME}`}
        description="Contact O'Clock Technologies for DDCET GO support via our form, ddcetgo@gmail.com, or +91 9081908466."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-800">
            Student Support
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Questions about DDCET mock tests, performance reports, or app
            access? Send us a message anytime and our team will get back to you.
          </p>
        </div>

        {/* Two columns on desktop (form left, contact details right), stacked on mobile */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Form Column */}
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900">
              Send a Message
            </h2>

            {formStatus === "success" && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-md border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <span>{statusMessage}</span>
              </div>
            )}

            {formStatus === "error" && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-md border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose-700"
                  aria-hidden="true"
                />
                <span>
                  {statusMessage} Please email us directly at{" "}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  .
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot spam trap */}
              <div
                aria-hidden="true"
                className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  placeholder="Enter your full name"
                  className="mt-1.5 block min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-brand-700"
                />
                {fieldErrors.name && (
                  <p id="name-error" className="mt-1.5 text-xs font-medium text-rose-700">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  placeholder="you@example.com"
                  className="mt-1.5 block min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-brand-700"
                />
                {fieldErrors.email && (
                  <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-700">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Message
                  </label>
                  <span className="text-xs text-slate-600">
                    {form.message.length} / 2000
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "message-error" : undefined}
                  placeholder="How can we help you?"
                  className="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:border-brand-700"
                />
                {fieldErrors.message && (
                  <p id="message-error" className="mt-1.5 text-xs font-medium text-rose-700">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={formStatus === "sending"}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-brand-700 px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {formStatus === "sending" ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Details Column */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <BrandLogo size="lg" />

              <p className="mt-4 text-sm font-semibold text-brand-800">
                {COMPANY_INFO.productBy}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Customer support is available any time for Diploma students
                preparing with {APP_NAME}. Reach out via this form or write to
                us directly.
              </p>

              <dl className="mt-6 space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="inline-flex min-h-[36px] items-center text-sm font-bold text-slate-900 underline underline-offset-4"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Mobile
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="inline-flex min-h-[36px] items-center text-sm font-bold text-slate-900 underline underline-offset-4"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                      {COMPANY_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-700">
                    <Headphones className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Support Availability
                    </dt>
                    <dd className="mt-0.5 text-sm text-slate-600">
                      Available any time for test &amp; report support
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
