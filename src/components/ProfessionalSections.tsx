import { useLocale } from "../context/LocaleContext";
import { tx } from "../i18n";
import { projects } from "../data/portfolio";
import { caravanSteps } from "../data/caravan";
import { ButtonLink, Reveal, SectionHeading } from "./ui";
import { PhotoFrame } from "./PhotoFrame";

export function ProfessionalSections(): JSX.Element {
  const { locale, t } = useLocale();

  return (
    <>
      <section id="servicios" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={t.paths.eyebrow} title={t.paths.title} text={t.paths.intro} />
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {t.paths.items.map((item, index) => (
            <Reveal key={item.title} className="flex">
              <article className="flex w-full flex-col rounded-3xl border border-line bg-elevated p-5 shadow-lift sm:p-6">
                <span className="font-mono text-xs text-accentText">0{index + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">{item.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {item.points.map((point) => (
                    <li key={point} className="border-t border-line pt-2">{point}</li>
                  ))}
                </ul>
                <ButtonLink to={item.href} variant={index === 0 ? "primary" : "secondary"}>
                  {item.cta}
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="webs" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <div className="rounded-[2rem] border border-line bg-elevated p-5 sm:p-8 lg:p-10">
          <SectionHeading eyebrow={t.service.eyebrow} title={t.service.title} text={t.service.text} />
          <p className="mt-5 max-w-3xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted sm:text-base">
            {t.service.quote}
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.service.steps.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-line bg-paper p-5">
                <span className="font-mono text-xs text-accentText">PASO 0{index + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.72fr]">
            <div>
              <h3 className="font-display text-xl font-semibold">{t.service.typesTitle}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.service.types.map((type) => (
                  <span key={type} className="rounded-full border border-line px-3 py-2 text-sm text-muted">{type}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-line p-5">
              <h3 className="font-display text-xl font-semibold">{t.service.includesTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {t.service.includes.map((item) => <li key={item} className="border-t border-line pt-2">{item}</li>)}
              </ul>
              <ButtonLink to="/contacto?tipo=web">{t.contact.options[0].title}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={t.portfolio.eyebrow} title={t.portfolio.title} text={t.portfolio.text} />
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {projects.slice(0, 5).map((project) => (
            <article key={project.slug} className="rounded-3xl border border-line bg-elevated p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{tx(locale, project.category)}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{project.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{tx(locale, project.summary)}</p>
              <ButtonLink to={`/portfolio/${project.slug}`} variant="secondary">{t.portfolio.viewCase}</ButtonLink>
            </article>
          ))}
          <article className="flex min-h-56 flex-col justify-between rounded-3xl border border-dashed border-line p-6">
            <div>
              <h3 className="font-display text-2xl font-semibold">{t.portfolio.nextTitle}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{t.portfolio.nextText}</p>
            </div>
            <ButtonLink to="/contacto?tipo=web" variant="text">{t.portfolio.nextCta}</ButtonLink>
          </article>
        </div>
      </section>

      <section id="caravana" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[.86fr_1.14fr]">
          <PhotoFrame id="vanThreeQuarter" priority showCaption />
          <div className="self-center">
            <SectionHeading eyebrow={t.caravan.eyebrow} title={t.caravan.title} text={t.caravan.model} />
            <p className="mt-5 text-base leading-relaxed text-muted">{t.caravan.text}</p>
            <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink">{t.caravan.goal}</p>
            <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {caravanSteps.map((step) => (
                <div key={step.id} className="rounded-2xl border border-line bg-elevated px-3 py-4 text-center">
                  <p className="text-xs font-semibold">{t.caravan.steps[step.id]}</p>
                  <p className="mt-2 text-[11px] text-muted">{t.caravan.states[step.state]}</p>
                </div>
              ))}
            </div>
            <ButtonLink to="https://instagram.com/iamjuandiego" variant="secondary">
              {t.caravan.cta}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="contenido" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={t.content.eyebrow} title={t.content.title} text={t.content.text} />
        <div className="mt-9 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-3xl border border-line bg-elevated p-5">
              <h3 className="font-display text-xl font-semibold">{t.content.themesTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {t.content.themes.map((item) => <li key={item} className="border-t border-line pt-2">{item}</li>)}
              </ul>
            </article>
            <article className="rounded-3xl border border-line bg-elevated p-5">
              <h3 className="font-display text-xl font-semibold">{t.content.proofTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {t.content.proofs.map((item) => <li key={item} className="border-t border-line pt-2">{item}</li>)}
              </ul>
            </article>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.content.formats.map((format) => (
              <article key={format.title} className="rounded-2xl border border-line p-4">
                <h3 className="font-display text-lg font-semibold">{format.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{format.text}</p>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted">{t.content.disclaimer}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to="/contacto?tipo=colaboracion">{t.content.cta}</ButtonLink>
          <ButtonLink to="mailto:hola@iamjuandiego.com" variant="secondary">hola@iamjuandiego.com</ButtonLink>
        </div>
      </section>
    </>
  );
}
