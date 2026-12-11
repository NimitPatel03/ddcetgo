import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { APP_NAME } from "../config";

export default function NotFound() {
  return (
    <>
      <SeoHead
        title={`Page Not Found — ${APP_NAME}`}
        description="The page you requested could not be found on the DDCET GO website."
        noindex
      />

      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-bold uppercase tracking-wider text-brand-700">
          404 Error
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
