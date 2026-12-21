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
  bookTitle: "Cómo ser Programador",
  email: "hola@iamjuandiego.com",
  priceFrom: "",
  leadTime: "",
  /** URL https que reciba POST JSON. Vacío = el formulario abre el cliente de correo. */
  formEndpoint: "",
  /** "none" hasta que pegues un ID real. Luego "ga4" o "plausible". */
  analyticsProvider: "none" as "none" | "ga4" | "plausible",
  analyticsId: "",
  legalName: "",
  taxId: "",
  address: "",
  host: "",
  retention: "",
  legalReview: ""
};
