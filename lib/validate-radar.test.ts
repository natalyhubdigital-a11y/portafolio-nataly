import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { launchCondition, radar } from "../content/radar.ts";
import { radarInsertMode } from "./radar-insert-mode.ts";
import {
  RADAR_FIELDS,
  RADAR_STEP_FIELDS,
  firstRadarStepWithErrors,
  readRadarForm,
  validateRadar,
  type RawRadar,
} from "./validate-radar.ts";

const migrationPath = join(
  dirname(fileURLToPath(import.meta.url)),
  "../supabase/migrations/20261201153000_create_radar_requests.sql",
);

const valid: RawRadar = {
  brandName: "  Café Andes  ",
  brandVariants: "",
  website: "MARCA.com/menu",
  socialNetworks: "Instagram: @cafeandes",
  services: "Café de especialidad y talleres",
  cities: "Bogotá y remoto",
  competitors: "Todavía no los tenemos identificados",
  keySearches: "café de especialidad en chapinero",
  teamSize: "2-5",
  channels: ["whatsapp", "whatsapp", "instagram"],
  tools: [],
  toolsOther: "Bitrix24",
  leadVolume: "unknown",
  responseTime: "same-day",
  mainPain: "Los leads llegan por Instagram y se enfrían en el chat.",
  fullName: "Ana Gómez",
  email: "Ana@Empresa.com",
  whatsapp: "+57 322 644 9200",
  consent: true,
};

test("acepta una solicitud válida y normaliza correo y sitio", () => {
  const result = validateRadar(valid);
  assert.equal(result.ok, true);
  if (!result.ok) return;

  assert.equal(result.value.email, "ana@empresa.com");
  assert.equal(result.value.website, "https://marca.com/menu");
  assert.equal(result.value.brandName, "Café Andes");
  assert.equal(result.value.brandVariants, null);
  assert.deepEqual(result.value.channels, ["whatsapp", "instagram"]);
  assert.deepEqual(result.value.tools, []);
  assert.equal(result.value.toolsOther, "Bitrix24");
  assert.equal(result.value.consent, true);
});

test("conserva http cuando la persona lo escribió", () => {
  const result = validateRadar({ ...valid, website: "http://cafe.test/carta" });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.value.website, "http://cafe.test/carta");
});

test("rechaza un sitio sin dominio, con clave o con otro protocolo", () => {
  for (const website of ["no es un sitio", "javascript:alert(1)", "https://user:pass@marca.com", "localhost"]) {
    const result = validateRadar({ ...valid, website });
    assert.equal(result.ok, false, website);
    if (!result.ok) assert.ok(result.fieldErrors.website, website);
  }
});

test("las variantes vacías quedan en null y un carácter no alcanza", () => {
  const blank = validateRadar({ ...valid, brandVariants: "   " });
  assert.equal(blank.ok, true);
  if (blank.ok) assert.equal(blank.value.brandVariants, null);

  const short = validateRadar({ ...valid, brandVariants: "A" });
  assert.equal(short.ok, false);
  if (!short.ok) assert.ok(short.fieldErrors.brandVariants);
});

test("exige consentimiento, whatsapp, dolor y una opción de cada lista", () => {
  const result = validateRadar({
    ...valid,
    email: "no-es-correo",
    whatsapp: "llamar",
    mainPain: "corto",
    teamSize: "gigante",
    leadVolume: "",
    responseTime: "ya",
    channels: [],
    tools: [],
    toolsOther: "",
    consent: false,
  });

  assert.equal(result.ok, false);
  if (result.ok) return;

  assert.ok(result.fieldErrors.email);
  assert.ok(result.fieldErrors.whatsapp);
  assert.ok(result.fieldErrors.mainPain);
  assert.ok(result.fieldErrors.teamSize);
  assert.ok(result.fieldErrors.leadVolume);
  assert.ok(result.fieldErrors.responseTime);
  assert.ok(result.fieldErrors.channels);
  assert.ok(result.fieldErrors.tools);
  assert.ok(result.fieldErrors.consent);
});

