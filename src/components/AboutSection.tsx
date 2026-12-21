import { motion } from "framer-motion";
import { useLocale } from "../context/LocaleContext";
import { SectionHeading } from "./ui";

export default function AboutSection(): JSX.Element {
  const { t } = useLocale();

  return (
    <motion.section
      id="about"
      className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="rounded-[2rem] border border-line bg-elevated p-5 sm:p-8 md:p-10">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
        <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {t.about.values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-line p-4">
                <h3 className="font-display text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
