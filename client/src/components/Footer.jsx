import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, DISCLAIMER, LAST_UPDATED, PRICING } from "../config";
import BrandLogo from "./BrandLogo";
import PlayStoreButton from "./PlayStoreButton";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-md"
              aria-label="DDCET GO Home"
            >
              <BrandLogo />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Mock test preparation app for Diploma to Degree (DDCET) students.
              Practice multiple full papers and improve with clear topic,
              subject, and exam reports. {PRICING.shortHighlight}.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
              {COMPANY_INFO.productBy}
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Explore
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[44px] items-center text-slate-700 underline-offset-4 focus-visible:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/features"
                  className="inline-flex min-h-[44px] items-center text-slate-700 underline-offset-4 focus-visible:underline"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center text-slate-700 underline-offset-4 focus-visible:underline"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="inline-flex min-h-[44px] items-center text-slate-700 underline-offset-4 focus-visible:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="inline-flex min-h-[44px] items-center text-slate-700 underline-offset-4 focus-visible:underline"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Play Store */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Get the App &amp; Support
            </h2>
            <div className="mt-4">
              <PlayStoreButton
                compact
                showCountdown={false}
                showQrOnDesktop={false}
              />
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 py-1">
                <MapPin className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Independence Disclaimer, Last Updated & Copyright */}
        <div className="mt-10 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs leading-relaxed text-slate-600">
              {DISCLAIMER}
            </p>
            <div className="flex flex-col gap-1 text-xs text-slate-600 sm:flex-row sm:items-center sm:gap-4 lg:shrink-0">
              <span>Last updated: {LAST_UPDATED}</span>
              <span>
                © {new Date().getFullYear()} {COMPANY_INFO.companyName}. All
                rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
