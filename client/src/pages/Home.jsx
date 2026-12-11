import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  FileCheck2,
  FileText,
  Headphones,
  Layers,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import PhoneMockup from "../components/PhoneMockup";
import PlayStoreButton from "../components/PlayStoreButton";
import SeoHead from "../components/SeoHead";
import {
  APP_NAME,
  APP_SCREENSHOTS,
  CORE_FEATURES,
  FAQ_ITEMS,
  PRICING,
} from "../config";

const ICON_MAP = {
  Layers,
  BookOpen,
  FileCheck2,
  TrendingUp,
  BarChart3,
  Headphones,
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Take a Mock Test",
    description:
      "Start with your first DDCET mock test completely free, or practice across multiple different full-length papers.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Get Detailed Reports",
    description:
      "Immediately review per-topic, per-subject, per-exam, and per-mock-test breakdowns after submitting your paper.",
    icon: BarChart3,
  },
  {
    step: "03",
    title: "Improve Your Score",
    description:
      "Focus revision on weak chapters, track overall progress across attempts, and walk into exam day prepared.",
    icon: TrendingUp,
  },
];

export default function Home() {
  return (
    <>
      <SeoHead
        title={`${APP_NAME} — DDCET Mock Tests & Reports`}
        description="Practice Diploma to Degree (DDCET) mock test papers with per-topic, per-subject, and overall performance reports. First test free."
      />

      {/* Hero Section: 2-column on desktop, stacked on mobile/tablet */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-block rounded-md border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 sm:text-sm">
                {PRICING.shortHighlight}
              </p>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.1rem] lg:leading-[1.12]">
                Smart Mock Tests &amp; Reports for{" "}
                <span className="text-brand-700">DDCET Preparation</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Built for Diploma students aiming for a Degree seat. Practice
                with multiple different mock test papers and see clear
                per-topic, per-subject, and overall performance reports after
                every attempt.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium text-slate-800">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5">
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Multiple practice papers
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5">
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  First mock test free
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5">
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  One-time {PRICING.paidTier.price} unlock
                </span>
              </div>

              <div className="mt-8">
                <PlayStoreButton />
              </div>
            </div>

            <div className="lg:col-span-5">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights: 3-column grid on desktop, 2-col on tablet, 1-col on mobile */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-700">
            Why Students Use {APP_NAME}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Every Report You Need to Improve Faster
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Practice multiple full mock test papers and turn each test into
            clear, actionable study feedback.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconKey] || Layers;
            return (
              <article
                key={feature.id}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.shortDesc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/features"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
          >
            <span>Explore Sample Reports &amp; All Features</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* App Screenshots (below the fold, lazy-loaded WebP) */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-700">
              Inside the App
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Clean Interface Built for Focused Practice
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APP_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="mx-auto h-auto w-full max-w-[260px] rounded-md border border-slate-200 object-contain"
                />
                <figcaption className="mt-3 text-center text-sm font-semibold text-slate-800">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Highlight */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
              {PRICING.badge}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {PRICING.headline}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {PRICING.subheadline}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {PRICING.freeTier.title}
                  </h3>
                  <span className="rounded bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    {PRICING.freeTier.priceLabel}
                  </span>
                </div>
                <p className="mt-4 text-4xl font-extrabold text-slate-900">
                  {PRICING.freeTier.price}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {PRICING.freeTier.note}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {PRICING.freeTier.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-800">
                  {PRICING.freeTier.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border-2 border-brand-700 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {PRICING.paidTier.title}
                  </h3>
                  <span className="rounded bg-brand-700 px-2.5 py-1 text-xs font-bold text-white">
                    {PRICING.paidTier.priceLabel}
                  </span>
                </div>
                <p className="mt-4 text-4xl font-extrabold text-slate-900">
                  {PRICING.paidTier.price}
                </p>
                <p className="mt-1 text-xs font-semibold text-brand-800">
                  {PRICING.paidTier.note}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {PRICING.paidTier.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-800">
                  {PRICING.paidTier.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (3 steps) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-700">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Three Simple Steps to Better DDCET Scores
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const StepIcon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                    <StepIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-extrabold text-slate-600">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Expandable FAQ (native accessible <details>/<summary>) */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-700">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group rounded-lg border border-slate-200 bg-slate-50"
              >
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-600 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-slate-200 bg-white px-5 py-4 text-sm leading-relaxed text-slate-700">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-lg bg-brand-900 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                Ready to Start Practicing for DDCET?
              </h2>
              <p className="mt-3 text-base text-slate-200 sm:text-lg">
                Take your first mock test free, review detailed per-topic and
                per-subject reports, and unlock all papers with a one-time{" "}
                {PRICING.paidTier.price} payment.
              </p>
            </div>
            <div className="shrink-0">
              <PlayStoreButton variant="inverse" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
