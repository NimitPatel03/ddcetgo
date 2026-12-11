import { APP_NAME } from "../config";

/**
 * Displays the compressed WebP DDCET GO logo alongside the brand wordmark.
 */
export default function BrandLogo({ size = "md", showText = true, label = APP_NAME }) {
  const hasLogoWebp =
    typeof __HAS_LOGO_WEBP__ !== "undefined" && __HAS_LOGO_WEBP__;

  const badgeSize = size === "lg" ? "h-12 w-12 text-base" : "h-10 w-10 text-sm";
  const pxSize = size === "lg" ? 48 : 40;
  const textSize = size === "lg" ? "text-xl" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {hasLogoWebp ? (
        <img
          src="/logo.webp"
          alt={`${APP_NAME} logo`}
          width={pxSize}
          height={pxSize}
          className={`${badgeSize} rounded-md object-cover shrink-0 border border-slate-200`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${badgeSize} inline-flex shrink-0 items-center justify-center rounded-md bg-brand-900 font-extrabold tracking-tight text-white`}
        >
          DG
        </span>
      )}
      {showText && (
        <span
          className={`${textSize} font-extrabold tracking-tight text-slate-900`}
        >
          {label}
        </span>
      )}
    </span>
  );
}
