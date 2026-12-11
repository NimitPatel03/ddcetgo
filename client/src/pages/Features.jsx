import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Headphones,
  Layers,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import PlayStoreButton from "../components/PlayStoreButton";
import ReportMockup from "../components/ReportMockups";
import SeoHead from "../components/SeoHead";
import { APP_NAME, CORE_FEATURES, PRICING } from "../config";

const ICON_MAP = {
  Layers,
  BookOpen,
  FileCheck2,
  TrendingUp,
  BarChart3,
  Headphones,
};

export default function Features() {
  return (
    <>
      <SeoHead
        title={`Features & Reports — ${APP_NAME}`}
        description="Explore DDCET GO mock test reports: per-topic, per-subject, per-exam, per-mock-test, overall analysis, and anytime support."
      />

      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-800">
              Built for DDCET Aspirants
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Detailed Reports After Every Mock Test
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              Practicing multiple different DDCET papers only works when you
              know what to fix next. {APP_NAME} breaks down every test from
              topic level up to your overall trajectory—starting with your{" "}
              <strong className="font-semibold text-slate-900">
                first test free
              </strong>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Feature + Sample Report Mockup Rows */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:space-y-20 lg:px-8 lg:py-20">
        {CORE_FEATURES.map((feature, index) => {
          const Icon = ICON_MAP[feature.iconKey] || Layers;
          const reverseOnDesktop = index % 2 === 1;

          return (
            <article
              key={feature.id}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-6 ${
                  reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {feature.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {feature.detailDesc}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-800">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`lg:col-span-6 ${
                  reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ReportMockup featureId={feature.id} />
              </div>
            </article>
          );
        })}
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {PRICING.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                {PRICING.subheadline} Have a question before downloading?{" "}
                <Link
                  to="/contact"
                  className="font-semibold text-brand-700 underline underline-offset-4"
                >
                  Contact our support team
                </Link>
                .
              </p>
            </div>
            <PlayStoreButton />
          </div>
        </div>
      </section>
    </>
  );
}
