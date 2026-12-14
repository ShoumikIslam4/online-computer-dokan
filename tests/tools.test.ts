import { test } from "node:test";
import assert from "node:assert/strict";
import {
  clampOffset,
  coverDrawRect,
  formatBytes,
  PASSPORT_COPY_H,
  PASSPORT_COPY_W,
  passportSheetLayout,
  resizedHeight,
  savingsPercent,
  SHEET_H,
  SHEET_W,
} from "../src/lib/tools";
import { matchesService } from "../src/lib/search";
import { DEFAULT_SERVICES } from "../src/lib/default-services";

test("formatBytes", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(2 * 1024 * 1024), "2.00 MB");
  assert.equal(formatBytes(-5), "0 B");
});

test("savingsPercent + resizedHeight", () => {
  assert.equal(savingsPercent(1000, 250), 75);
  assert.equal(savingsPercent(0, 250), 0);
  assert.equal(resizedHeight(4000, 3000, 1200), 900);
  assert.equal(resizedHeight(1000, 1000, 333), 333);
  assert.equal(resizedHeight(0, 100, 100), 0);
});

test("passport sheet: 4 copy, sob sheet-er bhitor, overlap nai", () => {
  const slots = passportSheetLayout();
  assert.equal(slots.length, 4);
  for (const s of slots) {
    assert.equal(s.w, PASSPORT_COPY_W);
    assert.equal(s.h, PASSPORT_COPY_H);
    assert.ok(s.x >= 0 && s.y >= 0, "margin positive");
    assert.ok(s.x + s.w <= SHEET_W && s.y + s.h <= SHEET_H, "sheet-er bhitor");
  }
  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      const a = slots[i];
      const b = slots[j];
      const overlap =
        a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
      assert.ok(!overlap, `slot ${i} ar ${j} overlap kore na`);
    }
  }
  // 4R sheet 4x6 inch @300dpi
  assert.equal(SHEET_W, 1200);
  assert.equal(SHEET_H, 1800);
});

test("coverDrawRect: zoom 1-e box bhore, offset clamp hoy", () => {
  // Lombaa chobi (portrait) passport box-e
  const r = coverDrawRect(1000, 2000, 480, 600, 1, 0, 0);
  assert.equal(r.dw, 480);
  assert.ok(r.dh >= 600);
  assert.equal(r.dx, 0);
  assert.ok(r.dy <= 0 && r.dy + r.dh >= 600);

  // Boro offset dileo faka jayga ashe na
  const clamped = coverDrawRect(2000, 2000, 480, 600, 1, 9999, -9999);
  assert.ok(clamped.dx <= 0 && clamped.dx + clamped.dw >= 480);
  assert.ok(clamped.dy <= 0 && clamped.dy + clamped.dh >= 600);

  // Zoom komale chobi box-er cheye chhoto, majhkhane boshe (background dekha jay)
  const small = coverDrawRect(1000, 1000, 480, 600, 0.5, 100, 100);
  assert.ok(small.dw < 480 && small.dh < 600);
  assert.equal(small.dx, (480 - small.dw) / 2);
  assert.equal(small.dy, (600 - small.dh) / 2);
});

test("clampOffset coverDrawRect-er sathe mile", () => {
  const o = clampOffset(2000, 2000, 480, 600, 2, 5000, 5000);
  const r = coverDrawRect(2000, 2000, 480, 600, 2, o.x, o.y);
  assert.ok(r.dx <= 0 && r.dx + r.dw >= 480);
  assert.ok(r.dy <= 0 && r.dy + r.dh >= 600);
});

test("search: Bangla / English / Banglish keywords", () => {
  const passport = DEFAULT_SERVICES.find((s) => s.name.includes("Passport Size"))!;
  assert.ok(matchesService(passport, "ছবি"));
  assert.ok(matchesService(passport, "passport"));
  assert.ok(matchesService(passport, "passport ছবি"));
  assert.ok(!matchesService(passport, "ticket"));

  const cv = DEFAULT_SERVICES.find((s) => s.name.startsWith("CV"))!;
  assert.ok(matchesService(cv, "cv"));
  assert.ok(matchesService(cv, "সিভি"));
  assert.ok(matchesService(cv, "চাকরি"));

  const photocopy = DEFAULT_SERVICES.find((s) => s.name === "Photocopy")!;
  assert.ok(matchesService(photocopy, "ফটোকপি"));

  // Khali query = sob match
  assert.ok(matchesService(cv, ""));
  // Prottek default service-er keywords ache
  assert.ok(DEFAULT_SERVICES.every((s) => s.keywords.trim().length > 0));
});
