import "server-only";

import { createClient } from "@supabase/supabase-js";

import { radarInsertMode } from "@/lib/radar-insert-mode";
import type { RadarInput } from "@/lib/validate-radar";

export type InsertRadarResult = { ok: true } | { ok: false; reason: "unconfigured" | "failed" };

/**
 * Inserts one radar request with the service-role key. The client is created
 * per request so a missing env var never throws while the app is building.
 * Callers must not chain `.select()`: the table grants INSERT and SELECT, and
 * the response does not need the row.
 *
 * Without credentials, RADAR_SIMULATE_INSERT=1 outside production reports
 * success without writing anywhere. Production never takes that path.
 */
export async function insertRadarRequest(request: RadarInput): Promise<InsertRadarResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const mode = radarInsertMode(process.env);

  if (mode === "simulate") {
    console.info("[radar] simulated insert");
    return { ok: true };
  }

  if (mode === "unconfigured" || !url || !key) {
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

    const { error } = await supabase.from("radar_requests").insert({
      brand_name: request.brandName,
      brand_variants: request.brandVariants,
      website: request.website,
      social_networks: request.socialNetworks,
      services: request.services,
      cities: request.cities,
      competitors: request.competitors,
      key_searches: request.keySearches,
      team_size: request.teamSize,
      channels: request.channels,
      tools: request.tools,
      tools_other: request.toolsOther,
      lead_volume: request.leadVolume,
      response_time: request.responseTime,
      main_pain: request.mainPain,
      full_name: request.fullName,
      email: request.email,
      whatsapp: request.whatsapp,
      consent: true,
    });

    if (error) {
      console.error("[radar] insert failed", error.code);
      return { ok: false, reason: "failed" };
    }

    return { ok: true };
  } catch (error) {
    console.error("[radar] insert threw", error instanceof Error ? error.name : "unknown");
    return { ok: false, reason: "failed" };
  }
}
