import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_SERVICES } from "../src/lib/default-services";
import { STR, num, translate } from "../src/lib/i18n";
import { buildImagesPdf } from "../src/lib/pdf";
import {
  parseIdList,
  printCost,
  printPriceFor,
  pushRecent,
  toggleFavourite,
} from "../src/lib/prefs";

test("every default service has Bangla + English name and English description", () => {
  for (const s of DEFAULT_SERVICES) {
    assert.ok(s.nameBn.trim(), s.name);
    assert.ok(s.nameEn.trim(), s.name);
    assert.ok(s.descriptionEn.trim(), s.name);
    assert.ok(!/[অ-হ]/.test(s.nameEn), `nameEn Bangla-free: ${s.name}`);
    assert.ok(!/[অ-হ]/.test(s.descriptionEn), `descriptionEn Bangla-free: ${s.name}`);
  }
});

test("i18n: bn and en have identical keys, en customer text has no Bangla (except language names)", () => {
  assert.deepEqual(Object.keys(STR.en).sort(), Object.keys(STR.bn).sort());
  const allowed = new Set(["bangla", "language"]);
  for (const [key, value] of Object.entries(STR.en)) {
    if (allowed.has(key)) continue;
    assert.ok(!/[অ-হ]/.test(value), `en.${key} contains Bangla: ${value}`);
  }
  assert.equal(translate("en", "orderNow"), "Order now");
  assert.equal(num("bn", 25), "২৫");
  assert.equal(num("en", 25), "25");
});

test("favourites + recent helpers", () => {
  assert.deepEqual(parseIdList(null), []);
  assert.deepEqual(parseIdList("not json"), []);
  assert.deepEqual(parseIdList('["a", 2, "b"]'), ["a", "b"]);
  assert.deepEqual(toggleFavourite([], "x"), ["x"]);
  assert.deepEqual(toggleFavourite(["x", "y"], "x"), ["y"]);
  assert.deepEqual(pushRecent(["a", "b"], "b"), ["b", "a"]);
  assert.equal(pushRecent(["1", "2", "3", "4", "5", "6"], "7").length, 6);
});

test("print calculator maths + price lookup from catalogue", () => {
  const services = DEFAULT_SERVICES.map((s, i) => ({ id: `default-${i}`, name: s.name, price: s.price }));
  assert.equal(printPriceFor(services, "bw")?.price, 10);
  assert.equal(printPriceFor(services, "color")?.price, 30);
  assert.equal(printPriceFor(services, "copy")?.price, 5);
  assert.equal(printCost(10, 10, 2), 200);
  assert.equal(printCost(30, 5, 1), 150);
  assert.equal(printCost(10, 0, 5), 0);
});

test("images-to-PDF builder produces a structurally valid PDF", () => {
  // Minimal JPEG SOI/EOI bytes — builder embeds them verbatim (DCTDecode).
  const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 0xff, 0xd9]);
  const pdf = buildImagesPdf([
    { jpeg: fakeJpeg, width: 800, height: 600 },
    { jpeg: fakeJpeg, width: 600, height: 900 },
  ]);
  const text = new TextDecoder("latin1").decode(pdf);
  assert.ok(text.startsWith("%PDF-1.4"));
  assert.ok(text.trimEnd().endsWith("%%EOF"));
  assert.equal((text.match(/\/Type \/Page[^s]/g) || []).length, 2);
  assert.ok(text.includes("/Count 2"));
  assert.ok(text.includes("/Filter /DCTDecode"));
  // xref offsets point at real objects
  const xrefAt = Number(/startxref\n(\d+)/.exec(text)![1]);
  assert.ok(text.slice(xrefAt).startsWith("xref"));
  const firstObjOffset = Number(/xref\n0 \d+\n0000000000 65535 f \n(\d{10})/.exec(text)![1]);
  assert.ok(text.slice(firstObjOffset).startsWith("1 0 obj"));
});
