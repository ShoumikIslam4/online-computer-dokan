import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_SERVICES, parseDefaultServiceId } from "../src/lib/default-services";
import { calcTotal, isValidMobile, normalizeMobile } from "../src/lib/validate";
import { CATEGORIES, taka } from "../src/lib/format";

test("default catalogue has 25 services across 6 categories", () => {
  assert.equal(DEFAULT_SERVICES.length, 25);
  for (const c of CATEGORIES) assert.ok(DEFAULT_SERVICES.some((s) => s.category === c), c);
  assert.ok(DEFAULT_SERVICES.every((s) => s.price > 0 && s.name && s.unit));
});

test("default service id parsing", () => {
  assert.equal(parseDefaultServiceId("default-0"), 0);
  assert.equal(parseDefaultServiceId("default-24"), 24);
  assert.equal(parseDefaultServiceId("default-25"), null);
  assert.equal(parseDefaultServiceId("cuid123"), null);
});

test("mobile normalize + validate (BD)", () => {
  assert.equal(normalizeMobile("+8801712345678"), "01712345678");
  assert.equal(normalizeMobile("8801712345678"), "01712345678");
  assert.equal(normalizeMobile("01712-345 678"), "01712345678");
  assert.ok(isValidMobile("01712345678"));
  assert.ok(!isValidMobile("01212345678"));
  assert.ok(!isValidMobile("0171234567"));
});

test("total calculation with delivery", () => {
  assert.equal(calcTotal(10, 5, 50, false), 50);
  assert.equal(calcTotal(10, 5, 50, true), 100);
  assert.equal(calcTotal(200, 1, 50, true), 250);
  assert.equal(taka(1250), "৳1,250");
});
