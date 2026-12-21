import { Link } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { PhotoFrame } from "./PhotoFrame";
import { SectionHeading } from "./ui";

export function HomeSections(): JSX.Element {
  const { t } = useLocale();

  return (
    <>
      <section className="section-anchor mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14" aria-labelledby="home-paths">
        <h2 id="home-paths" className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold tracking-tight">
          {t.home.pathsTitle}
        </h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {t.home.paths.map((path) => (
            <article key={path.to} className="rounded-2xl border border-line bg-elevated p-5">
              <h3 className="font-semibold">{path.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{path.text}</p>
              <Link to={path.to} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accentText underline decoration-line underline-offset-4">
                {path.link}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          {t.home.cvLine}{" "}
          <Link to="/cv" className="font-semibold text-accentText underline underline-offset-4">{t.home.cvLink}</Link>
        </p>
      </section>

      <section className="section-anchor mx-auto grid max-w-page items-center gap-6 px-4 py-10 sm:grid-cols-[.8fr_1.2fr] sm:px-6 sm:py-14">
        <PhotoFrame id="vanThreeQuarter" showCaption={false} />
        <div className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{t.home.caravanTitle}</p>
          <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-semibold tracking-tight">{t.caravan.model.split(" · ")[0]}</h2>
          <p className="mt-3 text-sm text-muted">{t.home.caravanState}</p>
          <Link to="/caravana" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accentText underline decoration-line underline-offset-4">
            {t.home.caravanLink}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
        <SectionHeading eyebrow={t.home.selectedTitle} title={t.portfolio.brandTitle} />
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-line p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-muted">{t.home.selectedCase}</p>
          <Link to="/portfolio" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-accentText underline decoration-line underline-offset-4">
            {t.home.selectedLink}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-4 rounded-3xl bg-ink px-5 py-7 text-paper sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-tight text-balance">{t.home.closing}</h2>
            <a className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4" href="mailto:hola@iamjuandiego.com">
              hola@iamjuandiego.com
            </a>
          </div>
          <Link to="/contacto" className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accentInk">
            {t.hero.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
