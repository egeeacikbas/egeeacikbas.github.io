// ─────────────────────────────────────────────────────────────────────────
//  Bağımlılıksız CV PDF üreteci — gömülü Avenir fontuyla (ince & zarif).
//  Çalıştır:  node scripts/generate-cv.mjs   (veya: npm run cv)
//  Çıktı:     public/cv.pdf
//
//  macOS'taki Avenir.ttc içinden iki ağırlık (Light + Medium) çıkarılır,
//  PDF'e Type0 / CIDFontType2 (Identity-H) olarak gömülür. Bu yöntem tüm
//  Türkçe karakterleri (ğ Ğ ş Ş ı İ ç ö ü) sorunsuz destekler ve base-14
//  Helvetica'ya göre çok daha rafine, ince bir görünüm verir.
//
//  Font sistemde yoksa (macOS dışı) betik uyarı verir; o durumda kendi
//  .ttf yolunuzu FONT_SRC içine yazabilirsiniz.
// ─────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "cv.pdf");

// Gömülecek fontlar: [ttc yolu, face index, PDF içi ad]
const AVENIR = "/System/Library/Fonts/Avenir.ttc";
const FONT_SRC = {
  light: { path: AVENIR, index: 6, name: "AvenirLight" }, // Avenir Light
  medium: { path: AVENIR, index: 8, name: "AvenirMedium" }, // Avenir Medium
};

if (!existsSync(AVENIR)) {
  console.error(
    `HATA: ${AVENIR} bulunamadı. macOS dışındasın; FONT_SRC yollarını kendi .ttf dosyalarınla değiştir.`
  );
  process.exit(1);
}

// ── TrueType / TTC ayrıştırma ─────────────────────────────────────────────
const u16 = (b, o) => b.readUInt16BE(o);
const i16 = (b, o) => b.readInt16BE(o);
const u32 = (b, o) => b.readUInt32BE(o);

function readDir(buf, base) {
  const numTables = u16(buf, base + 4);
  const tables = new Map();
  for (let i = 0; i < numTables; i++) {
    const rec = base + 12 + i * 16;
    const tag = buf.toString("latin1", rec, rec + 4);
    tables.set(tag, {
      checksum: u32(buf, rec + 4),
      offset: u32(buf, rec + 8),
      length: u32(buf, rec + 12),
    });
  }
  return tables;
}

// TTC içinden tek bir face'i bağımsız bir sfnt (.ttf) buffer'ına çıkar.
function extractFace(buf, faceIndex) {
  const tag = buf.toString("latin1", 0, 4);
  let base = 0;
  if (tag === "ttcf") {
    const n = u32(buf, 8);
    if (faceIndex >= n) throw new Error("face index aralık dışı");
    base = u32(buf, 12 + faceIndex * 4);
  }
  const scaler = u32(buf, base);
  const tables = readDir(buf, base);
  const tags = [...tables.keys()];
  const numTables = tags.length;

  let maxPow = 1, exp = 0;
  while (maxPow * 2 <= numTables) { maxPow *= 2; exp++; }
  const searchRange = maxPow * 16;
  const rangeShift = numTables * 16 - searchRange;

  const header = Buffer.alloc(12);
  header.writeUInt32BE(scaler, 0);
  header.writeUInt16BE(numTables, 4);
  header.writeUInt16BE(searchRange, 6);
  header.writeUInt16BE(exp, 8);
  header.writeUInt16BE(rangeShift, 10);

  const dir = Buffer.alloc(numTables * 16);
  const chunks = [];
  let offset = 12 + numTables * 16;
  tags.forEach((t, i) => {
    const info = tables.get(t);
    const data = buf.subarray(info.offset, info.offset + info.length);
    const rec = i * 16;
    dir.write(t, rec, "latin1");
    dir.writeUInt32BE(info.checksum, rec + 4);
    dir.writeUInt32BE(offset, rec + 8);
    dir.writeUInt32BE(info.length, rec + 12);
    chunks.push(data);
    let padded = (info.length + 3) & ~3;
    if (padded > info.length) chunks.push(Buffer.alloc(padded - info.length));
    offset += padded;
  });

  return Buffer.concat([header, dir, ...chunks]);
}

