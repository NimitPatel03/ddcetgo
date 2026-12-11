import SeoHead from "../components/SeoHead";
import { APP_NAME, COMPANY_INFO, LAST_UPDATED } from "../config";

export default function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title={`Privacy Policy — ${APP_NAME}`}
        description="Read how DDCET GO and O'Clock Technologies collect, store, and use contact form messages in Supabase."
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              1. Who Operates This Website
            </h2>
            <p className="mt-2">
              This website for <strong>{APP_NAME}</strong> is operated by{" "}
              <strong>{COMPANY_INFO.companyName}</strong>, located in{" "}
              {COMPANY_INFO.address}. You can contact us anytime at{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-brand-700 underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              or{" "}
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-semibold text-brand-700 underline"
              >
                {COMPANY_INFO.phone}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit the Contact Us form, we collect your{" "}
              <strong>name</strong>, <strong>email address</strong>, and{" "}
              <strong>message</strong>. If you arrived at the website using a
              campaign link, standard UTM parameters (such as{" "}
              <code>utm_source</code>, <code>utm_medium</code>,{" "}
              <code>utm_campaign</code>, <code>utm_term</code>, and{" "}
              <code>utm_content</code>) are stored temporarily in your
              browser&apos;s <code>sessionStorage</code> and included with your
              form submission or Google Play referral link.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. How Your Information Is Stored and Used
            </h2>
            <p className="mt-2">
              Contact form submissions are stored securely in{" "}
              <strong>Supabase</strong> using insert-only database access and
              are used strictly to read and reply to your support inquiry. We do
              not sell, rent, or share your contact details with third-party
              advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Cookies and Tracking
            </h2>
            <p className="mt-2">
              This website does not set advertising or tracking cookies.
              Campaign UTM parameters are kept only in <code>sessionStorage</code>{" "}
              for the duration of your browser tab session.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Your Rights and Inquiries
            </h2>
            <p className="mt-2">
              To request correction or deletion of a message you submitted
              through the contact form, write to{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-brand-700 underline"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
