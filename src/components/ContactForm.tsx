import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";
import { useLocale } from "../context/LocaleContext";
import { isMarker } from "../lib/edit";

type ProjectType = "" | "web" | "collab" | "technical";
type Status = "idle" | "sending" | "success" | "error" | "unconfigured" | "mailto" | "tooFast";

const startedAt = Date.now();

export function ContactForm({ initialType = "" }: { initialType?: ProjectType }): JSX.Element {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<ProjectType>(initialType);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  useEffect(() => {
    if (status !== "idle" || errors.length > 0) alertRef.current?.focus();
  }, [status, errors]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: string[] = [];
    if (name.trim().length < 2) nextErrors.push(t.form.invalidName);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.push(t.form.invalidEmail);
    if (!type) nextErrors.push(t.form.invalidType);
    if (message.trim().length < 12) nextErrors.push(t.form.invalidMessage);
    if (!consent) nextErrors.push(t.form.invalidConsent);
    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      setStatus("idle");
      return;
    }
    if (honeypot) {
      setStatus("success");
      return;
    }
    if (Date.now() - startedAt < 1000) {
      setStatus("tooFast");
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      projectType: type,
      message: message.trim(),
      locale,
      source: "iamjuandiego.com"
    };

    if (!isMarker(site.formEndpoint) && /^https?:\/\//.test(site.formEndpoint)) {
      setStatus("sending");
      try {
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) throw new Error("request failed");
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setConsent(false);
        setType("");
      } catch {
        setStatus("error");
      }
      return;
    }

    if (!isMarker(site.email) && site.email.includes("@")) {
      const subject = encodeURIComponent(`${payload.projectType} · iamjuandiego`);
      const body = encodeURIComponent(`${payload.name}\n${payload.email}\n${payload.projectType}\n\n${payload.message}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("unconfigured");
  };

  const notice =
    status === "success"
      ? t.form.success
      : status === "error"
        ? t.form.error
        : status === "unconfigured"
          ? t.form.unconfigured
          : status === "mailto"
            ? t.form.mailtoOpened
            : status === "tooFast"
              ? t.form.tooFast
              : "";

  return (
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>
      {errors.length > 0 || notice ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role={status === "error" || errors.length > 0 ? "alert" : "status"}
          className="rounded-2xl border border-line bg-paper px-4 py-3 text-sm leading-relaxed"
        >
          {errors.length > 0 ? (
            <ul className="list-disc pl-5">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          ) : (
            <p>{notice}</p>
          )}
        </div>
      ) : null}
      <Field label={t.form.name} id="nombre">
        <input id="nombre" name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
      </Field>
      <Field label={t.form.email} id="email">
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} />
      </Field>
      <Field label={t.form.type} id="tipo">
        <select id="tipo" name="type" value={type} onChange={(event) => setType(event.target.value as ProjectType)} className={inputClass}>
          <option value="">{t.form.choose}</option>
          <option value="web">{t.form.types.web}</option>
          <option value="collab">{t.form.types.collab}</option>
          <option value="technical">{t.form.types.technical}</option>
        </select>
      </Field>
      <Field label={t.form.message} id="mensaje">
        <textarea id="mensaje" name="message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className={inputClass} />
      </Field>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" className="mt-1 h-4 w-4 accent-[rgb(var(--accent))]" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        <span>
          {t.form.consent}{" "}
          <Link to="/privacidad" className="font-semibold text-accentText underline underline-offset-2">
            {t.form.privacyLink}
          </Link>
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accentInk disabled:opacity-60"
      >
        {status === "sending" ? t.form.sending : t.form.submit}
      </button>
    </form>
  );
}

const inputClass =
  "min-h-12 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-muted";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }): JSX.Element {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
