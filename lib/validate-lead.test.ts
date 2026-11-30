import assert from "node:assert/strict";
import test from "node:test";

import { validateLead } from "./validate-lead.ts";

const valid = {
  fullName: "Ana Gómez",
  email: "Ana@Empresa.com",
  company: "Café Andes",
  phone: "+57 322 644 9200",
  problem: "Los leads llegan por WhatsApp y no quedan en el CRM.",
  consent: true,
};

test("acepta un lead válido y normaliza el correo", () => {
  const result = validateLead(valid);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.email, "ana@empresa.com");
    assert.equal(result.value.phone, "+57 322 644 9200");
  }
});

test("el teléfono vacío queda en null", () => {
  const result = validateLead({ ...valid, phone: "   " });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.value.phone, null);
});

test("exige consentimiento, correo y una frase de problema", () => {
  const result = validateLead({
    ...valid,
    email: "no-es-correo",
    problem: "corto",
    consent: false,
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.fieldErrors.email);
    assert.ok(result.fieldErrors.problem);
    assert.ok(result.fieldErrors.consent);
  }
});

test("rechaza un teléfono con letras", () => {
  const result = validateLead({ ...valid, phone: "llamar luego" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.phone);
});
