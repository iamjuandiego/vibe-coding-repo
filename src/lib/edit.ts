export function isMarker(value: string): boolean {
  return value.includes("[EDITAR");
}

export function analyticsReady(provider: string, id: string): boolean {
  if (provider === "none" || isMarker(id) || id.trim() === "") return false;
  if (provider === "ga4") return /^G-[A-Z0-9]+$/.test(id);
  if (provider === "plausible") return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(id);
  return false;
}
