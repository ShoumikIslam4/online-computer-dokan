// Chhobi (JPEG) theke PDF — haate banano, kono library lage na.
// Prottek chhobi ekta A4 page-e, majhkhane boshe. Browser-e canvas diye
// JPEG baniye ekhane pathano hoy; ei builder pure (test hoy).

export type PdfImage = { jpeg: Uint8Array; width: number; height: number };

const A4_W = 595;
const A4_H = 842;
const MARGIN = 36;

export function buildImagesPdf(images: PdfImage[]): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;
  const push = (data: Uint8Array | string) => {
    const bytes = typeof data === "string" ? enc.encode(data) : data;
    chunks.push(bytes);
    offset += bytes.length;
  };

  // Object numbering: 1=Catalog, 2=Pages, tarpor prottek chhobir jonno
  // Page, Content, Image — 3 kore.
  const pageObj = (i: number) => 3 + i * 3;
  const contentObj = (i: number) => 4 + i * 3;
  const imageObj = (i: number) => 5 + i * 3;
  const totalObjects = 2 + images.length * 3;

  const offsets: number[] = new Array(totalObjects + 1).fill(0);
  const beginObj = (n: number) => {
    offsets[n] = offset;
    push(`${n} 0 obj\n`);
  };

  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  beginObj(1);
  push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  beginObj(2);
  const kids = images.map((_, i) => `${pageObj(i)} 0 R`).join(" ");
  push(`<< /Type /Pages /Kids [${kids}] /Count ${images.length} >>\nendobj\n`);

  images.forEach((img, i) => {
    const availW = A4_W - MARGIN * 2;
    const availH = A4_H - MARGIN * 2;
    const scale = Math.min(availW / img.width, availH / img.height);
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const x = Math.round((A4_W - w) / 2);
    const y = Math.round((A4_H - h) / 2);

    beginObj(pageObj(i));
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_W} ${A4_H}] ` +
        `/Resources << /XObject << /Im${i} ${imageObj(i)} 0 R >> >> ` +
        `/Contents ${contentObj(i)} 0 R >>\nendobj\n`,
    );

    const content = `q\n${w} 0 0 ${h} ${x} ${y} cm\n/Im${i} Do\nQ\n`;
    beginObj(contentObj(i));
    push(`<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);

    beginObj(imageObj(i));
    push(
      `<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode ` +
        `/Length ${img.jpeg.length} >>\nstream\n`,
    );
    push(img.jpeg);
    push("\nendstream\nendobj\n");
  });

  const xrefAt = offset;
  push(`xref\n0 ${totalObjects + 1}\n`);
  push("0000000000 65535 f \n");
  for (let n = 1; n <= totalObjects; n++) {
    push(`${String(offsets[n]).padStart(10, "0")} 00000 n \n`);
  }
  push(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`,
  );

  const out = new Uint8Array(offset);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}
