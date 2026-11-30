import "server-only";

import { createClient } from "@supabase/supabase-js";

import type { LeadInput } from "@/lib/validate-lead";

export type InsertLeadResult = { ok: true } | { ok: false; reason: "unconfigured" | "failed" };

/**
 * Inserts one lead with the service-role key. The client is created per
 * request so a missing env var never throws while the app is building.
 * Callers must not chain `.select()`: the table grants INSERT (and SELECT
 * for follow-up) but the response does not need the row.
 */
export async function insertLead(lead: LeadInput): Promise<InsertLeadResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) {
    return { ok: false, reason: "unconfigured" };
  }

  try {
    const supabase = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    const { error } = await supabase.from("leads").insert({
      full_name: lead.fullName,
      email: lead.email,
      company: lead.company,
      phone: lead.phone,
      problem: lead.problem,
      consent: true,
    });

    if (error) {
      console.error("[leads] insert failed", error.code);
      return { ok: false, reason: "failed" };
    }

    return { ok: true };
  } catch (error) {
    console.error("[leads] insert threw", error instanceof Error ? error.name : "unknown");
    return { ok: false, reason: "failed" };
  }
}