// cmap (format 4 / 12) → char kodu -> glyph id
function buildCmap(sf, tables) {
  const cmapOff = tables.get("cmap").offset;
  const n = u16(sf, cmapOff + 2);
  let best = null;
  for (let i = 0; i < n; i++) {
    const rec = cmapOff + 4 + i * 8;
    const pid = u16(sf, rec), eid = u16(sf, rec + 2), off = u32(sf, rec + 4);
    const score = pid === 3 && eid === 10 ? 5 : pid === 3 && eid === 1 ? 4 : pid === 0 ? 3 : pid === 3 && eid === 0 ? 2 : 1;
    if (!best || score > best.score) best = { off: cmapOff + off, score };
  }
  const sub = best.off;
  const format = u16(sf, sub);
  const map = new Map();
  if (format === 4) {
    const segX2 = u16(sf, sub + 6);
    const segCount = segX2 / 2;
    const endO = sub + 14;
    const startO = endO + segX2 + 2;
    const deltaO = startO + segX2;
    const rangeO = deltaO + segX2;
    for (let s = 0; s < segCount; s++) {
      const end = u16(sf, endO + s * 2);
      const start = u16(sf, startO + s * 2);
      const delta = u16(sf, deltaO + s * 2);
      const ro = u16(sf, rangeO + s * 2);
      for (let c = start; c <= end && c !== 0xffff; c++) {
        let g;
        if (ro === 0) g = (c + delta) & 0xffff;
        else {
          const gi = u16(sf, rangeO + s * 2 + ro + (c - start) * 2);
          g = gi === 0 ? 0 : (gi + delta) & 0xffff;
        }
        if (g) map.set(c, g);
      }
    }
  } else if (format === 12) {
    const groups = u32(sf, sub + 12);
    for (let i = 0; i < groups; i++) {
      const g = sub + 16 + i * 12;
      const sc = u32(sf, g), ec = u32(sf, g + 4), sg = u32(sf, g + 8);
      for (let c = sc; c <= ec; c++) map.set(c, sg + (c - sc));
    }
  } else {
    throw new Error("desteklenmeyen cmap format: " + format);
  }
  return map;
}

function loadFont(src) {
  const raw = readFileSync(src.path);
  const sf = extractFace(raw, src.index);
  const tables = readDir(sf, 0);
  const head = tables.get("head").offset;
  const hhea = tables.get("hhea").offset;
  const maxp = tables.get("maxp").offset;
  const hmtx = tables.get("hmtx").offset;
  const upm = u16(sf, head + 18);
  const bbox = [i16(sf, head + 36), i16(sf, head + 38), i16(sf, head + 40), i16(sf, head + 42)];
  const ascent = i16(sf, hhea + 4);
  const descent = i16(sf, hhea + 6);
  const numHM = u16(sf, hhea + 34);
  const numGlyphs = u16(sf, maxp + 4);
  const adv = new Array(numGlyphs);
  let last = 0;
  for (let g = 0; g < numGlyphs; g++) {
    if (g < numHM) last = u16(sf, hmtx + g * 4);
    adv[g] = last;
  }
  // CapHeight: OS/2 v2+ sCapHeight (offset 88) varsa kullan
  let cap = Math.round(ascent * 0.72);
  const os2 = tables.get("OS/2");
  if (os2 && os2.length >= 90) {
    const ch = i16(sf, os2.offset + 88);
    if (ch) cap = ch;
  }
  const scale = 1000 / upm;
  return {
    name: src.name,
    sf,
    upm,
    scale,
    bbox: bbox.map((v) => Math.round(v * scale)),
    ascent: Math.round(ascent * scale),
    descent: Math.round(descent * scale),
    cap: Math.round(cap * scale),
    adv,
    cmap: buildCmap(sf, tables),
    used: new Map(), // gid -> codepoint
  };
}

// Metni gid'lere kodla (hex) ve kullanılan glyph'leri kaydet.
function encode(font, str) {
  let hex = "";
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    const gid = font.cmap.get(cp) ?? 0;
    if (gid && !font.used.has(gid)) font.used.set(gid, cp);
    hex += gid.toString(16).padStart(4, "0");
  }
  return hex;
}

function widthOf(font, str, size, tracking = 0) {
  let w = 0;
  const chars = [...str];
  for (const ch of chars) {
    const gid = font.cmap.get(ch.codePointAt(0)) ?? 0;
    w += (font.adv[gid] || 0) * font.scale;
  }
  return (w / 1000) * size + tracking * Math.max(0, chars.length - 1);
}

// ── Fontları yükle ────────────────────────────────────────────────────────
const LIGHT = loadFont(FONT_SRC.light);
const MEDIUM = loadFont(FONT_SRC.medium);
const FONTS = [
  { res: "F1", font: LIGHT },
  { res: "F2", font: MEDIUM },
];
const resOf = (font) => (font === LIGHT ? "F1" : "F2");

// ── Sayfa & yerleşim ──────────────────────────────────────────────────────
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MX = 56;
const RIGHT = PAGE_W - MX;
const ACCENT = "0.05 0.58 0.53";
const GRAY = "0.46 0.46 0.46";
const INK = "0.13 0.12 0.11";

