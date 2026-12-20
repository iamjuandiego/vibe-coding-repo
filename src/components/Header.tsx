import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { useTheme } from "../context/ThemeContext";
import { cx } from "./ui";

const links = [
  { key: "home", to: "/", end: true },
  { key: "services", to: "/servicios", end: false },
  { key: "portfolio", to: "/portfolio", end: false },
  { key: "caravan", to: "/caravana", end: false },
  { key: "content", to: "/#contenido", end: false },
  { key: "cv", to: "/cv", end: false },
  { key: "contact", to: "/contacto", end: false }
] as const;

export function Header(): JSX.Element {
  const { t, locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const labels = t.nav;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash, locale]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cx(
      "rounded-full px-3 py-2 text-sm font-medium",
      isActive ? "bg-ink text-paper" : "text-ink hover:bg-elevated"
    );

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          iamjuandiego
        </Link>
        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label={labels.home}>
          {links.map((link) =>
            link.key === "content" ? (
              <Link
                key={link.key}
                to={link.to}
                className={cx(
                  "rounded-full px-3 py-2 text-sm font-medium",
                  location.pathname === "/" && location.hash === "#contenido"
                    ? "bg-ink text-paper"
                    : "text-ink hover:bg-elevated"
                )}
              >
                {labels.content}
              </Link>
            ) : (
              <NavLink key={link.key} to={link.to} end={link.end} className={linkClass}>
                {labels[link.key]}
              </NavLink>
            )
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <div className="flex rounded-full border border-line p-0.5" role="group" aria-label={labels.language}>
            {(["es", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={cx(
                  "min-h-11 min-w-11 rounded-full px-2 text-xs font-semibold",
                  locale === code ? "bg-ink text-paper" : "text-ink"
                )}
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-ink"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? labels.themeToLight : labels.themeToDark}
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link to="/contacto" className="hidden min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-accentInk xl:inline-flex">
            {labels.cta}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">{labels.openMenu}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-paper xl:hidden" id="menu-movil" role="dialog" aria-modal="true" aria-label={labels.openMenu}>
          <div className="flex items-center justify-between px-4 py-3">
            <p className="font-display text-xl">iamjuandiego</p>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line"
              onClick={() => {
                setOpen(false);
                menuButtonRef.current?.focus();
              }}
            >
              <span className="sr-only">{labels.closeMenu}</span>
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4" aria-label={labels.home}>
            {links.map((link) => (
              <Link key={link.key} to={link.to} className="min-h-12 rounded-2xl px-3 py-3 text-lg font-medium text-ink">
                {labels[link.key]}
              </Link>
            ))}
            <Link to="/contacto" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accentInk">
              {labels.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function SunIcon(): JSX.Element {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
    </svg>
  );
}

function MoonIcon(): JSX.Element {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" />
    </svg>
  );
}
