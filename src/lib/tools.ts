// Pure helpers for the client-side tools (passport photo, image resize).
// Ekhaner math unit test diye check kora hoy — canvas code component-e.

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function savingsPercent(before: number, after: number): number {
  if (before <= 0) return 0;
  return Math.round((1 - after / before) * 100);
}

/** Width bodlale height onupate koto hobe. */
export function resizedHeight(origW: number, origH: number, targetW: number): number {
  if (origW <= 0 || origH <= 0) return 0;
  const w = Math.max(1, Math.round(targetW));
  return Math.max(1, Math.round((origH * w) / origW));
}

/* ---------- Passport photo sheet layout ---------- */
// Ekta copy: 480×600 px @300dpi ≈ 40.6×50.8mm (BD passport size-er kachakachi).
// Sheet: 4R print size 4×6 inch @300dpi = 1200×1800 px, 2×2 = 4 copy.
export const PASSPORT_COPY_W = 480;
export const PASSPORT_COPY_H = 600;
export const SHEET_W = 1200;
export const SHEET_H = 1800;
export const SHEET_GAP = 48;

export type SheetSlot = { x: number; y: number; w: number; h: number };

export function passportSheetLayout(): SheetSlot[] {
  const marginX = Math.round((SHEET_W - PASSPORT_COPY_W * 2 - SHEET_GAP) / 2);
  const marginY = Math.round((SHEET_H - PASSPORT_COPY_H * 2 - SHEET_GAP) / 2);
  const slots: SheetSlot[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      slots.push({
        x: marginX + col * (PASSPORT_COPY_W + SHEET_GAP),
        y: marginY + row * (PASSPORT_COPY_H + SHEET_GAP),
        w: PASSPORT_COPY_W,
        h: PASSPORT_COPY_H,
      });
    }
  }
  return slots;
}

/* ---------- Cover-crop draw math ---------- */
export type DrawRect = { dx: number; dy: number; dw: number; dh: number };

/**
 * Image-ke box-er moddhe "cover" kore boshanor rect.
 * zoom 1 = box puropuri bhore jay; zoom < 1 hole charpashe background dekha jay.
 * offsetX/offsetY box-er pixel-e; image box-er cheye boro hole offset clamp hoy
 * jate faka jayga na ashe, chhoto hole majhkhane boshe.
 */
export function coverDrawRect(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
  zoom: number,
  offsetX: number,
  offsetY: number,
): DrawRect {
  const safeZoom = Math.max(0.1, zoom);
  const scale = Math.max(boxW / imgW, boxH / imgH) * safeZoom;
  const dw = imgW * scale;
  const dh = imgH * scale;
  const baseX = (boxW - dw) / 2;
  const baseY = (boxH - dh) / 2;
  const clamp = (value: number, drawn: number, box: number) => {
    if (drawn <= box) return (box - drawn) / 2;
    return Math.min(0, Math.max(box - drawn, value));
  };
  return {
    dx: clamp(baseX + offsetX, dw, boxW),
    dy: clamp(baseY + offsetY, dh, boxH),
    dw,
    dh,
  };
}

/** Drag offset clamp — coverDrawRect-er sathe miliye rakha. */
export function clampOffset(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
  zoom: number,
  offsetX: number,
  offsetY: number,
): { x: number; y: number } {
  const rect = coverDrawRect(imgW, imgH, boxW, boxH, zoom, offsetX, offsetY);
  return {
    x: rect.dx - (boxW - rect.dw) / 2,
    y: rect.dy - (boxH - rect.dh) / 2,
  };
}
