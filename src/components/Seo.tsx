import { useEffect } from "react";
import { site } from "../data/site";
import { useLocale } from "../context/LocaleContext";

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function Seo({
  title,
  description,
  path,
  jsonLd
}: {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown;
}): null {
  const { locale, t } = useLocale();

  useEffect(() => {
    const url = `${site.domain}${path}`;
    const image = `${site.domain}/og.svg`;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:alt", t.meta.ogAlt);
    upsertMeta("property", "og:locale", locale === "es" ? "es_ES" : "en_US");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);
    upsertLink("canonical", url);
    upsertLink("alternate", `${url}?lang=es`, "es");
    upsertLink("alternate", `${url}?lang=en`, "en");
    upsertLink("alternate", url, "x-default");

    const scriptId = "ld-json";
    const existing = document.getElementById(scriptId);
    if (!jsonLd) {
      existing?.remove();
      return;
    }
    const script = existing ?? document.createElement("script");
    script.id = scriptId;
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(jsonLd);
    if (!existing) document.head.appendChild(script);
  }, [title, description, path, locale, jsonLd, t.meta.ogAlt]);

  return null;
}

export default Seo;
