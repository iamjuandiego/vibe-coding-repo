import { useEffect, useState } from "react";
import { useLocale } from "../context/LocaleContext";

interface TerminalCommandResult {
  command: string;
  output: string;
}

export function useTerminalCommands(): {
  history: TerminalCommandResult[];
  run: (value: string) => void;
  reset: () => void;
} {
  const { t } = useLocale();
  const commandMap: Record<string, string> = {
    help: t.terminal.help,
    contact: t.terminal.contact,
    email: t.terminal.email,
    linkedin: t.terminal.linkedin,
    instagram: t.terminal.instagram,
    book: t.terminal.book
  };
  const [history, setHistory] = useState<TerminalCommandResult[]>([
    { command: "help", output: commandMap.help }
  ]);

  useEffect(() => {
    setHistory([{ command: "help", output: commandMap.help }]);
  }, [commandMap.help]);

  const run = (value: string): void => {
    const input = value.trim().toLowerCase();
    if (!input) return;
    if (input === "clear") {
      setHistory([]);
      return;
    }
    const output = commandMap[input] ?? t.terminal.unknown;
    setHistory((prev) => [...prev, { command: input, output }]);
  };

  const reset = (): void => setHistory([{ command: "help", output: commandMap.help }]);

  return { history, run, reset };
}
