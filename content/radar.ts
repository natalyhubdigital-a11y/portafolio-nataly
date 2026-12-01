/**
 * BORRADOR DE TEXTOS — Radar de Visibilidad.
 *
 * Oferta de entrada de IA LAB Latam. El equipo de redacción revisa el tono
 * antes de producción. El párrafo de consentimiento (Ley 1581 de 2012) también
 * queda pendiente de revisión legal.
 *
 * No hay cifras, testimonios ni nombres de clientes en este archivo.
 */

import { site } from "./site.ts";

export const radar = {
  meta: {
    title: "Radar de Visibilidad",
    description:
      "Pide el Radar de Visibilidad de IA LAB Latam. Cuéntanos tu marca, tus canales y cómo atiendes los leads. Te respondemos con una lectura y un siguiente paso.",
    ogTitle: "Radar de Visibilidad, la entrada a IA LAB Latam",
    ogDescription:
      "Cuéntanos cómo aparece tu marca y cómo responde el equipo. Te devolvemos una lectura y un siguiente paso, sin un paquete genérico.",
  },
  home: {
    eyebrow: "Oferta de entrada · IA LAB Latam",
    title: "Empieza por el Radar de Visibilidad",
    intro:
      "Antes de armar un CRM o un agente, miramos cómo aparece la marca y cómo atienden los leads hoy. El radar es ese primer paso: un formulario por partes y una respuesta con lo que conviene hacer después.",
    points: [
      "Nombre de la marca, sitio, redes y ciudades donde operan",
      "Servicios, competidores y búsquedas con las que los encuentran",
      "Canales, herramientas y cómo responden un lead",
    ],
    cta: "Pedir el Radar",
    heroCta: "Pedir el Radar",
    navCta: "Pedir el Radar",
    navLabel: "Radar",
    footerLabel: "Radar de Visibilidad",
    contactNote: "Si todavía no tienes claro el proceso, empieza por el Radar de Visibilidad.",
    contactCta: "Pedir el Radar",
  },
  faq: {
    question: "¿Qué es el Radar de Visibilidad?",
    answer:
      "Es la entrada a IA LAB Latam. Nos cuentas la marca, dónde aparece y cómo atienden los leads. Con eso te devolvemos una lectura y un siguiente paso. No reemplaza la mini auditoría: la antecede cuando todavía no está claro por dónde empezar.",
  },
  hero: {
    eyebrow: "IA LAB Latam · Bogotá",
    titleBefore: "Radar de",
    titlePayoff: "visibilidad",
    subtitle:
      "Cuéntanos cómo se llama la marca, dónde aparece y cómo responde el equipo cuando entra un lead. Te devolvemos una lectura de esa foto y un siguiente paso concreto.",
    primaryCta: "Pedir el Radar",
    secondaryCta: "Ver la mini auditoría",
    note: "Son cuatro pasos. Se puede llenar desde el celular, con lo que sepan hoy.",
  },
  includes: {
    eyebrow: "Qué recibes",
    title: "Una lectura, no un paquete cerrado",
    intro:
      "El radar ordena lo que ya nos contaste. No incluye un ranking, una promesa de posiciones ni una cifra de clientes nuevos.",
    items: [
      {
        title: "La marca, como la escriben",
        body: "El nombre, las otras formas de escribirlo, el sitio y las redes. Sirve para ver si la marca se reconoce de una sola manera.",
      },
      {
        title: "Dónde compiten la atención",
        body: "Servicios, ciudades, los competidores que tú nos indicas y las búsquedas con las que un cliente los buscaría.",
      },
      {
        title: "Cómo atienden hoy",
        body: "Tamaño del equipo, canales, herramientas, un rango de leads y el tiempo en que suelen responder.",
      },
      {
        title: "Un siguiente paso",
        body: "Te escribimos al correo o al WhatsApp con lo que vimos y por dónde tendría sentido seguir. Si hace falta la mini auditoría, te lo decimos.",
      },
    ],
  },
  form: {
    sectionEyebrow: "Solicitud",
    sectionTitle: "Pide el Radar",
    sectionIntro:
      "Responde con lo que sepan hoy. Si un dato no lo tienen medido, elige la opción que lo dice: no hace falta inventar una cifra.",
    requiredNote: "Los campos con asterisco son obligatorios.",
    honeypotLabel: "Fax",
    steps: [
      { title: "Marca", description: "Cómo se llama y dónde aparece." },
      { title: "Mercado", description: "Qué ofrecen, en qué ciudades y contra quién." },
      { title: "Operación", description: "Cómo atienden y responden un lead." },
      { title: "Contacto", description: "Para enviarte la lectura." },
    ],
    progressLabel: "Progreso de la solicitud",
    stepLabel: "Paso",
    stepOf: "de",
    next: "Continuar",
    back: "Atrás",
    submit: "Pedir el Radar",
    pending: "Enviando…",
    successTitle: "Recibimos tu solicitud",
    successBody:
      "Gracias. Revisamos lo que contaste de la marca y te escribimos al correo o al WhatsApp que dejaste.",
    fields: {
      brandName: {
        label: "Nombre de la marca",
        placeholder: "El nombre con el que los buscan",
      },
      brandVariants: {
        label: "Otras formas de escribirla",
        optional: "opcional",
        placeholder: "Siglas, nombre anterior o cómo aparece en redes",
        hint: "Si solo usan un nombre, deja este campo en blanco.",
      },
      website: {
        label: "Sitio web",
        placeholder: "marca.com",
      },
      socialNetworks: {
        label: "Redes sociales",
        placeholder: "Instagram: @marca\nTikTok: @marca\nGoogle: ficha de la marca",
        hint: "Usuario o enlace de cada red, uno por línea.",
      },
      services: {
        label: "Servicios",
        placeholder: "Qué venden o qué ofrecen",
      },
      cities: {
        label: "Ciudades donde operan",
        placeholder: "Bogotá, Medellín o remoto en Colombia",
        hint: "Si atienden en remoto, escríbelo junto a las ciudades.",
      },
      competitors: {
        label: "Competidores",
        placeholder: "Marcas con las que los comparan",
        hint: "Si todavía no los tienen identificados, escríbelo con esas palabras.",
      },
      keySearches: {
        label: "Búsquedas clave",
        placeholder: "crm para clínicas en Bogotá\nautomatizar whatsapp de ventas",
        hint: "Frases con las que un cliente los buscaría, una por línea.",
      },
      teamSize: {
        label: "Tamaño del equipo",
        placeholder: "Elige una opción",
        hint: "Personas que hoy atienden la marca o responden leads.",
        options: [
          { value: "solo", label: "Solo yo" },
          { value: "2-5", label: "2 a 5 personas" },
          { value: "6-15", label: "6 a 15 personas" },
          { value: "16-50", label: "16 a 50 personas" },
          { value: "50-plus", label: "Más de 50 personas" },
        ],
      },
      channels: {
        label: "Canales de atención y venta",
        hint: "Dónde les escriben y dónde cierran. Puedes elegir varios.",
        options: [
          { value: "whatsapp", label: "WhatsApp" },
          { value: "instagram", label: "Instagram" },
          { value: "facebook", label: "Facebook" },
          { value: "tiktok", label: "TikTok" },
          { value: "web", label: "Sitio web o formulario" },
          { value: "phone", label: "Llamada" },
          { value: "email", label: "Correo" },
          { value: "marketplace", label: "Marketplace" },
          { value: "store", label: "Punto físico" },
          { value: "referral", label: "Referidos" },
          { value: "other", label: "Otro" },
        ],
      },
      tools: {
        label: "Herramientas",
        hint: "CRM, hojas de cálculo, chat o lo que usen para no perder un lead.",
        options: [
          { value: "hubspot", label: "HubSpot" },
          { value: "escala", label: "Escala" },
          { value: "pipedrive", label: "Pipedrive" },
          { value: "monday", label: "Monday.com" },
          { value: "kommo", label: "Kommo" },
          { value: "zoho", label: "Zoho" },
          { value: "sheets", label: "Hojas de cálculo" },
          { value: "manychat", label: "ManyChat" },
          { value: "make", label: "Make" },
          { value: "n8n", label: "n8n" },
          { value: "none", label: "Sin CRM: lo llevamos en el chat" },
          { value: "other", label: "Otra" },
        ],
      },
      toolsOther: {
        label: "Otras herramientas",
        optional: "opcional",
        placeholder: "Por ejemplo, el CRM o la hoja que no está en la lista",
        hint: "Si marcaste Otra, escribe aquí el nombre.",
      },
      leadVolume: {
        label: "Volumen de leads al mes",
        placeholder: "Elige un rango",
        hint: "Un rango aproximado. Si no lo miden, elige esa opción.",
        options: [
          { value: "unknown", label: "Todavía no lo medimos" },
          { value: "under-20", label: "Menos de 20" },
          { value: "20-50", label: "20 a 50" },
          { value: "51-150", label: "51 a 150" },
          { value: "151-500", label: "151 a 500" },
          { value: "500-plus", label: "Más de 500" },
        ],
      },
      responseTime: {
        label: "Tiempo de respuesta a un lead",
        placeholder: "Elige un rango",
        hint: "Lo habitual, no el mejor día. Si no lo miden, elige esa opción.",
        options: [
          { value: "under-1h", label: "Menos de una hora" },
          { value: "same-day", label: "El mismo día" },
          { value: "1-2-days", label: "Uno o dos días" },
          { value: "over-2-days", label: "Más de dos días" },
          { value: "unknown", label: "No lo tenemos medido" },
        ],
      },
      mainPain: {
        label: "Dolor principal",
        placeholder: "Lo que más les está costando: que no los encuentran, que el lead se enfría, que no saben qué publicar…",
      },
      fullName: { label: "Nombre", placeholder: "Nombre y apellido" },
      email: { label: "Correo electrónico", placeholder: "tu@empresa.com" },
      whatsapp: { label: "WhatsApp", placeholder: "+57 300 000 0000" },
      consent: `Autorizo a Nataly Suárez Martínez (IA LAB Latam) a recolectar y usar estos datos personales, conforme a la Ley 1581 de 2012, únicamente para responder esta solicitud del Radar de Visibilidad y contactarme sobre ese diagnóstico. Puedo pedir acceso, actualización o supresión de mis datos escribiendo a ${site.contact.email}.`,
    },
    errors: {
      summary: "Revisa los campos marcados para poder continuar.",
      brandName: "Escribe el nombre de la marca.",
      brandVariants: "Escríbela completa o deja el campo en blanco.",
      website: "Revisa el sitio. Necesitamos un dominio, por ejemplo marca.com.",
      socialNetworks: "Cuéntanos al menos una red o un usuario.",
      services: "Cuéntanos qué ofrecen.",
      cities: "Cuéntanos en qué ciudades operan.",
      competitors: "Nombra competidores o escribe que todavía no los tienen identificados.",
      keySearches: "Escribe al menos una búsqueda.",
      teamSize: "Elige el tamaño del equipo.",
      channels: "Elige al menos un canal de la lista.",
      tools: "Elige una herramienta de la lista o escribe cuál usan.",
      toolsOther: "Escribe el nombre de la herramienta o deja el campo en blanco.",
      leadVolume: "Elige un rango de leads.",
      responseTime: "Elige un tiempo de respuesta.",
      mainPain: "Cuéntanos el dolor principal en al menos una frase.",
      fullName: "Escribe tu nombre y apellido.",
      email: "Revisa el correo. Necesitamos uno válido para responderte.",
      whatsapp: "Escribe un WhatsApp válido. Si está fuera de Colombia, incluye el indicativo.",
      consent: "Necesitamos tu autorización para tratar los datos y responderte.",
      unavailable: `No pudimos enviar la solicitud en este momento. Escríbenos a ${site.contact.email} o por WhatsApp al ${site.contact.phoneDisplay}.`,
      generic: "Algo falló al guardar la solicitud. Inténtalo de nuevo en unos minutos o escríbenos directamente.",
    },
  },
} as const;
