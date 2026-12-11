import SeoHead from "../components/SeoHead";
import { APP_NAME, COMPANY_INFO, DISCLAIMER, LAST_UPDATED, PRICING } from "../config";

export default function TermsAndConditions() {
  return (
    <>
      <SeoHead
        title={`Terms & Conditions — ${APP_NAME}`}
        description="Terms and conditions for using the DDCET GO website and mock test app by O'Clock Technologies."
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing this website or using the <strong>{APP_NAME}</strong>{" "}
              Android application operated by{" "}
              <strong>{COMPANY_INFO.companyName}</strong> ({COMPANY_INFO.address}
              ), you agree to these Terms &amp; Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Educational Purpose &amp; Independence
            </h2>
            <p className="mt-2">
              {APP_NAME} provides mock tests and performance reports to help
              Diploma students prepare for the Diploma to Degree entrance test
              (DDCET). {DISCLAIMER}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. Pricing and Access
            </h2>
            <p className="mt-2">
              The first mock test is provided free of charge. Full access to the
              remaining mock test papers requires a single one-time payment of{" "}
              <strong>{PRICING.paidTier.price}</strong> inside the app, with no
              recurring subscription fees.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Acceptable Use
            </h2>
            <p className="mt-2">
              You agree not to misuse the website or contact form, attempt
              automated spam submissions, or redistribute app mock test content
              without permission from {COMPANY_INFO.companyName}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Contact
            </h2>
            <p className="mt-2">
              For questions about these terms, contact{" "}
              <strong>{COMPANY_INFO.companyName}</strong> at{" "}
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
        </div>
      </article>
    </>
  );
}
