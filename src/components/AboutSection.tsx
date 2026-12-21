import { motion } from "framer-motion";
import { useLocale } from "../context/LocaleContext";
import { PhotoFrame } from "./PhotoFrame";

export default function AboutSection(): JSX.Element {
  const { t } = useLocale();

  return (
    <motion.section
      id="sobre-mi"
      className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid items-center gap-6 rounded-[2rem] border border-line bg-elevated p-5 sm:grid-cols-[1fr_.55fr] sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{t.about.eyebrow}</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.7rem)] font-semibold tracking-tight">{t.home.aboutTitle}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{t.home.aboutText}</p>
        </div>
        <PhotoFrame id="working" showCaption={false} />
      </div>
    </motion.section>
  );
}
