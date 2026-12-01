"use server";

import { radar } from "@/content/radar";
import { insertRadarRequest } from "@/lib/supabase/radar";
import { HONEYPOT_FIELD, initialRadarFormState, readRadarForm, validateRadar, type RadarFormState } from "@/lib/validate-radar";

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitRadar(
  previous: RadarFormState = initialRadarFormState,
  formData: FormData,
): Promise<RadarFormState> {
  const values = readRadarForm(formData);
  const revision = previous.revision + 1;

  if (readString(formData, HONEYPOT_FIELD).trim().length > 0) {
    return {
      status: "success",
      message: radar.form.successBody,
      fieldErrors: {},
      values,
      revision,
    };
  }

  const result = validateRadar(values);

  if (!result.ok) {
    return {
      status: "error",
      message: radar.form.errors.summary,
      fieldErrors: result.fieldErrors,
      values,
      revision,
    };
  }

  const inserted = await insertRadarRequest(result.value);

  if (!inserted.ok) {
    return {
      status: "error",
      message:
        inserted.reason === "unconfigured" ? radar.form.errors.unavailable : radar.form.errors.generic,
      fieldErrors: {},
      values,
      revision,
    };
  }

  return {
    status: "success",
    message: radar.form.successBody,
    fieldErrors: {},
    values,
    revision,
  };
}