test("marcar Otra sin el nombre es un error, y el nombre solo también vale", () => {
  const missing = validateRadar({ ...valid, tools: ["other"], toolsOther: " " });
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.ok(missing.fieldErrors.toolsOther);

  const named = validateRadar({ ...valid, tools: ["hubspot", "other"], toolsOther: "Cliente propio" });
  assert.equal(named.ok, true);
  if (named.ok) {
    assert.deepEqual(named.value.tools, ["hubspot", "other"]);
    assert.equal(named.value.toolsOther, "Cliente propio");
  }
});

test("un canal que no está en la lista no pasa", () => {
  const result = validateRadar({ ...valid, channels: ["whatsapp", "sms"] });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.channels);
});

test("el primer paso con error manda al paso de ese campo", () => {
  assert.equal(firstRadarStepWithErrors({ website: "Revisa el sitio." }), 0);
  assert.equal(firstRadarStepWithErrors({ mainPain: "Cuéntanos más.", email: "Revisa el correo." }), 2);
  assert.equal(firstRadarStepWithErrors({}), null);
});

test("cada campo del formulario vive en un solo paso", () => {
  const seen = RADAR_STEP_FIELDS.flat();
  assert.equal(new Set(seen).size, seen.length);
  assert.deepEqual([...seen].sort(), Object.keys(RADAR_FIELDS).sort());
});

test("readRadarForm lee el consentimiento y los chips", () => {
  const data = new FormData();
  data.set("brandName", "Café Andes");
  data.append("channels", "whatsapp");
  data.append("channels", "web");
  data.set("consent", "yes");

  const raw = readRadarForm(data);
  assert.equal(raw.brandName, "Café Andes");
  assert.deepEqual(raw.channels, ["whatsapp", "web"]);
  assert.equal(raw.consent, true);
  assert.equal(raw.toolsOther, "");
});

test("la migración permite los mismos valores que el formulario", () => {
  const sql = readFileSync(migrationPath, "utf8");
  const groups = [
    radar.form.fields.teamSize.options,
    radar.form.fields.channels.options,
    radar.form.fields.tools.options,
    radar.form.fields.leadVolume.options,
    radar.form.fields.responseTime.options,
  ];

  for (const options of groups) {
    for (const option of options) {
      assert.equal(sql.includes(`'${option.value}'`), true, option.value);
    }
  }

  assert.match(sql, /enable row level security/);
  assert.match(sql, /force row level security/);
  assert.match(sql, /revoke all on table public\.radar_requests from anon, authenticated, service_role/);
  assert.match(sql, /grant select, insert on table public\.radar_requests to service_role/);
  assert.equal(sql.includes("create policy"), false);
});

test("la condición de lanzamiento sale una vez en los tres textos", () => {
  assert.equal(launchCondition.show, true);
  for (const text of [radar.home.intro, radar.faq.answer, radar.hero.note]) {
    assert.equal(text.split(launchCondition.text).length, 2);
  }
  assert.equal(radar.home.intro.endsWith(launchCondition.text), true);
  assert.equal(radar.faq.answer.endsWith(launchCondition.text), true);
  assert.equal(
    radar.hero.note.endsWith("El formulario son cuatro pasos y se puede llenar desde el celular, con lo que sepas hoy."),
    true,
  );
});

test("sin credenciales no inserta, y la simulación no corre en producción", () => {
  assert.equal(radarInsertMode({}), "unconfigured");
  assert.equal(
    radarInsertMode({ RADAR_SIMULATE_INSERT: "1", NODE_ENV: "development" }),
    "simulate",
  );
  assert.equal(
    radarInsertMode({ RADAR_SIMULATE_INSERT: "1", NODE_ENV: "production" }),
    "unconfigured",
  );
  assert.equal(
    radarInsertMode({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "service-role",
      RADAR_SIMULATE_INSERT: "1",
      NODE_ENV: "development",
    }),
    "live",
  );
});
