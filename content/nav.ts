/**
 * Etiquetas del menú. Archivo aparte para que el header (cliente)
 * no arrastre el resto del copy del hub.
 */

export const hubNav = {
  label: "Principal",
  cta: "Pedir un diagnóstico",
  ctaHref: "/diagnosticos",
  links: [
    { href: "/#pilar-contenido", label: "Contenido" },
    { href: "/crm", label: "Leads y CRM" },
    { href: "/auditorias", label: "Auditorías" },
    { href: "/#pilar-seo-geo", label: "SEO y GEO" },
    { href: "/#pilar-anuncios", label: "Anuncios" },
    { href: "/#pilar-apps", label: "Apps" },
    { href: "/casos", label: "Casos" },
    { href: "/contacto", label: "Contacto" },
  ],
} as const;
