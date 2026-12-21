import { Link } from "react-router-dom";
import { site } from "../data/site";
import { useLocale } from "../context/LocaleContext";
import { isMarker } from "../lib/edit";
import { Marker } from "./ui";

interface FooterProps {
  withHomeLink?: boolean;
}

export function Footer({ withHomeLink = false }: FooterProps): JSX.Element {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-page gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">iamjuandiego</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{t.footer.bio}</p>
          <p className="mt-4 text-sm text-forest">{t.footer.note}</p>
        </div>
        <div className="grid gap-6 text-sm sm:grid-cols-2">
          <nav className="flex flex-col gap-1" aria-label={t.footer.navigation}>
            {([
              ["/", t.nav.home],
              ["/caravana", t.nav.caravan],
              ["/colaboremos", t.nav.collaborate],
              ["/servicios", t.nav.services],
              ["/portfolio", t.nav.portfolio],
              ["/cv", t.nav.cv],
              ["/contacto", t.nav.contact]
            ] as const).map(([to, label]) => (
              <Link key={to} className="inline-flex min-h-11 items-center font-medium text-ink hover:text-accentText" to={to}>{label}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-1">
            {isMarker(site.email) ? <Marker value={site.email} /> : (
              <a className="inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
            )}
            <a className="inline-flex min-h-11 items-center font-medium underline decoration-line underline-offset-4" href={site.instagram} target="_blank" rel="noreferrer">
              Instagram · {site.instagramHandle}
            </a>
            <a className="inline-flex min-h-11 items-center font-medium underline decoration-line underline-offset-4" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="inline-flex min-h-11 items-center font-medium underline decoration-line underline-offset-4" href={site.bookUrl} target="_blank" rel="noreferrer">
              {t.footer.book}: {site.bookTitle}
            </a>
            <div className="mt-2 flex flex-wrap gap-4 border-t border-line pt-3">
              {withHomeLink ? <Link to="/" className="min-h-11 inline-flex items-center">{t.notFound.cta}</Link> : null}
              <Link className="min-h-11 inline-flex items-center underline decoration-line underline-offset-4" to="/privacidad">{t.footer.privacy}</Link>
              <Link className="min-h-11 inline-flex items-center underline decoration-line underline-offset-4" to="/aviso-legal">{t.footer.legal}</Link>
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-line px-4 py-4 text-center text-xs text-muted sm:px-6">
        © {year} iamjuandiego. {t.footer.rights}
      </p>
    </footer>
  );
}

export default Footer;
