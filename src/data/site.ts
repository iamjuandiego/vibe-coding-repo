/**
 * Datos editables de la web.
 * Sustituye cada valor que empiece por [EDITAR antes de publicar.
 * No inventes métricas: si un dato no está aquí, no aparece como real.
 */
export const site = {
  domain: "https://iamjuandiego.com",
  name: "Juan Diego",
  brand: "iamjuandiego",
  instagram: "https://instagram.com/iamjuandiego",
  instagramHandle: "@iamjuandiego",
  linkedin: "https://linkedin.com/in/iamjuandiego",
  bookUrl: "https://leanpub.com/comoserprogramador",
  bookTitle: "Como ser Programador",
  email: "[EDITAR: email]",
  priceFrom: "[EDITAR: desde ___ €]",
  leadTime: "[EDITAR: plazo habitual]",
  /** URL https que reciba POST JSON. Mientras sea un marcador, el formulario no finge un envío. */
  formEndpoint: "[EDITAR: destino del formulario]",
  /** "none" hasta que pegues un ID real. Luego "ga4" o "plausible". */
  analyticsProvider: "none" as "none" | "ga4" | "plausible",
  analyticsId: "[EDITAR: GA4/Plausible ID]",
  legalName: "[EDITAR: nombre y apellidos]",
  taxId: "[EDITAR: NIF/NIE]",
  address: "[EDITAR: domicilio]",
  host: "[EDITAR: proveedor de hosting]",
  retention: "[EDITAR: plazo de conservación]",
  legalReview: "[EDITAR: revisar textos legales con asesoría antes de publicar]"
};