let y = PAGE_H - 62;
const ops = [];

function text(str, { font = LIGHT, size = 10, color = INK, x = MX, track = 0 } = {}) {
  const tc = track ? `${track.toFixed(2)} Tc ` : "";
  ops.push(
    `BT ${tc}${color} rg /${resOf(font)} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm <${encode(font, str)}> Tj ET`
  );
}

function rightText(str, opts = {}) {
  const size = opts.size ?? 10;
  const w = widthOf(opts.font ?? LIGHT, str, size, opts.track ?? 0);
  text(str, { ...opts, x: RIGHT - w });
}

const move = (dy) => (y -= dy);

function rule() {
  ops.push(`0.87 0.87 0.86 RG 0.7 w ${MX} ${y.toFixed(2)} m ${RIGHT} ${y.toFixed(2)} l S`);
}

function heading(str) {
  move(21);
  text(str, { font: MEDIUM, size: 9.5, color: ACCENT, track: 1.6 });
  move(7);
  rule();
  move(15);
}

function para(lines, opts = {}) {
  const lh = opts.lh ?? 14.5;
  for (const line of lines) {
    text(line, { size: opts.size ?? 10, color: opts.color ?? INK, font: opts.font ?? LIGHT, x: opts.x ?? MX });
    move(lh);
  }
}

function bullet(line) {
  text("•", { size: 10, color: ACCENT, x: MX });
  text(line, { size: 10, color: INK, x: MX + 15 });
  move(14.5);
}

// ── CV İÇERİĞİ ────────────────────────────────────────────────────────────
text("Ege Açıkbaş", { font: LIGHT, size: 30 });
move(24);
text("Jeoloji Mühendisliği Öğrencisi   ·   Yapay Zeka & Görüntü İşleme", {
  font: MEDIUM, size: 10.5, color: ACCENT,
});
move(16);
text("egeacikbas@gmail.com   ·   Ankara, Türkiye", { size: 9.5, color: GRAY });
move(12);
rule();

heading("HAKKIMDA");
para([
  "Hacettepe Üniversitesi Jeoloji Mühendisliği öğrencisiyim. Yaklaşık bir yıldır yapay zeka",
  "alanında aktif olarak çalışıyorum; ilgi ve çalışma alanımın merkezinde görüntü işleme ve",
  "makine öğrenmesi yer alıyor.",
]);

heading("DENEYİM");
text("Stajyer", { font: MEDIUM, size: 10.5 });
rightText("Devam ediyor", { size: 9.5, color: GRAY });
move(14.5);
text("Ankara Üniversitesi — Yapay Zeka Enstitüsü", { size: 10, color: GRAY });
move(17);
bullet("Görüntü işleme odaklı proje ve araştırmalarda yer alıyorum.");
bullet("Makine öğrenmesi modellerinin gerçek veri üzerinde eğitimi ve değerlendirmesi.");

heading("EĞİTİM");
text("Jeoloji Mühendisliği (Lisans)", { font: MEDIUM, size: 10.5 });
rightText("2. sınıf · Devam ediyor", { size: 9.5, color: GRAY });
move(14.5);
text("Hacettepe Üniversitesi — Ankara, Türkiye", { size: 10, color: GRAY });

heading("YETENEKLER");
para([
  "Programlama Dilleri:   Python, Go",
  "Yazılım Geliştirme:   Backend, Frontend, Veritabanları",
  "Alanlar:   Yapay Zeka, Görüntü İşleme, Makine Öğrenmesi",
  "Diller:   Türkçe (Anadil), İngilizce (B1+)",
]);

heading("PROJELER");
bullet("Hidayet — İslami yaşam uygulaması. (Yayına hazırlanıyor.)");
bullet("RAG sistemi — bilgi grafiği (knowledge graph) bileşeninin tasarımı ve geliştirilmesi.");
bullet("Görüntü işleme alanında çeşitli araştırma ve uygulama projeleri.");

heading("YAYINLAR");
text("T1SS / T2SS Proteinlerinin Makine Öğrenmesi ile Sınıflandırılması", { font: MEDIUM, size: 10 });
rightText("2. yazar · 2026", { size: 9.5, color: GRAY });
move(14.5);
para([
  "Bakteriyel Tip I ve Tip II sekresyon sistemi (T1SS/T2SS) proteinlerinin makine öğrenmesi",
  "ile pozitif/negatif sınıflandırılması üzerine bir çalışma. (Yayına hazırlanıyor.)",
]);

