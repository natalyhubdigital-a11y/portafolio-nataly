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

test("el Radar de Leads deja el precio por confirmar", () => {
  assert.match(hubSource, /El precio está por confirmar/);
});
