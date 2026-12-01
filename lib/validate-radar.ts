import { radar } from "../content/radar.ts";

import { HONEYPOT_FIELD } from "./validate-lead.ts";

export { HONEYPOT_FIELD };

export const RADAR_FIELDS = {
  brandName: "brandName",
  brandVariants: "brandVariants",
  website: "website",
  socialNetworks: "socialNetworks",
  services: "services",
  cities: "cities",
  competitors: "competitors",
  keySearches: "keySearches",
  teamSize: "teamSize",
  channels: "channels",
  tools: "tools",
  toolsOther: "toolsOther",
  leadVolume: "leadVolume",
  responseTime: "responseTime",
  mainPain: "mainPain",
  fullName: "fullName",
  email: "email",
  whatsapp: "whatsapp",
  consent: "consent",
} as const;

export type RadarField = keyof typeof RADAR_FIELDS;

export const RADAR_STEP_FIELDS = [
  ["brandName", "brandVariants", "website", "socialNetworks"],
  ["services", "cities", "competitors", "keySearches"],
  ["teamSize", "channels", "tools", "toolsOther", "leadVolume", "responseTime", "mainPain"],
  ["fullName", "email", "whatsapp", "consent"],
] as const satisfies readonly (readonly RadarField[])[];

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
const PHONE_PATTERN = /^[0-9+(). -]{7,24}$/;

const teamSizes = new Set<string>(radar.form.fields.teamSize.options.map((option) => option.value));
const channelValues = new Set<string>(radar.form.fields.channels.options.map((option) => option.value));
const toolValues = new Set<string>(radar.form.fields.tools.options.map((option) => option.value));
const leadVolumes = new Set<string>(radar.form.fields.leadVolume.options.map((option) => option.value));
const responseTimes = new Set<string>(radar.form.fields.responseTime.options.map((option) => option.value));

export type RadarInput = {
  brandName: string;
  brandVariants: string | null;
  website: string;
  socialNetworks: string;
  services: string;
  cities: string;
  competitors: string;
  keySearches: string;
  teamSize: string;
  channels: string[];
  tools: string[];
  toolsOther: string | null;
  leadVolume: string;
  responseTime: string;
  mainPain: string;
  fullName: string;
  email: string;
  whatsapp: string;
  consent: true;
};

export type RawRadar = {
  brandName: string;
  brandVariants: string;
  website: string;
  socialNetworks: string;
  services: string;
  cities: string;
  competitors: string;
  keySearches: string;
  teamSize: string;
  channels: string[];
  tools: string[];
  toolsOther: string;
  leadVolume: string;
  responseTime: string;
  mainPain: string;
  fullName: string;
  email: string;
  whatsapp: string;
  consent: boolean;
};

export type RadarFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<RadarField, string>>;
  values: RawRadar;
  revision: number;
};

export const emptyRadarValues: RawRadar = {
  brandName: "",
  brandVariants: "",
  website: "",
  socialNetworks: "",
  services: "",
  cities: "",
  competitors: "",
  keySearches: "",
  teamSize: "",
  channels: [],
  tools: [],
  toolsOther: "",
  leadVolume: "",
  responseTime: "",
  mainPain: "",
  fullName: "",
  email: "",
  whatsapp: "",
  consent: false,
};

export const initialRadarFormState: RadarFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptyRadarValues,
  revision: 0,
};

export type RadarValidationResult =
  | { ok: true; value: RadarInput }
  | { ok: false; fieldErrors: Partial<Record<RadarField, string>> };

function clean(value: string): string {
  return value.replaceAll("\u0000", "").trim();
}

function length(value: string): number {
  return Array.from(value).length;
}

function singleLine(value: string): boolean {
  return !/[\r\n]/.test(value);
}

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function readList(formData: FormData, key: string): string[] {
  return formData.getAll(key).flatMap((value) => (typeof value === "string" ? [value] : []));
}

export function readRadarForm(formData: FormData): RawRadar {
  return {
    brandName: readString(formData, RADAR_FIELDS.brandName),
    brandVariants: readString(formData, RADAR_FIELDS.brandVariants),
    website: readString(formData, RADAR_FIELDS.website),
    socialNetworks: readString(formData, RADAR_FIELDS.socialNetworks),
    services: readString(formData, RADAR_FIELDS.services),
    cities: readString(formData, RADAR_FIELDS.cities),
    competitors: readString(formData, RADAR_FIELDS.competitors),
    keySearches: readString(formData, RADAR_FIELDS.keySearches),
    teamSize: readString(formData, RADAR_FIELDS.teamSize),
    channels: readList(formData, RADAR_FIELDS.channels),
    tools: readList(formData, RADAR_FIELDS.tools),
    toolsOther: readString(formData, RADAR_FIELDS.toolsOther),
    leadVolume: readString(formData, RADAR_FIELDS.leadVolume),
    responseTime: readString(formData, RADAR_FIELDS.responseTime),
    mainPain: readString(formData, RADAR_FIELDS.mainPain),
    fullName: readString(formData, RADAR_FIELDS.fullName),
    email: readString(formData, RADAR_FIELDS.email),
    whatsapp: readString(formData, RADAR_FIELDS.whatsapp),
    consent: readString(formData, RADAR_FIELDS.consent) === "yes",
  };
}

