import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro, ButtonLink } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { tx } from "../i18n";
import { projects } from "../data/portfolio";

export default function PortfolioPage(): JSX.Element {
  const { locale, t } = useLocale();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.portfolioTitle} description={t.meta.portfolioDescription} path="/portfolio" />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.portfolio.eyebrow} title={t.portfolio.title} text={t.portfolio.text} />

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.brandTitle}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {projects.filter((project) => project.kind === "brand").map((project) => (
              <article key={project.slug} className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{tx(locale, project.category)}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{tx(locale, project.name)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{tx(locale, project.summary)}</p>
                <ButtonLink to={`/portfolio/${project.slug}`} variant="secondary">{t.portfolio.viewCase}</ButtonLink>
              </article>
            ))}
            <article className="rounded-3xl border border-dashed border-line p-5 sm:p-7">
              <h3 className="font-display text-2xl font-semibold">{t.portfolio.nextTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.portfolio.nextText}</p>
              <ButtonLink to="/contacto?tipo=web" variant="text">{t.portfolio.nextCta}</ButtonLink>
            </article>
          </div>
        </section>

        <section id="sistemas" className="mt-16">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.technicalTitle}</h2>
          <p className="mt-3 max-w-2xl text-muted">{t.portfolio.technicalIntro}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {projects.filter((project) => project.kind === "technical").map((project) => (
              <article key={project.slug} className="rounded-3xl border border-line p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{tx(locale, project.category)}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{tx(locale, project.name)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{tx(locale, project.summary)}</p>
                <ButtonLink to={`/projects/${project.slug}`} variant="text">{t.portfolio.viewCase}</ButtonLink>
              </article>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
