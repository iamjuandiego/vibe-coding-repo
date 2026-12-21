import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { useTheme } from "../context/ThemeContext";
import { cx } from "./ui";

const links = [
  { key: "home", to: "/", end: true },
  { key: "caravan", to: "/caravana", end: false },
  { key: "collaborate", to: "/colaboremos", end: false },
  { key: "services", to: "/servicios", end: false },
  { key: "portfolio", to: "/portfolio", end: false },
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
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-page items-center gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
            iamjuandiego
          </Link>
          <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label={labels.home}>
            {links.map((link) => (
              <NavLink key={link.key} to={link.to} end={link.end} className={linkClass}>
                {labels[link.key]}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 xl:ml-3">
            <LanguageControl locale={locale} setLocale={setLocale} label={labels.language} />
            <ThemeControl
              theme={theme}
              toggleTheme={toggleTheme}
              toLight={labels.themeToLight}
              toDark={labels.themeToDark}
            />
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
      </header>
      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] overflow-y-auto bg-paper text-ink shadow-2xl backdrop-blur-xl xl:hidden"
              id="menu-movil"
              role="dialog"
              aria-modal="true"
              aria-label={labels.openMenu}
            >
              <div className="mx-auto flex max-w-page items-center justify-between px-4 py-3 sm:px-6">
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
              <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 pb-4 sm:px-6">
                <LanguageControl locale={locale} setLocale={setLocale} label={labels.language} />
                <ThemeControl
                  theme={theme}
                  toggleTheme={toggleTheme}
                  toLight={labels.themeToLight}
                  toDark={labels.themeToDark}
                />
              </div>
              <nav className="mx-auto flex max-w-page flex-col gap-1 px-4 sm:px-6" aria-label={labels.home}>
                {links.map((link) => (
                  <Link key={link.key} to={link.to} className="inline-flex min-h-12 items-center rounded-2xl px-3 py-3 text-lg font-medium text-ink hover:bg-elevated">
                    {labels[link.key]}
                  </Link>
                ))}
                <Link to="/contacto" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accentInk">
                  {labels.cta}
                </Link>
              </nav>
            </div>,
            document.body
          )
        : null}
    </>
  );
}

function LanguageControl({
  locale,
  setLocale,
  label
}: {
  locale: "es" | "en";
  setLocale: (locale: "es" | "en") => void;
  label: string;
}): JSX.Element {
  return (
    <div className="flex rounded-full border border-line p-0.5" role="group" aria-label={label}>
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
  );
}

function ThemeControl({
  theme,
  toggleTheme,
  toLight,
  toDark
}: {
  theme: "light" | "dark";
  toggleTheme: () => void;
  toLight: string;
  toDark: string;
}): JSX.Element {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-ink"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? toLight : toDark}
      aria-pressed={theme === "dark"}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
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
