import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { Header } from "../components/Header";
import { useLocale } from "../context/LocaleContext";
import Seo from "../components/Seo";

export default function NotFoundPage(): JSX.Element {
  const { t } = useLocale();
  return (
    <main className="min-h-screen bg-paper px-4 pt-28 text-ink sm:px-6">
      <Seo title={t.meta.notFoundTitle} description={t.meta.notFoundDescription} path="/404" />
      <Header />
      <div className="mx-auto max-w-3xl py-16 sm:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-accentText">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{t.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-muted">{t.notFound.text}</p>
        <Link to="/" className="mt-8 inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm hover:border-accent">
          {t.notFound.cta}
        </Link>
      </div>
      <Footer withHomeLink />
    </main>
  );
}
