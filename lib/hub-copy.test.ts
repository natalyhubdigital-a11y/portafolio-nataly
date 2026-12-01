import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const hubSource = readFileSync(new URL("../content/hub.ts", import.meta.url), "utf8");
const radarSource = readFileSync(new URL("../content/radar.ts", import.meta.url), "utf8");

const launchCondition =
  "Este precio de lanzamiento es a cambio de un testimonio o de poder usarlo como caso.";

test("la condición de lanzamiento sigue definida en el Radar", () => {
  assert.match(radarSource, new RegExp(launchCondition.replace(/[.]/g, "\\.")));
});

test("el hub no copia la condición de lanzamiento ni publica un precio", () => {
  assert.equal(hubSource.includes(launchCondition), false);
  assert.doesNotMatch(hubSource, /\bUSD\b|\bCOP\b|\$\s?\d/);
});

test("el Radar de Leads no publica precio ni promete informe, recomendaciones o plazo", () => {
  assert.match(hubSource, /Todavía no publico precio/);
  assert.equal(hubSource.includes("El precio está por confirmar"), false);
  assert.equal(hubSource.includes("¿El Radar de Leads ya tiene precio?"), false);
  assert.match(
    hubSource,
    /Te entrego un diagnóstico de cómo entran, se siguen y se cierran tus leads\. El plazo te lo confirmo cuando lo pidas\./,
  );
  assert.match(hubSource, /Un diagnóstico corto y claro/);
  assert.equal(hubSource.includes("48 a 72"), false);
  assert.equal(hubSource.includes("recomendaciones"), false);
  assert.equal(hubSource.includes("Si pides un Radar, el informe"), false);
  assert.match(hubSource, /unos diez Excel/);
  assert.match(hubSource, /lo que te cuesta/);
  assert.match(hubSource, /Soluciones agénticas/);
  assert.match(hubSource, /SEO y GEO/);
});
