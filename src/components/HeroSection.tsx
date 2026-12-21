import { useLocale } from "../context/LocaleContext";
import { ButtonLink } from "./ui";
import { PhotoFrame } from "./PhotoFrame";
import { Link } from "react-router-dom";

export default function HeroSection(): JSX.Element {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36" id="top">
      <div className="mx-auto grid max-w-page items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
        <div className="relative z-10 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accentText">{t.hero.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,7vw,5.8rem)] font-semibold leading-[0.98] tracking-tight text-balance">
            {t.hero.title}
          </h1>
          <p className="mt-5 font-display text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold tracking-tight">{t.hero.identity}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/contacto">{t.hero.cta}</ButtonLink>
            <Link to="#sobre-mi" className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted underline decoration-line underline-offset-4">
              {t.hero.aboutLink}
            </Link>
          </div>
          <p className="mt-7 max-w-2xl border-l-2 border-accent pl-4 text-sm font-medium text-muted">
            {t.hero.proof}
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <PhotoFrame id="portrait" priority showCaption={false} />
        </div>
      </div>
    </section>
  );
}
