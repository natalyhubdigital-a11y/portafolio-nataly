"use server";

import { site } from "@/content/site";
import { insertLead } from "@/lib/supabase/leads";
import { HONEYPOT_FIELD, validateLead, type LeadFormState } from "@/lib/validate-lead";

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitLead(
  _previous: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const values = {
    fullName: readString(formData, "fullName"),
    email: readString(formData, "email"),
    company: readString(formData, "company"),
    phone: readString(formData, "phone"),
    problem: readString(formData, "problem"),
    consent: readString(formData, "consent") === "yes",
  };
  const revision = _previous.revision + 1;

  if (readString(formData, HONEYPOT_FIELD).trim().length > 0) {
    return {
      status: "success",
      message: site.form.successBody,
      fieldErrors: {},
      values,
      revision,
    };
  }

  const result = validateLead(values);

  if (!result.ok) {
    return {
      status: "error",
      message: site.form.errors.summary,
      fieldErrors: result.fieldErrors,
      values,
      revision,
    };
  }

  const inserted = await insertLead(result.value);

  if (!inserted.ok) {
    return {
      status: "error",
      message:
        inserted.reason === "unconfigured"
          ? site.form.errors.unavailable
          : site.form.errors.generic,
      fieldErrors: {},
      values,
      revision,
    };
  }

  return {
    status: "success",
    message: site.form.successBody,
    fieldErrors: {},
    values,
    revision,
  };
}