function normalizeWebsite(value: string): string | null {
  if (value.length === 0 || /[\s]/.test(value) || !singleLine(value)) return null;

  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    return null;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password || url.port) return null;
  if (!/^[a-z0-9.-]+$/i.test(url.hostname) || !url.hostname.includes(".")) return null;
  if (url.hostname.startsWith(".") || url.hostname.endsWith(".") || url.hostname.includes("..")) return null;

  const href = url.href;
  if (href.length < 12 || href.length > 300) return null;
  return href;
}

function uniqueAllowed(
  values: string[],
  allowed: Set<string>,
): { ok: true; value: string[] } | { ok: false } {
  if (values.length > 30) return { ok: false };

  const cleaned: string[] = [];
  for (const value of values) {
    const item = clean(value);
    if (!allowed.has(item)) return { ok: false };
    if (!cleaned.includes(item)) cleaned.push(item);
  }

  return { ok: true, value: cleaned };
}

function textError(value: string, min: number, max: number): boolean {
  const size = length(value);
  return size < min || size > max;
}

export function radarErrorsForStep(
  errors: Partial<Record<RadarField, string>>,
  step: number,
): Partial<Record<RadarField, string>> {
  const fields = RADAR_STEP_FIELDS[step];
  if (!fields) return {};

  const picked: Partial<Record<RadarField, string>> = {};
  for (const field of fields) {
    const message = errors[field];
    if (message) picked[field] = message;
  }
  return picked;
}

export function firstRadarStepWithErrors(errors: Partial<Record<RadarField, string>>): number | null {
  const index = RADAR_STEP_FIELDS.findIndex((fields) => fields.some((field) => errors[field]));
  return index === -1 ? null : index;
}

export function validateRadar(raw: RawRadar): RadarValidationResult {
  const errors = radar.form.errors;
  const fieldErrors: Partial<Record<RadarField, string>> = {};

  const brandName = clean(raw.brandName);
  const brandVariants = clean(raw.brandVariants);
  const website = normalizeWebsite(clean(raw.website));
  const socialNetworks = clean(raw.socialNetworks);
  const services = clean(raw.services);
  const cities = clean(raw.cities);
  const competitors = clean(raw.competitors);
  const keySearches = clean(raw.keySearches);
  const teamSize = clean(raw.teamSize);
  const toolsOther = clean(raw.toolsOther);
  const leadVolume = clean(raw.leadVolume);
  const responseTime = clean(raw.responseTime);
  const mainPain = clean(raw.mainPain);
  const fullName = clean(raw.fullName);
  const email = clean(raw.email).toLowerCase();
  const whatsapp = clean(raw.whatsapp);

  if (textError(brandName, 2, 160) || !singleLine(brandName)) fieldErrors.brandName = errors.brandName;
  if (brandVariants.length > 0 && (textError(brandVariants, 2, 500) || !singleLine(brandVariants))) {
    fieldErrors.brandVariants = errors.brandVariants;
  }
  if (!website) fieldErrors.website = errors.website;
  if (textError(socialNetworks, 2, 2000)) fieldErrors.socialNetworks = errors.socialNetworks;
  if (textError(services, 2, 2000)) fieldErrors.services = errors.services;
  if (textError(cities, 2, 2000)) fieldErrors.cities = errors.cities;
  if (textError(competitors, 2, 2000)) fieldErrors.competitors = errors.competitors;
  if (textError(keySearches, 2, 2000)) fieldErrors.keySearches = errors.keySearches;
  if (!teamSizes.has(teamSize)) fieldErrors.teamSize = errors.teamSize;

  const channels = uniqueAllowed(raw.channels, channelValues);
  if (!channels.ok || channels.value.length === 0) fieldErrors.channels = errors.channels;

  const tools = uniqueAllowed(raw.tools, toolValues);
  const otherTool = tools.ok && tools.value.includes("other");
  if (!tools.ok) {
    fieldErrors.tools = errors.tools;
  } else if (tools.value.length === 0 && toolsOther.length === 0) {
    fieldErrors.tools = errors.tools;
  } else if (otherTool && toolsOther.length === 0) {
    fieldErrors.toolsOther = errors.toolsOther;
  }

  if (toolsOther.length > 0 && (textError(toolsOther, 2, 200) || !singleLine(toolsOther))) {
    fieldErrors.toolsOther = errors.toolsOther;
  }

  if (!leadVolumes.has(leadVolume)) fieldErrors.leadVolume = errors.leadVolume;
  if (!responseTimes.has(responseTime)) fieldErrors.responseTime = errors.responseTime;
  if (textError(mainPain, 10, 2000)) fieldErrors.mainPain = errors.mainPain;
  if (textError(fullName, 2, 120) || !singleLine(fullName)) fieldErrors.fullName = errors.fullName;
  if (textError(email, 6, 160) || !EMAIL_PATTERN.test(email)) fieldErrors.email = errors.email;
  if (!PHONE_PATTERN.test(whatsapp)) fieldErrors.whatsapp = errors.whatsapp;
  if (!raw.consent) fieldErrors.consent = errors.consent;

  if (Object.keys(fieldErrors).length > 0 || !website || !channels.ok || !tools.ok) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      brandName,
      brandVariants: brandVariants.length > 0 ? brandVariants : null,
      website,
      socialNetworks,
      services,
      cities,
      competitors,
      keySearches,
      teamSize,
      channels: channels.value,
      tools: tools.value,
      toolsOther: toolsOther.length > 0 ? toolsOther : null,
      leadVolume,
      responseTime,
      mainPain,
      fullName,
      email,
      whatsapp,
      consent: true,
    },
  };
}
