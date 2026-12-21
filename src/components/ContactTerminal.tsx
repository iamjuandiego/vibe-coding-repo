import { FormEvent, useState } from "react";
import { socialLinks } from "../data/social";
import { useTerminalCommands } from "../hooks/useTerminalCommands";
import { useLocale } from "../context/LocaleContext";

export default function ContactTerminal(): JSX.Element {
  const { t } = useLocale();
  const { history, run, reset } = useTerminalCommands();
  const [value, setValue] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <div className="rounded-2xl border border-line bg-paper p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
        <p className="min-w-0 truncate font-mono text-xs uppercase tracking-wide text-accentText">{t.terminal.title}</p>
        <button
          onClick={reset}
          className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line px-3 text-xs text-muted transition hover:border-accent hover:text-ink"
        >
          {t.terminal.reset}
        </button>
      </div>
      <div className="max-h-56 overflow-auto break-words rounded-lg bg-ink p-3 font-mono text-sm text-paper">
        {history.map((item, idx) => (
          <div key={`${item.command}-${idx}`} className="mb-3">
            <p className="text-accent">$ {item.command}</p>
            <p className="text-paper/80">{item.output}</p>
          </div>
        ))}
      </div>
      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={onSubmit}>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t.terminal.input}
          className="min-h-11 w-full min-w-0 rounded-xl border border-line bg-elevated px-4 py-3 font-mono text-sm text-ink outline-none transition focus:border-accent"
        />
        <button className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-accent px-4 text-sm font-medium text-accentInk sm:self-auto">
          {t.terminal.run}
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-4 text-sm sm:gap-5">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-muted hover:text-accentText"
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}
