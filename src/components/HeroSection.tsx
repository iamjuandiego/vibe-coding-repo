import { useLocale } from "../context/LocaleContext";
import { ButtonLink } from "./ui";
import { PhotoFrame } from "./PhotoFrame";

export default function HeroSection(): JSX.Element {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36" id="top">
      <div className="mx-auto grid max-w-page items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
        <div className="relative z-10 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accentText">{t.hero.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,7vw,5.8rem)] font-semibold leading-[0.98] tracking-tight text-balance">
            Juan Diego
            <span className="mt-3 block text-[0.48em] tracking-normal text-muted">· Tech &amp; Caravana</span>
          </h1>
          <p className="mt-6 max-w-3xl font-display text-[clamp(1.55rem,4vw,3.15rem)] font-semibold leading-[1.08] text-balance">
            {t.hero.title}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/servicios">{t.hero.ctaWeb}</ButtonLink>
            <ButtonLink to="/contacto?tipo=colaboracion" variant="secondary">{t.hero.ctaCollab}</ButtonLink>
            <ButtonLink to="/portfolio" variant="text">{t.hero.ctaPortfolio}</ButtonLink>
          </div>
          <p className="mt-7 max-w-2xl border-l-2 border-accent pl-4 text-sm font-medium text-muted">
            {t.hero.proof}
          </p>
        </div>
        <div className="relative grid grid-cols-[.82fr_1fr] items-end gap-3 lg:gap-4">
          <PhotoFrame id="portrait" priority showCaption={false} className="translate-y-6" />
          <PhotoFrame id="vanThreeQuarter" priority showCaption={false} />
        </div>
      </div>
    </section>
  );
}
