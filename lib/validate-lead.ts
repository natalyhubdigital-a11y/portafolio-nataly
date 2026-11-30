import { site } from "../content/site.ts";

export const HONEYPOT_FIELD = "fax_number";

export const LEAD_FIELDS = {
  fullName: "fullName",
  email: "email",
  company: "company",
  phone: "phone",
  problem: "problem",
  consent: "consent",
} as const;

export type LeadField = keyof typeof LEAD_FIELDS;

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
const PHONE_PATTERN = /^[0-9+(). -]{7,24}$/;

export type LeadInput = {
  fullName: string;
  email: string;
  company: string;
  phone: string | null;
  problem: string;
  consent: boolean;
};

export type LeadValues = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  problem: string;
  consent: boolean;
};

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<LeadField, string>>;
  values: LeadValues;
  revision: number;
};

const emptyValues: LeadValues = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  problem: "",
  consent: false,
};

export const initialLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptyValues,
  revision: 0,
};

export type RawLead = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  problem: string;
  consent: boolean;
};

export type ValidationResult =
  | { ok: true; value: LeadInput }
  | { ok: false; fieldErrors: Partial<Record<LeadField, string>> };

function clean(value: string): string {
  return value.replaceAll("\u0000", "").trim();
}

function length(value: string): number {
  return Array.from(value).length;
}

export function validateLead(raw: RawLead): ValidationResult {
  const errors = site.form.errors;
  const fieldErrors: Partial<Record<LeadField, string>> = {};

  const fullName = clean(raw.fullName);
  const email = clean(raw.email).toLowerCase();
  const company = clean(raw.company);
  const phone = clean(raw.phone);
  const problem = clean(raw.problem);

  if (length(fullName) < 2 || length(fullName) > 120 || /[\r\n]/.test(fullName)) {
    fieldErrors.fullName = errors.fullName;
  }

  if (length(email) < 6 || length(email) > 160 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = errors.email;
  }

  if (length(company) < 2 || length(company) > 160 || /[\r\n]/.test(company)) {
    fieldErrors.company = errors.company;
  }

  if (phone.length > 0 && !PHONE_PATTERN.test(phone)) {
    fieldErrors.phone = errors.phone;
  }

  if (length(problem) < 10 || length(problem) > 2000) {
    fieldErrors.problem = errors.problem;
  }

  if (!raw.consent) {
    fieldErrors.consent = errors.consent;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      fullName,
      email,
      company,
      phone: phone.length > 0 ? phone : null,
      problem,
      consent: true,
    },
  };
}
