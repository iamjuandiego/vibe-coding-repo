import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PhotoFrame } from "../components/PhotoFrame";
import { PageIntro, ButtonLink } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { caravanSteps } from "../data/caravan";

export default function CaravanPage(): JSX.Element {
  const { t } = useLocale();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.caravanTitle} description={t.meta.caravanDescription} path="/caravana" />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.caravan.eyebrow} title={t.caravan.title} text={t.caravan.model} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <PhotoFrame id="vanThreeQuarter" priority showCaption={false} />
          <div className="self-center">
            <p className="text-base leading-relaxed text-muted">{t.caravan.text}</p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink">{t.caravan.goal}</p>
            <p className="mt-5 text-sm font-semibold text-forest">{t.caravan.statusNote}</p>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{t.caravan.progressTitle}</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {caravanSteps.map((step) => (
              <article key={step.id} className="rounded-2xl border border-line bg-elevated p-4 text-center">
                <h3 className="text-sm font-semibold">{t.caravan.steps[step.id]}</h3>
                <p className="mt-2 text-xs text-muted">{t.caravan.states[step.state]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{t.caravan.galleryTitle}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <PhotoFrame id="vanSide" showCaption={false} />
            <PhotoFrame id="vanInterior" showCaption={false} />
            <PhotoFrame id="vanBed" showCaption={false} />
            <PhotoFrame id="vanCabin" showCaption={false} />
          </div>
        </section>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{t.caravan.specNote}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="https://instagram.com/iamjuandiego" variant="secondary">{t.caravan.cta}</ButtonLink>
          <ButtonLink to="/colaboremos" variant="text">{t.nav.collaborate}</ButtonLink>
        </div>
      </div>
      <Footer />
    </main>
  );
}
