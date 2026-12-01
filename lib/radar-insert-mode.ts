export type RadarInsertMode = "live" | "simulate" | "unconfigured";

type RadarInsertEnv = {
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  RADAR_SIMULATE_INSERT?: string;
  NODE_ENV?: string;
};

/**
 * Live when both Supabase env vars are present. The simulate mode exists only
 * for local checks without credentials, and never in production. It does not
 * read or log the key.
 */
export function radarInsertMode(env: RadarInsertEnv): RadarInsertMode {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key = env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

  if (url.length > 0 && key.length > 0) return "live";
  if (env.RADAR_SIMULATE_INSERT === "1" && env.NODE_ENV !== "production") return "simulate";
  return "unconfigured";
}
