import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import PlayStoreButton from "./PlayStoreButton";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const location = useLocation();
  const menuOpen = openForPath === location.pathname;
  const toggleBtnRef = useRef(null);
  const firstLinkRef = useRef(null);

  // Manage focus & Escape key when mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return undefined;

    firstLinkRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleToggle = () => {
    setOpenForPath((prev) =>
      prev === location.pathname ? null : location.pathname
    );
  };

  const handleMobileLinkClick = () => {
    setOpenForPath(null);
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-md"
          aria-label="DDCET GO Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation (1024px and up) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center rounded-md px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? "bg-brand-50 text-brand-800"
                    : "text-slate-700"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <PlayStoreButton compact showCountdown={false} showQrOnDesktop={false} />
        </div>

        {/* Mobile / Tablet hamburger toggle (< 1024px) */}
        <div className="flex items-center lg:hidden">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={handleToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-800"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile/tablet menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item, idx) => (
              <NavLink
                key={item.to}
                ref={idx === 0 ? firstLinkRef : undefined}
                to={item.to}
                end={item.to === "/"}
                onClick={handleMobileLinkClick}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-4 py-2.5 text-base font-semibold ${
                    isActive
                      ? "bg-brand-50 text-brand-800"
                      : "text-slate-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <PlayStoreButton
              compact
              showCountdown={false}
              showQrOnDesktop={false}
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
