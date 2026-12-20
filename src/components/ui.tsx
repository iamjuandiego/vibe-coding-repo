import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { isMarker } from "../lib/edit";

export function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Marker({ value }: { value: string }): JSX.Element {
  if (!isMarker(value)) return <>{value}</>;
  return (
    <span className="rounded-md bg-accent/15 px-1.5 py-0.5 font-mono text-[0.92em] text-accentText">{value}</span>
  );
}

const buttonClass = {
  primary:
    "inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-center text-sm font-semibold text-accentInk transition hover:brightness-110",
  secondary:
    "inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-elevated px-5 text-center text-sm font-semibold text-ink transition hover:border-accent",
  text: "inline-flex min-h-11 items-center text-sm font-semibold text-accentText underline decoration-accent/40 underline-offset-4"
} as const;

export function ButtonLink({
  to,
  children,
  variant = "primary"
}: {
  to: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonClass;
}): JSX.Element {
  const className = buttonClass[variant];
  if (to.startsWith("http")) {
    return (
      <a className={className} href={to} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  );
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }): JSX.Element {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }): JSX.Element {
  return <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">{children}</p>;
}

export function PageIntro({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}): JSX.Element {
  return (
    <header className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.4rem)] font-semibold leading-[1.05] tracking-tight text-balance">
        {title}
      </h1>
      {text ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{text}</p> : null}
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}): JSX.Element {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.08] tracking-tight text-balance">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">{text}</p> : null}
    </div>
  );
}
