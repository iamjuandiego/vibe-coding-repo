import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro, SectionHeading, ButtonLink } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { experience, stackGroups } from "../data/experience";
import { tx } from "../i18n";
import { projects } from "../data/portfolio";
import { site } from "../data/site";
import ContactTerminal from "../components/ContactTerminal";

export default function CvPage(): JSX.Element {
  const { locale, t } = useLocale();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.cvTitle} description={t.meta.cvDescription} path="/cv" />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.cv.eyebrow} title={t.cv.title} text={t.cv.intro} />

        <section className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <SectionHeading eyebrow={locale === "es" ? "Recorrido" : "Career"} title={t.cv.experienceTitle} />
            <div className="mt-6 space-y-5">
              {experience.map((role) => (
                <article key={`${role.company}-${role.period.es}`} className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accentText">{tx(locale, role.period)}</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">{role.company}</h2>
                  <p className="mt-1 text-sm text-muted">{role.title}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{tx(locale, role.summary)}</p>
                  {role.points?.length ? (
                    <ul className="mt-4 space-y-2 text-sm text-muted">
                      {role.points.map((point) => <li key={tx(locale, point)} className="border-t border-line pt-2">{tx(locale, point)}</li>)}
                    </ul>
                  ) : null}
                  {role.chapters?.map((chapter) => (
                    <div key={tx(locale, chapter.title)} className="mt-5 border-t border-line pt-4">
                      <h3 className="text-sm font-semibold">{tx(locale, chapter.title)}</h3>
                      <ul className="mt-3 space-y-2 text-sm text-muted">
                        {chapter.points.map((point) => <li key={tx(locale, point)} className="border-t border-line pt-2">{tx(locale, point)}</li>)}
                      </ul>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold">{t.cv.stackTitle}</h2>
              <div className="mt-5 space-y-4">
                {stackGroups.map((group) => (
                  <div key={tx(locale, group.title)}>
                    <h3 className="text-sm font-semibold">{tx(locale, group.title)}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((item) => <span key={item} className="rounded-full border border-line px-3 py-2 text-xs">{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold">{t.about.valuesTitle}</h2>
              <div className="mt-4 space-y-4">
                {t.about.values.map((value) => (
                  <div key={value.title}>
                    <h3 className="text-sm font-semibold">{value.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{value.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold">{t.cv.projectsTitle}</h2>
              <ul className="mt-4 space-y-2">
                {projects.filter((project) => project.kind === "technical").map((project) => (
                  <li key={project.slug}>
                    <ButtonLink to={`/projects/${project.slug}`} variant="text">{tx(locale, project.name)}</ButtonLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <p className="text-sm text-muted">{t.cv.prudent}</p>
              <a className="mt-4 inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold">{t.cv.terminalTitle}</h2>
              <p className="mt-2 text-sm text-muted">{t.cv.terminalNote}</p>
              <div className="mt-4"><ContactTerminal /></div>
            </div>
          </aside>
        </section>
      </div>
      <Footer />
    </main>
  );
}
