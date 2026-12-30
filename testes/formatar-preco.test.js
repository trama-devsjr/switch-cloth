import { test } from "node:test";
import assert from "node:assert/strict";
import { formatarPreco } from "../js/formatar-preco.js";

test("mostra os centavos com duas casas", () => {
  assert.equal(formatarPreco(8990), "R$\u00a089,90");
});

test("mostra valor sem centavos", () => {
  assert.equal(formatarPreco(500), "R$\u00a05,00");
});

test("mostra zero reais", () => {
  assert.equal(formatarPreco(0), "R$\u00a00,00");
});

test("mostra ponto no milhar", () => {
  assert.equal(formatarPreco(129990), "R$\u00a01.299,90");
});