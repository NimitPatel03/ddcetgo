import { useEffect, useState } from "react";
import { CalendarClock, ExternalLink, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  LAUNCH_DATE,
  LAUNCH_DATE_FULL,
  LAUNCH_DATE_SHORT,
  PLAY_STORE_URL,
} from "../config";
import { buildPlayStoreUrl } from "../utils/utm";

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds };
}

function PlayIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.685 2.685-9.825 5.565 7.14-8.25zm3.743-1.635l2.587 1.465c.86.487.86 1.74 0 2.226l-2.587 1.465-2.927-2.928 2.927-2.228zM7.71 2.693l9.825 5.565-2.685 2.685-7.14-8.25z" />
    </svg>
  );
}

/**
 * Shared Google Play CTA used across the site.
 * - When PLAY_STORE_URL is empty: renders "Coming Soon on Google Play - 15 Dec" + live countdown.
 * - When PLAY_STORE_URL is set: renders "Get it on Google Play" link (with UTM referrer) + desktop QR code.
 */
export default function PlayStoreButton({
  compact = false,
  showCountdown = true,
  showQrOnDesktop = true,
  variant = "primary",
  className = "",
}) {
  const playStoreHref = buildPlayStoreUrl(PLAY_STORE_URL);
  const hasPlayStoreUrl = Boolean(playStoreHref);
  const [countdown, setCountdown] = useState(() => getTimeRemaining(LAUNCH_DATE));
  const [showLaunchNote, setShowLaunchNote] = useState(false);

  useEffect(() => {
    if (hasPlayStoreUrl || !showCountdown) return undefined;
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(LAUNCH_DATE));
    }, 1000);
    return () => clearInterval(timer);
  }, [hasPlayStoreUrl, showCountdown]);

  const buttonTheme =
    variant === "inverse"
      ? "bg-white text-slate-900 border border-slate-200"
      : "bg-slate-900 text-white border border-slate-900";

  if (hasPlayStoreUrl) {
    return (
      <div className={`inline-flex flex-wrap items-center gap-4 ${className}`}>
        <a
          href={playStoreHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md font-semibold ${
            compact
              ? "px-4 py-2 text-xs sm:text-sm"
              : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base"
          } ${buttonTheme}`}
        >
          <PlayIcon className="h-5 w-5 shrink-0 text-emerald-400" />
          <span>Get it on Google Play</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>

        {showQrOnDesktop && !compact && (
          <div className="hidden lg:flex items-center gap-3 rounded-md border border-slate-200 bg-white p-2.5">
            <div className="rounded bg-white p-1">
              <QRCodeSVG
                value={playStoreHref}
                size={68}
                level="M"
                title="Scan to open DDCET GO on Google Play"
              />
            </div>
            <div className="pr-1 text-left">
              <p className="flex items-center gap-1 text-xs font-bold text-slate-900">
                <Smartphone className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                Scan on Phone
              </p>
              <p className="mt-0.5 max-w-[110px] text-[11px] leading-tight text-slate-600">
                Open Google Play directly on Android
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-start gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => setShowLaunchNote((prev) => !prev)}
        aria-expanded={compact ? showLaunchNote : undefined}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md font-semibold ${
          compact
            ? "px-4 py-2 text-xs sm:text-sm"
            : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base"
        } ${buttonTheme}`}
      >
        <PlayIcon
          className={`h-5 w-5 shrink-0 ${
            variant === "inverse" ? "text-emerald-700" : "text-emerald-400"
          }`}
        />
        <span>Coming Soon on Google Play - {LAUNCH_DATE_SHORT}</span>
      </button>

      {compact && showLaunchNote && (
        <p className="text-xs font-medium text-slate-700">
          Launching on Google Play on {LAUNCH_DATE_FULL}.
        </p>
      )}

      {showCountdown && !compact && (
        <div
          aria-live="polite"
          className="flex flex-wrap items-center gap-2.5 rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs"
        >
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand-800">
            <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
            {countdown.expired
              ? `Launching ${LAUNCH_DATE_FULL}`
              : `Launch Countdown (${LAUNCH_DATE_FULL}):`}
          </span>

          {!countdown.expired && (
            <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900">
              <span className="rounded bg-slate-100 px-2 py-1">
                {String(countdown.days).padStart(2, "0")}d
              </span>
              <span aria-hidden="true">:</span>
              <span className="rounded bg-slate-100 px-2 py-1">
                {String(countdown.hours).padStart(2, "0")}h
              </span>
              <span aria-hidden="true">:</span>
              <span className="rounded bg-slate-100 px-2 py-1">
                {String(countdown.minutes).padStart(2, "0")}m
              </span>
              <span aria-hidden="true">:</span>
              <span className="rounded bg-slate-100 px-2 py-1">
                {String(countdown.seconds).padStart(2, "0")}s
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
