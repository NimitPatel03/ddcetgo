import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "../config";

/**
 * Sets per-page title, meta description, canonical URL, and social tags via react-helmet-async.
 */
export default function SeoHead({ title, description, noindex = false }) {
  const { pathname } = useLocation();
  const normalizedPath = pathname === "/" ? "" : pathname;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImageUrl = `${SITE_URL}/og-image.png`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
    </Helmet>
  );
}