// ── PDF birleştirme ───────────────────────────────────────────────────────
function wArray(font) {
  const gids = [...font.used.keys()].sort((a, b) => a - b);
  return "[" + gids.map((g) => `${g}[${Math.round((font.adv[g] || 0) * font.scale)}]`).join(" ") + "]";
}

function toUnicode(font) {
  const entries = [...font.used.entries()];
  let body = "";
  for (let i = 0; i < entries.length; i += 100) {
    const chunk = entries.slice(i, i + 100);
    body += `${chunk.length} beginbfchar\n`;
    for (const [gid, cp] of chunk) {
      const gh = gid.toString(16).padStart(4, "0").toUpperCase();
      let uh;
      if (cp > 0xffff) {
        const v = cp - 0x10000;
        uh = (0xd800 + (v >> 10)).toString(16).padStart(4, "0") + (0xdc00 + (v & 0x3ff)).toString(16).padStart(4, "0");
      } else uh = cp.toString(16).padStart(4, "0");
      body += `<${gh}> <${uh.toUpperCase()}>\n`;
    }
    body += "endbfchar\n";
  }
  return `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${body}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`;
}

// Nesne numaraları:
//  1 Catalog, 2 Pages, 3 Page, 4 Contents
//  Font A (F1): 5 Type0, 6 CIDFont, 7 Descriptor, 8 FontFile2, 9 ToUnicode
//  Font B (F2): 10,11,12,13,14
const streamContent = ops.join("\n");
const contentZ = deflateSync(Buffer.from(streamContent, "latin1"));

const objects = []; // {dict, stream?(Buffer)}
function fontObjs(font, baseNum) {
  const ff = deflateSync(font.sf);
  const type0 = baseNum, cid = baseNum + 1, desc = baseNum + 2, file = baseNum + 3, tou = baseNum + 4;
  const touZ = deflateSync(Buffer.from(toUnicode(font), "latin1"));
  objects[type0 - 1] = {
    dict: `<< /Type /Font /Subtype /Type0 /BaseFont /${font.name} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${tou} 0 R >>`,
  };
  objects[cid - 1] = {
    dict: `<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${font.name} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${desc} 0 R /CIDToGIDMap /Identity /DW 1000 /W ${wArray(font)} >>`,
  };
  objects[desc - 1] = {
    dict: `<< /Type /FontDescriptor /FontName /${font.name} /Flags 32 /FontBBox [${font.bbox.join(" ")}] /ItalicAngle 0 /Ascent ${font.ascent} /Descent ${font.descent} /CapHeight ${font.cap} /StemV 70 /FontFile2 ${file} 0 R >>`,
  };
  objects[file - 1] = {
    dict: `<< /Filter /FlateDecode /Length ${ff.length} /Length1 ${font.sf.length} >>`,
    stream: ff,
  };
  objects[tou - 1] = {
    dict: `<< /Filter /FlateDecode /Length ${touZ.length} >>`,
    stream: touZ,
  };
}

objects[0] = { dict: "<< /Type /Catalog /Pages 2 0 R >>" };
objects[1] = { dict: "<< /Type /Pages /Kids [3 0 R] /Count 1 >>" };
objects[2] = {
  dict: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 10 0 R >> >> /Contents 4 0 R >>`,
};
objects[3] = {
  dict: `<< /Filter /FlateDecode /Length ${contentZ.length} >>`,
  stream: contentZ,
};
fontObjs(LIGHT, 5);
fontObjs(MEDIUM, 10);

// Byte'ları birleştir + xref
const parts = [];
let pos = 0;
const push = (buf) => { parts.push(buf); pos += buf.length; };
const offsets = [];

push(Buffer.from("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n", "latin1"));
objects.forEach((o, i) => {
  offsets[i] = pos;
  const head = Buffer.from(`${i + 1} 0 obj\n${o.dict}\n`, "latin1");
  if (o.stream) {
    push(head);
    push(Buffer.from("stream\n", "latin1"));
    push(o.stream);
    push(Buffer.from("\nendstream\nendobj\n", "latin1"));
  } else {
    push(Buffer.concat([head, Buffer.from("endobj\n", "latin1")]));
  }
});

const xrefStart = pos;
const count = objects.length + 1;
let xref = `xref\n0 ${count}\n0000000000 65535 f \n`;
for (const off of offsets) xref += String(off).padStart(10, "0") + " 00000 n \n";
xref += `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
push(Buffer.from(xref, "latin1"));

mkdirSync(dirname(OUT), { recursive: true });
const pdf = Buffer.concat(parts);
writeFileSync(OUT, pdf);
console.log(`✓ CV oluşturuldu: ${OUT} (${(pdf.length / 1024).toFixed(1)} KB) — fontlar: Avenir Light + Medium (gömülü)`);
