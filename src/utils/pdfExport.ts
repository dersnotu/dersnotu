import { jsPDF } from 'jspdf';
import { QuizQuestion, TopicUnit } from '../types/curriculum';

const PAGE_W = 1240; // Logical A4 layout width
const PAGE_H = 1754;
const RENDER_SCALE = 2.2; // 2728x3859 px (~330 DPI print-grade crisp output)
const MARGIN_X = 76;
const TOP_HEADER_H = 88;
const FOOTER_H = 68;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const MAX_Y = PAGE_H - FOOTER_H - 22;

const FONT_DISPLAY = '"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_SANS = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"JetBrains Mono", "Plus Jakarta Sans", monospace';

function getSiteUrl(): string {
  if (typeof window === 'undefined') return 'https://dersnotu.app';
  return window.location.origin;
}

function slugifyTurkish(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string
): string[] {
  ctx.font = font;
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        // Handle ultra-long single tokens cleanly
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

class PdfSheetBuilder {
  private canvas: HTMLCanvasElement;
  private pageDataUrls: string[] = [];
  private hasCurrentPage = false;
  ctx: CanvasRenderingContext2D;
  y = TOP_HEADER_H + 18;
  accentHex: string;
  headerRightText: string;

  constructor(accentHex: string, headerRightText: string) {
    this.accentHex = accentHex;
    this.headerRightText = headerRightText;
    this.canvas = document.createElement('canvas');
    this.canvas.width = Math.round(PAGE_W * RENDER_SCALE);
    this.canvas.height = Math.round(PAGE_H * RENDER_SCALE);
    this.ctx = this.canvas.getContext('2d')!;
    this.addPage();
  }

  private flushCurrentPage() {
    if (!this.hasCurrentPage) return;
    this.pageDataUrls.push(this.canvas.toDataURL('image/png'));
    this.hasCurrentPage = false;
  }

  addPage() {
    this.flushCurrentPage();
    const { ctx } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Top running header with "dersnotu" brand
    drawRoundedRect(ctx, MARGIN_X, 28, 34, 34, 9);
    ctx.fillStyle = this.accentHex;
    ctx.fill();

    // Open book icon glyph inside badge
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(MARGIN_X + 17, 38);
    ctx.lineTo(MARGIN_X + 17, 52);
    ctx.moveTo(MARGIN_X + 9, 37);
    ctx.lineTo(MARGIN_X + 17, 39);
    ctx.lineTo(MARGIN_X + 25, 37);
    ctx.lineTo(MARGIN_X + 25, 51);
    ctx.lineTo(MARGIN_X + 17, 53);
    ctx.lineTo(MARGIN_X + 9, 51);
    ctx.closePath();
    ctx.stroke();

    ctx.font = `800 24px ${FONT_SANS}`;
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('dersnotu', MARGIN_X + 44, 46);

    ctx.font = `600 15px ${FONT_SANS}`;
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'right';
    ctx.fillText(this.headerRightText, PAGE_W - MARGIN_X, 46);

    // Subtle divider line under top bar
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, 74);
    ctx.lineTo(PAGE_W - MARGIN_X, 74);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    this.hasCurrentPage = true;
    this.y = TOP_HEADER_H + 14;
  }

  ensureSpace(heightNeeded: number) {
    if (this.y + heightNeeded > MAX_Y) {
      this.addPage();
    }
  }

  async finalizeAndSave(filename: string, startedAt?: number): Promise<void> {
    this.flushCurrentPage();
    const total = this.pageDataUrls.length;
    const siteUrl = getSiteUrl();

    const footerCanvas = document.createElement('canvas');
    footerCanvas.width = Math.round(PAGE_W * RENDER_SCALE);
    footerCanvas.height = Math.round(FOOTER_H * RENDER_SCALE);
    const fctx = footerCanvas.getContext('2d')!;
    const footerHeightMm = (FOOTER_H / PAGE_H) * 297;
    const footerYInStrip = FOOTER_H / 2 + 2;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    for (let idx = 0; idx < total; idx++) {
      const pageUrl = this.pageDataUrls[idx];
      if (idx > 0) doc.addPage();
      doc.addImage(pageUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');

      // Render crisp high-DPI footer strip for this page
      fctx.setTransform(1, 0, 0, 1, 0, 0);
      fctx.fillStyle = '#ffffff';
      fctx.fillRect(0, 0, footerCanvas.width, footerCanvas.height);
      fctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
      fctx.imageSmoothingEnabled = true;
      fctx.imageSmoothingQuality = 'high';

      fctx.strokeStyle = '#e2e8f0';
      fctx.lineWidth = 1.3;
      fctx.beginPath();
      fctx.moveTo(MARGIN_X, 1);
      fctx.lineTo(PAGE_W - MARGIN_X, 1);
      fctx.stroke();

      fctx.textBaseline = 'middle';
      const isLast = idx === total - 1;

      if (isLast) {
        fctx.textAlign = 'left';
        fctx.font = `600 14px ${FONT_SANS}`;
        fctx.fillStyle = '#334155';
        fctx.fillText(siteUrl, MARGIN_X, footerYInStrip);

        fctx.textAlign = 'center';
        fctx.font = `500 13px ${FONT_SANS}`;
        fctx.fillStyle = '#94a3b8';
        fctx.fillText(`Sayfa ${idx + 1} / ${total}`, PAGE_W / 2, footerYInStrip);

        fctx.textAlign = 'right';
        fctx.font = `700 14px ${FONT_SANS}`;
        fctx.fillStyle = '#0f172a';
        fctx.fillText('Kopyalanamaz · Çoğaltılamaz', PAGE_W - MARGIN_X, footerYInStrip);
      } else {
        fctx.textAlign = 'left';
        fctx.font = `500 13px ${FONT_SANS}`;
        fctx.fillStyle = '#64748b';
        fctx.fillText('dersnotu · LGS 8. Sınıf Çalışma Kaynağı', MARGIN_X, footerYInStrip);

        fctx.textAlign = 'right';
        fctx.fillStyle = '#64748b';
        fctx.fillText(`Sayfa ${idx + 1} / ${total}`, PAGE_W - MARGIN_X, footerYInStrip);
      }

      const footerUrl = footerCanvas.toDataURL('image/png');
      doc.addImage(footerUrl, 'PNG', 0, 297 - footerHeightMm, 210, footerHeightMm, undefined, 'FAST');

      if (idx + 1 < total) {
        await yieldToMain();
      }
    }

    // Release large offscreen buffer promptly
    this.canvas.width = 0;
    this.canvas.height = 0;
    footerCanvas.width = 0;
    footerCanvas.height = 0;
    this.pageDataUrls = [];

    if (typeof startedAt === 'number') {
      const elapsed = Date.now() - startedAt;
      if (elapsed < 340) {
        await new Promise((resolve) => setTimeout(resolve, 340 - elapsed));
      }
    }

    doc.save(filename);
  }
}

function waitForUiPaint(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    } else {
      setTimeout(resolve, 32);
    }
  });
}

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function renderSvgToImage(svgEl: SVGSVGElement | null, accentHex: string): Promise<HTMLImageElement | null> {
  if (!svgEl) return null;
  try {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const viewBox = clone.getAttribute('viewBox') || '0 0 560 200';
    const [, , vbW, vbH] = viewBox.split(/\s+/).map(Number);
    const width = Number.isFinite(vbW) && vbW > 0 ? Math.min(3600, Math.round(vbW * 4)) : 2240;
    const height = Number.isFinite(vbH) && vbH > 0 ? Math.min(3600, Math.round(vbH * 4)) : 800;
    clone.setAttribute('width', String(width));
    clone.setAttribute('height', String(height));

    // Convert Tailwind dark/light SVG utility classes to print-safe inline styles
    const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleEl.textContent = `
      text { font-family: ${FONT_SANS}; }
      .font-math { font-family: ${FONT_MONO}; }
      .text-xs { font-size: 12px; }
      .text-sm { font-size: 14px; }
      .text-base { font-size: 16px; }
      .text-lg { font-size: 18px; }
      .text-\\[11px\\] { font-size: 11px; }
      .text-\\[10px\\] { font-size: 10px; }
      .text-\\[13px\\] { font-size: 13px; }
      .font-bold { font-weight: 700; }
      .font-semibold { font-weight: 600; }
      .font-medium { font-weight: 500; }
      .fill-slate-900, .fill-slate-800, .fill-slate-700 { fill: #0f172a !important; }
      .fill-slate-600, .fill-slate-500 { fill: #475569 !important; }
      .fill-slate-400 { fill: #64748b !important; }
      .fill-slate-100, .fill-slate-100\\/80 { fill: #f8fafc !important; }
      .fill-white { fill: #ffffff !important; }
      .fill-emerald-700, .fill-emerald-600 { fill: #047857 !important; }
      .fill-emerald-500 { fill: #10b981 !important; }
      .fill-emerald-500\\/15, .fill-emerald-500\\/12, .fill-emerald-500\\/10 { fill: rgba(16, 185, 129, 0.12) !important; }
      .fill-sky-800, .fill-sky-700, .fill-sky-600 { fill: #0369a1 !important; }
      .fill-sky-500 { fill: #0ea5e9 !important; }
      .fill-sky-500\\/25, .fill-sky-500\\/15, .fill-sky-500\\/12 { fill: rgba(14, 165, 233, 0.14) !important; }
      .fill-rose-700, .fill-rose-600, .fill-rose-500 { fill: #be123c !important; }
      .fill-rose-500\\/20, .fill-rose-500\\/15 { fill: rgba(244, 63, 94, 0.14) !important; }
      .fill-amber-700, .fill-amber-600 { fill: #b45309 !important; }
      .fill-amber-500, .fill-amber-400 { fill: #f59e0b !important; }
      .fill-amber-400\\/20 { fill: rgba(251, 191, 36, 0.22) !important; }
      .fill-amber-950 { fill: #451a03 !important; }
      .fill-amber-500\\/20, .fill-amber-500\\/15, .fill-amber-500\\/12, .fill-amber-500\\/10 { fill: rgba(245, 158, 11, 0.13) !important; }
      .fill-\\[var\\(--accent\\)\\], .fill-\\[var\\(--accent-text\\)\\] { fill: ${accentHex} !important; }
      .fill-\\[var\\(--accent-soft\\)\\] { fill: ${accentHex}1f !important; }
      .stroke-slate-700, .stroke-slate-600, .stroke-slate-500, .stroke-slate-400 { stroke: #64748b !important; }
      .stroke-slate-300 { stroke: #cbd5e1 !important; }
      .stroke-emerald-500 { stroke: #10b981 !important; }
      .stroke-emerald-500\\/50, .stroke-emerald-500\\/40 { stroke: rgba(16, 185, 129, 0.45) !important; }
      .stroke-sky-500, .stroke-sky-500\\/60, .stroke-sky-500\\/50 { stroke: #0284c7 !important; }
      .stroke-rose-500, .stroke-rose-500\\/60, .stroke-rose-500\\/50 { stroke: #e11d48 !important; }
      .stroke-amber-500, .stroke-amber-500\\/40 { stroke: #d97706 !important; }
      .stroke-\\[var\\(--accent\\)\\] { stroke: ${accentHex} !important; }
      .stroke-white { stroke: #ffffff !important; }
      .fill-none { fill: none !important; }
    `;
    clone.insertBefore(styleEl, clone.firstChild);

    const xml = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = (e) => reject(e);
      image.src = url;
    });
    URL.revokeObjectURL(url);
    return img;
  } catch {
    return null;
  }
}

function drawConceptMap(builder: PdfSheetBuilder, topic: TopicUnit, accentHex: string) {
  const concepts = topic.concepts.slice(0, 6);
  const rows = Math.max(2, Math.ceil(concepts.length / 2));
  const mapH = 74 + rows * 68 + 38;

  builder.ensureSpace(mapH + 20);
  const { ctx } = builder;
  const startY = builder.y;

  // Outer Concept Map card
  drawRoundedRect(ctx, MARGIN_X, startY, CONTENT_W, mapH, 16);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Header
  ctx.font = `700 18px ${FONT_SANS}`;
  ctx.fillStyle = accentHex;
  ctx.fillText('KAVRAM HARİTASI', MARGIN_X + 24, startY + 34);

  ctx.font = `500 13px ${FONT_SANS}`;
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.fillText(topic.keywords.slice(0, 4).join('  ·  '), PAGE_W - MARGIN_X - 24, startY + 34);
  ctx.textAlign = 'left';

  // Center Hub Node
  const hubW = 240;
  const hubH = 74;
  const hubX = MARGIN_X + (CONTENT_W - hubW) / 2;
  const hubY = startY + 56 + ((rows * 68 - hubH) / 2);

  // Branch nodes (left & right columns)
  const nodeW = 348;
  const nodeH = 54;
  const leftX = MARGIN_X + 24;
  const rightX = PAGE_W - MARGIN_X - 24 - nodeW;

  concepts.forEach((c, idx) => {
    const isLeft = idx % 2 === 0;
    const rowIdx = Math.floor(idx / 2);
    const nx = isLeft ? leftX : rightX;
    const ny = startY + 62 + rowIdx * 68;

    // Curved connector from center hub to branch node
    const startConnX = isLeft ? hubX : hubX + hubW;
    const startConnY = hubY + hubH / 2;
    const endConnX = isLeft ? nx + nodeW : nx;
    const endConnY = ny + nodeH / 2;
    const ctrlX = (startConnX + endConnX) / 2;

    ctx.strokeStyle = `${accentHex}88`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(startConnX, startConnY);
    ctx.bezierCurveTo(ctrlX, startConnY, ctrlX, endConnY, endConnX, endConnY);
    ctx.stroke();

    // Branch box
    drawRoundedRect(ctx, nx, ny, nodeW, nodeH, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = `${accentHex}55`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Index badge inside node
    drawRoundedRect(ctx, nx + 10, ny + 12, 28, 28, 8);
    ctx.fillStyle = `${accentHex}1f`;
    ctx.fill();
    ctx.font = `700 13px ${FONT_MONO}`;
    ctx.fillStyle = accentHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), nx + 24, ny + 26);

    ctx.textAlign = 'left';
    ctx.font = `700 15px ${FONT_SANS}`;
    ctx.fillStyle = '#0f172a';
    const titleLines = wrapText(ctx, c.title, nodeW - 56, `700 15px ${FONT_SANS}`);
    ctx.fillText(titleLines[0] ?? c.title, nx + 46, ny + (titleLines.length > 1 ? 19 : 27));
    if (titleLines[1]) {
      ctx.font = `600 13px ${FONT_SANS}`;
      ctx.fillStyle = '#475569';
      ctx.fillText(titleLines[1], nx + 46, ny + 38);
    }
    ctx.textBaseline = 'alphabetic';
  });

  // Draw center hub on top of connectors
  drawRoundedRect(ctx, hubX, hubY, hubW, hubH, 16);
  ctx.fillStyle = accentHex;
  ctx.fill();

  const hubLines = wrapText(ctx, topic.topicTitle, hubW - 28, `800 16px ${FONT_SANS}`).slice(0, 2);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 16px ${FONT_SANS}`;
  if (hubLines.length === 1) {
    ctx.fillText(hubLines[0], hubX + hubW / 2, hubY + hubH / 2);
  } else {
    ctx.fillText(hubLines[0], hubX + hubW / 2, hubY + hubH / 2 - 11);
    ctx.fillText(hubLines[1], hubX + hubW / 2, hubY + hubH / 2 + 12);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  builder.y += mapH + 22;
}

export async function exportTopicToPdf(params: {
  topic: TopicUnit;
  subjectName: string;
  accentHex?: string;
  studentName?: string;
  personalNote?: string;
  diagramSvgEl?: SVGSVGElement | null;
}) {
  const {
    topic,
    subjectName,
    accentHex = '#4f46e5',
    studentName,
    personalNote,
    diagramSvgEl,
  } = params;

  const startedAt = Date.now();
  await waitForUiPaint();

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const today = new Date().toLocaleDateString('tr-TR');
  const headerRight = studentName?.trim()
    ? `${subjectName} · ${studentName.trim()} · ${today}`
    : `${subjectName} · ${today}`;

  const builder = new PdfSheetBuilder(accentHex, headerRight);

  // 1. Hero Title & Summary Block
  const titleFont = `800 34px ${FONT_DISPLAY}`;
  const titleLines = wrapText(builder.ctx, topic.topicTitle, CONTENT_W, titleFont);
  const summaryFont = `400 18px ${FONT_SANS}`;
  const summaryLines = wrapText(builder.ctx, topic.summary, CONTENT_W, summaryFont);

  builder.ensureSpace(44 + titleLines.length * 42 + summaryLines.length * 26 + 30);

  builder.ctx.font = `700 15px ${FONT_SANS}`;
  builder.ctx.fillStyle = accentHex;
  builder.ctx.fillText(`${subjectName.toUpperCase()}  ·  ${topic.unitTitle.toUpperCase()}`, MARGIN_X, builder.y + 12);
  builder.y += 32;

  builder.ctx.font = titleFont;
  builder.ctx.fillStyle = '#0f172a';
  for (const line of titleLines) {
    builder.ctx.fillText(line, MARGIN_X, builder.y + 24);
    builder.y += 42;
  }
  builder.y += 6;

  builder.ctx.font = summaryFont;
  builder.ctx.fillStyle = '#334155';
  for (const line of summaryLines) {
    builder.ctx.fillText(line, MARGIN_X, builder.y + 14);
    builder.y += 26;
  }
  builder.y += 16;

  // 1b. Intro Story (Günlük Hayattan Bakış)
  if (topic.introStory?.trim()) {
    const storyFont = `400 16px ${FONT_SANS}`;
    const storyLines = wrapText(builder.ctx, topic.introStory.trim(), CONTENT_W - 44, storyFont);
    const storyH = 44 + storyLines.length * 25 + 14;
    builder.ensureSpace(storyH + 16);

    drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, storyH, 14);
    builder.ctx.fillStyle = '#f8fafc';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#cbd5e1';
    builder.ctx.lineWidth = 1.4;
    builder.ctx.stroke();

    builder.ctx.font = `800 14px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText('GÜNLÜK HAYATTAN BAKIŞ · NEDEN ÖĞRENİYORUZ?', MARGIN_X + 22, builder.y + 28);

    builder.ctx.font = storyFont;
    builder.ctx.fillStyle = '#334155';
    let sy = builder.y + 54;
    for (const line of storyLines) {
      builder.ctx.fillText(line, MARGIN_X + 22, sy);
      sy += 25;
    }
    builder.y += storyH + 16;
  }

  // 2. Golden Key Callout Box
  const gkFont = `500 17px ${FONT_SANS}`;
  const gkLines = wrapText(builder.ctx, topic.goldenKey, CONTENT_W - 48, gkFont);
  const gkH = 44 + gkLines.length * 25 + 14;
  builder.ensureSpace(gkH + 18);

  drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, gkH, 14);
  builder.ctx.fillStyle = `${accentHex}12`;
  builder.ctx.fill();
  builder.ctx.strokeStyle = `${accentHex}66`;
  builder.ctx.lineWidth = 1.6;
  builder.ctx.stroke();

  builder.ctx.font = `800 15px ${FONT_DISPLAY}`;
  builder.ctx.fillStyle = accentHex;
  builder.ctx.fillText('HATIRLA · ALTIN ANAHTAR', MARGIN_X + 24, builder.y + 30);

  builder.ctx.font = gkFont;
  builder.ctx.fillStyle = '#0f172a';
  let gkY = builder.y + 56;
  for (const line of gkLines) {
    builder.ctx.fillText(line, MARGIN_X + 24, gkY);
    gkY += 25;
  }
  builder.y += gkH + 22;

  // 3. Visual Concept Map
  drawConceptMap(builder, topic, accentHex);

  // 4. Embedded Diagram SVG (if present)
  const diagramImg = await renderSvgToImage(diagramSvgEl ?? null, accentHex);
  if (diagramImg && diagramImg.width > 0 && diagramImg.height > 0) {
    const innerW = CONTENT_W - 48;
    const targetImgW = Math.min(innerW, 920);
    const targetImgH = Math.round((diagramImg.height / diagramImg.width) * targetImgW);
    const capFont = `500 14px ${FONT_SANS}`;
    const capLines = wrapText(builder.ctx, topic.diagramCaption, innerW, capFont);
    const boxH = 48 + targetImgH + capLines.length * 20 + 24;

    builder.ensureSpace(boxH + 20);
    drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, boxH, 16);
    builder.ctx.fillStyle = '#ffffff';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#cbd5e1';
    builder.ctx.lineWidth = 1.5;
    builder.ctx.stroke();

    builder.ctx.font = `700 17px ${FONT_SANS}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText('Görsel Şema & Diyagram İnceleme', MARGIN_X + 24, builder.y + 32);

    const imgX = MARGIN_X + (CONTENT_W - targetImgW) / 2;
    builder.ctx.drawImage(diagramImg, imgX, builder.y + 46, targetImgW, targetImgH);

    let capY = builder.y + 66 + targetImgH;
    builder.ctx.font = capFont;
    builder.ctx.fillStyle = '#475569';
    for (const line of capLines) {
      builder.ctx.fillText(line, MARGIN_X + 24, capY);
      capY += 20;
    }
    builder.y += boxH + 24;
  }

  // 5. Temel Kavramlar (Detaylı Konu Anlatımı + Benzetme & LGS İpucu)
  builder.ensureSpace(90);
  builder.ctx.font = `800 22px ${FONT_DISPLAY}`;
  builder.ctx.fillStyle = '#0f172a';
  builder.ctx.fillText('Temel Kavramlar ve Detaylı Konu Anlatımı', MARGIN_X, builder.y + 20);
  builder.y += 40;

  topic.concepts.forEach((concept, idx) => {
    const cTitleFont = `700 18px ${FONT_DISPLAY}`;
    const cBodyFont = `400 16px ${FONT_SANS}`;
    const cNoteFont = `500 14.5px ${FONT_SANS}`;
    const bodyLines = wrapText(builder.ctx, concept.detail, CONTENT_W - 44, cBodyFont);
    const analogyLines = concept.analogy
      ? wrapText(builder.ctx, `Benzetme: ${concept.analogy}`, CONTENT_W - 68, cNoteFont)
      : [];
    const tipLines = concept.examTip
      ? wrapText(builder.ctx, `LGS İpucu: ${concept.examTip}`, CONTENT_W - 68, cNoteFont)
      : [];

    const analogyH = analogyLines.length > 0 ? analogyLines.length * 21 + 18 : 0;
    const tipH = tipLines.length > 0 ? tipLines.length * 21 + 18 : 0;
    const extraGap = (analogyH > 0 ? 10 : 0) + (tipH > 0 ? 10 : 0);
    const cardH = 44 + bodyLines.length * 25 + analogyH + tipH + extraGap + 18;

    builder.ensureSpace(cardH + 14);
    const cardTop = builder.y;
    drawRoundedRect(builder.ctx, MARGIN_X, cardTop, CONTENT_W, cardH, 14);
    builder.ctx.fillStyle = '#f8fafc';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#e2e8f0';
    builder.ctx.lineWidth = 1.4;
    builder.ctx.stroke();

    builder.ctx.font = cTitleFont;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText(`${String(idx + 1).padStart(2, '0')}. ${concept.title}`, MARGIN_X + 22, cardTop + 30);

    builder.ctx.font = cBodyFont;
    builder.ctx.fillStyle = '#334155';
    let cy = cardTop + 58;
    for (const line of bodyLines) {
      builder.ctx.fillText(line, MARGIN_X + 22, cy);
      cy += 25;
    }

    if (analogyLines.length > 0) {
      cy += 6;
      drawRoundedRect(builder.ctx, MARGIN_X + 22, cy, CONTENT_W - 44, analogyH, 10);
      builder.ctx.fillStyle = '#ffffff';
      builder.ctx.fill();
      builder.ctx.strokeStyle = '#cbd5e1';
      builder.ctx.lineWidth = 1.1;
      builder.ctx.stroke();
      builder.ctx.font = cNoteFont;
      builder.ctx.fillStyle = '#334155';
      let ay = cy + 22;
      for (const al of analogyLines) {
        builder.ctx.fillText(al, MARGIN_X + 34, ay);
        ay += 21;
      }
      cy += analogyH + 4;
    }

    if (tipLines.length > 0) {
      cy += 6;
      drawRoundedRect(builder.ctx, MARGIN_X + 22, cy, CONTENT_W - 44, tipH, 10);
      builder.ctx.fillStyle = `${accentHex}14`;
      builder.ctx.fill();
      builder.ctx.strokeStyle = `${accentHex}4d`;
      builder.ctx.lineWidth = 1.1;
      builder.ctx.stroke();
      builder.ctx.font = cNoteFont;
      builder.ctx.fillStyle = '#0f172a';
      let ty = cy + 22;
      for (const tl of tipLines) {
        builder.ctx.fillText(tl, MARGIN_X + 34, ty);
        ty += 21;
      }
    }

    builder.y = cardTop + cardH + 14;
  });

  builder.y += 10;

  // 6. Özellikler, Formüller ve Kurallar (2 columns)
  if (topic.rules.length > 0) {
    builder.ensureSpace(90);
    builder.ctx.font = `800 22px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText('Özellikler, Formüller ve Kurallar', MARGIN_X, builder.y + 20);
    builder.y += 38;

    const colGap = 18;
    const cardW = (CONTENT_W - colGap) / 2;

    for (let i = 0; i < topic.rules.length; i += 2) {
      const pair = topic.rules.slice(i, i + 2);
      const heights = pair.map((r) => {
        const expLines = r.expression
          ? wrapText(builder.ctx, r.expression, cardW - 36, `700 16px ${FONT_MONO}`)
          : [];
        const descLines = wrapText(builder.ctx, r.description, cardW - 36, `400 15px ${FONT_SANS}`);
        return 42 + expLines.length * 23 + (expLines.length > 0 ? 8 : 0) + descLines.length * 22 + 16;
      });
      const rowH = Math.max(...heights);

      builder.ensureSpace(rowH + 14);
      const rowY = builder.y;

      pair.forEach((rule, colIdx) => {
        const rx = MARGIN_X + colIdx * (cardW + colGap);
        drawRoundedRect(builder.ctx, rx, rowY, cardW, rowH, 14);
        builder.ctx.fillStyle = '#ffffff';
        builder.ctx.fill();
        builder.ctx.strokeStyle = '#cbd5e1';
        builder.ctx.lineWidth = 1.4;
        builder.ctx.stroke();

        builder.ctx.font = `700 14px ${FONT_SANS}`;
        builder.ctx.fillStyle = accentHex;
        builder.ctx.fillText(rule.title, rx + 18, rowY + 26, cardW - 36);

        let ry = rowY + 50;
        if (rule.expression) {
          const expLines = wrapText(builder.ctx, rule.expression, cardW - 36, `700 16px ${FONT_MONO}`);
          builder.ctx.font = `700 16px ${FONT_MONO}`;
          builder.ctx.fillStyle = '#0f172a';
          for (const el of expLines) {
            builder.ctx.fillText(el, rx + 18, ry);
            ry += 23;
          }
          ry += 6;
        }

        const descLines = wrapText(builder.ctx, rule.description, cardW - 36, `400 15px ${FONT_SANS}`);
        builder.ctx.font = `400 15px ${FONT_SANS}`;
        builder.ctx.fillStyle = '#334155';
        for (const dl of descLines) {
          builder.ctx.fillText(dl, rx + 18, ry);
          ry += 22;
        }
      });

      builder.y += rowH + 14;
    }
  }

  // 6b. Karşılaştırma Tablosu (varsa)
  if (topic.comparisonTable && topic.comparisonTable.rows.length > 0) {
    const tbl = topic.comparisonTable;
    const cols = tbl.headers.length;
    const colW = CONTENT_W / cols;
    const cellFont = `400 14px ${FONT_SANS}`;
    const hdrFont = `700 14px ${FONT_SANS}`;

    const rowLayouts = tbl.rows.map((row) => {
      const wrappedCols = row.map((cell) => wrapText(builder.ctx, cell, colW - 22, cellFont));
      const maxLines = Math.max(1, ...wrappedCols.map((w) => w.length));
      return { wrappedCols, rowH: maxLines * 20 + 18 };
    });

    const totalTblH = 44 + rowLayouts.reduce((s, r) => s + r.rowH, 0);
    builder.ensureSpace(Math.min(totalTblH + 54, 480));

    builder.ctx.font = `800 21px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText(tbl.title, MARGIN_X, builder.y + 20);
    builder.y += 38;

    // Header row
    builder.ensureSpace(48);
    drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, 42, 10);
    builder.ctx.fillStyle = `${accentHex}16`;
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#cbd5e1';
    builder.ctx.lineWidth = 1.2;
    builder.ctx.stroke();

    builder.ctx.font = hdrFont;
    builder.ctx.fillStyle = '#0f172a';
    tbl.headers.forEach((h, ci) => {
      builder.ctx.fillText(h, MARGIN_X + ci * colW + 12, builder.y + 26, colW - 20);
    });
    builder.y += 42;

    rowLayouts.forEach((layout, rIdx) => {
      builder.ensureSpace(layout.rowH + 6);
      const ry = builder.y;
      builder.ctx.fillStyle = rIdx % 2 === 0 ? '#ffffff' : '#f8fafc';
      builder.ctx.fillRect(MARGIN_X, ry, CONTENT_W, layout.rowH);
      builder.ctx.strokeStyle = '#e2e8f0';
      builder.ctx.lineWidth = 1;
      builder.ctx.strokeRect(MARGIN_X, ry, CONTENT_W, layout.rowH);

      layout.wrappedCols.forEach((lines, ci) => {
        builder.ctx.font = ci === 0 ? `600 14px ${FONT_SANS}` : cellFont;
        builder.ctx.fillStyle = ci === 0 ? '#0f172a' : '#334155';
        let cy = ry + 22;
        for (const l of lines) {
          builder.ctx.fillText(l, MARGIN_X + ci * colW + 12, cy);
          cy += 20;
        }
      });
      builder.y = ry + layout.rowH;
    });
    builder.y += 20;
  }

  // 6c. Sık Yapılan Hatalar ve LGS Tuzakları (varsa)
  if (topic.pitfalls && topic.pitfalls.length > 0) {
    builder.ensureSpace(90);
    builder.ctx.font = `800 22px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText('Sık Yapılan Hatalar ve LGS Tuzakları', MARGIN_X, builder.y + 20);
    builder.y += 38;

    const pFont = `400 15px ${FONT_SANS}`;
    topic.pitfalls.forEach((item) => {
      const mLines = wrapText(builder.ctx, `Tuzak / Yanlış: ${item.mistake}`, CONTENT_W - 44, pFont);
      const cLines = wrapText(builder.ctx, `Doğrusu: ${item.correction}`, CONTENT_W - 44, pFont);
      const boxH = 20 + mLines.length * 22 + 12 + cLines.length * 22 + 18;
      builder.ensureSpace(boxH + 12);
      const top = builder.y;

      drawRoundedRect(builder.ctx, MARGIN_X, top, CONTENT_W, boxH, 12);
      builder.ctx.fillStyle = '#fffbfb';
      builder.ctx.fill();
      builder.ctx.strokeStyle = '#fecdd3';
      builder.ctx.lineWidth = 1.3;
      builder.ctx.stroke();

      let py = top + 28;
      builder.ctx.font = `600 15px ${FONT_SANS}`;
      builder.ctx.fillStyle = '#be123c';
      for (const ml of mLines) {
        builder.ctx.fillText(ml, MARGIN_X + 22, py);
        py += 22;
      }
      py += 8;
      builder.ctx.font = pFont;
      builder.ctx.fillStyle = '#047857';
      for (const cl of cLines) {
        builder.ctx.fillText(cl, MARGIN_X + 22, py);
        py += 22;
      }
      builder.y = top + boxH + 12;
    });
    builder.y += 10;
  }

  // 7. Çözümlü LGS Örnekleri (Tüm örnekler adım adım)
  const examples =
    topic.workedExamples && topic.workedExamples.length > 0
      ? topic.workedExamples
      : [topic.workedExample];

  builder.ensureSpace(90);
  builder.ctx.font = `800 22px ${FONT_DISPLAY}`;
  builder.ctx.fillStyle = '#0f172a';
  builder.ctx.fillText(`Çözümlü LGS Örnekleri (${examples.length} Örnek)`, MARGIN_X, builder.y + 20);
  builder.y += 38;

  const exQFont = `600 16.5px ${FONT_SANS}`;
  const exStepFont = `400 15.5px ${FONT_SANS}`;

  examples.forEach((ex, exIdx) => {
    const exTitle = `${exIdx + 1}. ${ex.title ?? 'Çözümlü LGS Örneği'}${ex.level ? ` (${ex.level})` : ''}`;
    const exQ = wrapText(builder.ctx, ex.question, CONTENT_W - 44, exQFont);
    const exStepBlocks = ex.steps.map((s) => wrapText(builder.ctx, s, CONTENT_W - 76, exStepFont));
    const totalStepLines = exStepBlocks.reduce((acc, arr) => acc + arr.length, 0);
    const ansLines = wrapText(
      builder.ctx,
      `Sonuç: ${ex.answer}`,
      CONTENT_W - 44,
      `700 16.5px ${FONT_SANS}`
    );
    const exBoxH =
      52 + exQ.length * 24 + 12 + totalStepLines * 23 + exStepBlocks.length * 6 + 22 + ansLines.length * 24 + 14;

    builder.ensureSpace(exBoxH + 16);
    const exY = builder.y;
    drawRoundedRect(builder.ctx, MARGIN_X, exY, CONTENT_W, exBoxH, 14);
    builder.ctx.fillStyle = '#f8fafc';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#cbd5e1';
    builder.ctx.lineWidth = 1.4;
    builder.ctx.stroke();

    builder.ctx.font = `800 16px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = accentHex;
    builder.ctx.fillText(exTitle, MARGIN_X + 22, exY + 32);

    let curY = exY + 58;
    builder.ctx.font = exQFont;
    builder.ctx.fillStyle = '#0f172a';
    for (const ql of exQ) {
      builder.ctx.fillText(ql, MARGIN_X + 22, curY);
      curY += 24;
    }
    curY += 10;

    exStepBlocks.forEach((lines, idx) => {
      builder.ctx.font = `700 14.5px ${FONT_MONO}`;
      builder.ctx.fillStyle = accentHex;
      builder.ctx.fillText(`${idx + 1}.`, MARGIN_X + 22, curY);

      builder.ctx.font = exStepFont;
      builder.ctx.fillStyle = '#334155';
      for (const sl of lines) {
        builder.ctx.fillText(sl, MARGIN_X + 54, curY);
        curY += 23;
      }
      curY += 6;
    });

    curY += 6;
    builder.ctx.strokeStyle = '#e2e8f0';
    builder.ctx.lineWidth = 1.2;
    builder.ctx.beginPath();
    builder.ctx.moveTo(MARGIN_X + 22, curY);
    builder.ctx.lineTo(PAGE_W - MARGIN_X - 22, curY);
    builder.ctx.stroke();
    curY += 24;

    builder.ctx.font = `700 16.5px ${FONT_SANS}`;
    builder.ctx.fillStyle = '#047857';
    for (const al of ansLines) {
      builder.ctx.fillText(al, MARGIN_X + 22, curY);
      curY += 24;
    }
    builder.y = exY + exBoxH + 16;
  });

  // 8. Kendini Test Et — Seçme LGS Pekiştirme Soruları (8 soru + Çözümlü Cevap Anahtarı)
  const sampleQuestions = topic.questions.slice(0, 8);
  if (sampleQuestions.length > 0) {
    const LETTERS = ['A', 'B', 'C', 'D'] as const;
    builder.addPage();
    builder.ctx.font = `800 22px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText(`Ünite Pekiştirme Alıştırmaları (${sampleQuestions.length} Soru)`, MARGIN_X, builder.y + 20);
    builder.y += 40;

    const qFont = `600 16px ${FONT_SANS}`;
    const optFont = `400 15px ${FONT_SANS}`;
    sampleQuestions.forEach((q, qIdx) => {
      const qLines = wrapText(builder.ctx, `${qIdx + 1}. ${q.question}`, CONTENT_W - 36, qFont);
      const optWrapped = q.options.map((opt, oi) =>
        wrapText(builder.ctx, `${LETTERS[oi]})  ${opt}`, CONTENT_W - 60, optFont)
      );
      const optHeight = optWrapped.reduce((s, lines) => s + lines.length * 22 + 6, 0);
      const qBoxH = 20 + qLines.length * 24 + 8 + optHeight + 14;

      builder.ensureSpace(qBoxH + 12);
      const qTop = builder.y;
      drawRoundedRect(builder.ctx, MARGIN_X, qTop, CONTENT_W, qBoxH, 12);
      builder.ctx.fillStyle = '#ffffff';
      builder.ctx.fill();
      builder.ctx.strokeStyle = '#e2e8f0';
      builder.ctx.lineWidth = 1.3;
      builder.ctx.stroke();

      let qy = qTop + 28;
      builder.ctx.font = qFont;
      builder.ctx.fillStyle = '#0f172a';
      for (const ql of qLines) {
        builder.ctx.fillText(ql, MARGIN_X + 18, qy);
        qy += 24;
      }
      qy += 6;
      optWrapped.forEach((lines) => {
        builder.ctx.font = optFont;
        builder.ctx.fillStyle = '#334155';
        for (const ol of lines) {
          builder.ctx.fillText(ol, MARGIN_X + 34, qy);
          qy += 22;
        }
        qy += 6;
      });
      builder.y = qTop + qBoxH + 12;
    });

    // Çözümlü Cevap Anahtarı
    builder.ensureSpace(90);
    builder.y += 8;
    builder.ctx.font = `800 20px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = accentHex;
    builder.ctx.fillText('Pekiştirme Testi · Çözümlü Cevap Anahtarı', MARGIN_X, builder.y + 18);
    builder.y += 34;

    sampleQuestions.forEach((q, qIdx) => {
      const expText = `${qIdx + 1}. [${LETTERS[q.correctIndex]}]  ${q.explanation}`;
      const expLines = wrapText(builder.ctx, expText, CONTENT_W - 32, `400 14.5px ${FONT_SANS}`);
      const rH = expLines.length * 21 + 14;
      builder.ensureSpace(rH + 8);
      drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, rH, 10);
      builder.ctx.fillStyle = '#f8fafc';
      builder.ctx.fill();
      builder.ctx.strokeStyle = '#e2e8f0';
      builder.ctx.lineWidth = 1.1;
      builder.ctx.stroke();

      let ey = builder.y + 22;
      builder.ctx.font = `400 14.5px ${FONT_SANS}`;
      builder.ctx.fillStyle = '#334155';
      for (const el of expLines) {
        builder.ctx.fillText(el, MARGIN_X + 16, ey);
        ey += 21;
      }
      builder.y += rH + 8;
    });
  }

  // 9. Kazanım Kontrol Listesi (varsa)
  if (topic.studyChecklist && topic.studyChecklist.length > 0) {
    const chkFont = `500 15px ${FONT_SANS}`;
    const chkBlocks = topic.studyChecklist.map((g) => wrapText(builder.ctx, g, CONTENT_W - 68, chkFont));
    const chkH = 44 + chkBlocks.reduce((s, b) => s + b.length * 22 + 10, 0) + 14;
    builder.ensureSpace(chkH + 16);

    const chkTop = builder.y;
    drawRoundedRect(builder.ctx, MARGIN_X, chkTop, CONTENT_W, chkH, 14);
    builder.ctx.fillStyle = '#f8fafc';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#cbd5e1';
    builder.ctx.lineWidth = 1.4;
    builder.ctx.stroke();

    builder.ctx.font = `800 17px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText('LGS Kazanım Kontrol Listesi', MARGIN_X + 22, chkTop + 30);

    let cy = chkTop + 56;
    chkBlocks.forEach((lines) => {
      builder.ctx.strokeStyle = accentHex;
      builder.ctx.lineWidth = 1.6;
      builder.ctx.strokeRect(MARGIN_X + 22, cy - 13, 14, 14);
      builder.ctx.font = chkFont;
      builder.ctx.fillStyle = '#334155';
      for (const l of lines) {
        builder.ctx.fillText(l, MARGIN_X + 46, cy);
        cy += 22;
      }
      cy += 8;
    });
    builder.y = chkTop + chkH + 16;
  }

  // 10. Kişisel Not (varsa)
  if (personalNote?.trim()) {
    const noteLines = wrapText(builder.ctx, personalNote.trim(), CONTENT_W - 44, `400 16px ${FONT_SANS}`);
    const noteH = 48 + noteLines.length * 24 + 16;
    builder.ensureSpace(noteH + 16);

    drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, noteH, 14);
    builder.ctx.fillStyle = '#fffbeb';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#fcd34d';
    builder.ctx.lineWidth = 1.5;
    builder.ctx.stroke();

    builder.ctx.font = `800 16px ${FONT_DISPLAY}`;
    builder.ctx.fillStyle = '#b45309';
    builder.ctx.fillText('Kişisel Çalışma Notum', MARGIN_X + 22, builder.y + 30);

    builder.ctx.font = `400 16px ${FONT_SANS}`;
    builder.ctx.fillStyle = '#0f172a';
    let ny = builder.y + 56;
    for (const nl of noteLines) {
      builder.ctx.fillText(nl, MARGIN_X + 22, ny);
      ny += 24;
    }
    builder.y += noteH + 16;
  }

  await builder.finalizeAndSave(`dersnotu-${slugifyTurkish(topic.topicTitle)}.pdf`, startedAt);
}

export async function exportQuizToPdf(params: {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  accentHex?: string;
  studentName?: string;
}) {
  const {
    title,
    subtitle,
    questions,
    accentHex = '#4f46e5',
    studentName,
  } = params;

  const startedAt = Date.now();
  await waitForUiPaint();

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const today = new Date().toLocaleDateString('tr-TR');
  const headerRight = studentName?.trim()
    ? `Öğrenci: ${studentName.trim()} · ${today}`
    : `LGS Çalışma Testi · ${today}`;

  const builder = new PdfSheetBuilder(accentHex, headerRight);
  const LETTERS = ['A', 'B', 'C', 'D'] as const;

  // Test Banner
  const titleLines = wrapText(builder.ctx, title, CONTENT_W - 44, `800 28px ${FONT_SANS}`);
  const bannerH = 44 + titleLines.length * 36 + 26;
  builder.ensureSpace(bannerH + 22);

  drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, bannerH, 16);
  builder.ctx.fillStyle = '#f8fafc';
  builder.ctx.fill();
  builder.ctx.strokeStyle = '#cbd5e1';
  builder.ctx.lineWidth = 1.5;
  builder.ctx.stroke();

  builder.ctx.font = `700 14px ${FONT_SANS}`;
  builder.ctx.fillStyle = accentHex;
  builder.ctx.fillText(subtitle.toUpperCase(), MARGIN_X + 22, builder.y + 28);

  let by = builder.y + 62;
  builder.ctx.font = `800 28px ${FONT_SANS}`;
  builder.ctx.fillStyle = '#0f172a';
  for (const line of titleLines) {
    builder.ctx.fillText(line, MARGIN_X + 22, by);
    by += 36;
  }

  builder.ctx.font = `500 14px ${FONT_SANS}`;
  builder.ctx.fillStyle = '#64748b';
  builder.ctx.fillText(
    `Ad Soyad: ${studentName?.trim() || '_________________________'}     Toplam: ${questions.length} Soru     Süre Önerisi: ${Math.max(10, Math.round(questions.length * 1.5))} dk`,
    MARGIN_X + 22,
    by + 6
  );

  builder.y += bannerH + 24;

  // Questions
  const qFont = `600 17px ${FONT_SANS}`;
  const optFont = `400 16px ${FONT_SANS}`;

  questions.forEach((q, idx) => {
    const qLines = wrapText(builder.ctx, `${idx + 1}. ${q.question}`, CONTENT_W - 36, qFont);
    const optWrapped = q.options.map((opt, oi) =>
      wrapText(builder.ctx, `${LETTERS[oi]})  ${opt}`, CONTENT_W - 60, optFont)
    );
    const optHeight = optWrapped.reduce((sum, lines) => sum + lines.length * 24 + 8, 0);
    const blockH = 22 + qLines.length * 26 + 10 + optHeight + 16;

    builder.ensureSpace(blockH + 14);
    const qTopY = builder.y;

    drawRoundedRect(builder.ctx, MARGIN_X, qTopY, CONTENT_W, blockH, 14);
    builder.ctx.fillStyle = '#ffffff';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#e2e8f0';
    builder.ctx.lineWidth = 1.4;
    builder.ctx.stroke();

    let cy = qTopY + 32;
    builder.ctx.font = qFont;
    builder.ctx.fillStyle = '#0f172a';
    for (const line of qLines) {
      builder.ctx.fillText(line, MARGIN_X + 18, cy);
      cy += 26;
    }
    cy += 8;

    optWrapped.forEach((lines) => {
      builder.ctx.font = optFont;
      builder.ctx.fillStyle = '#334155';
      for (const ol of lines) {
        builder.ctx.fillText(ol, MARGIN_X + 34, cy);
        cy += 24;
      }
      cy += 8;
    });

    builder.y = qTopY + blockH + 14;
  });

  // Cevap Anahtarı ve Kısa Çözümler on fresh page
  builder.addPage();
  builder.ctx.font = `800 24px ${FONT_SANS}`;
  builder.ctx.fillStyle = '#0f172a';
  builder.ctx.fillText('Cevap Anahtarı ve Kısa Çözümler', MARGIN_X, builder.y + 20);
  builder.y += 42;

  // Compact Answer Key Grid (5 columns)
  const cols = 5;
  const rows = Math.ceil(questions.length / cols);
  const cellW = CONTENT_W / cols;
  const cellH = 40;
  const gridH = rows * cellH;

  builder.ensureSpace(gridH + 24);
  const gridY = builder.y;
  drawRoundedRect(builder.ctx, MARGIN_X, gridY, CONTENT_W, gridH, 14);
  builder.ctx.fillStyle = '#f8fafc';
  builder.ctx.fill();
  builder.ctx.strokeStyle = '#cbd5e1';
  builder.ctx.lineWidth = 1.4;
  builder.ctx.stroke();

  questions.forEach((q, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const cx = MARGIN_X + c * cellW + cellW / 2;
    const cy = gridY + r * cellH + cellH / 2 + 1;
    builder.ctx.textAlign = 'center';
    builder.ctx.textBaseline = 'middle';
    builder.ctx.font = `700 15px ${FONT_MONO}`;
    builder.ctx.fillStyle = '#0f172a';
    builder.ctx.fillText(`${idx + 1} - ${LETTERS[q.correctIndex]}`, cx, cy);
  });
  builder.ctx.textAlign = 'left';
  builder.ctx.textBaseline = 'alphabetic';
  builder.y = gridY + gridH + 24;

  // Explanations
  questions.forEach((q, idx) => {
    const expText = `${idx + 1}. (${LETTERS[q.correctIndex]}) ${q.explanation}`;
    const expLines = wrapText(builder.ctx, expText, CONTENT_W - 32, `400 15px ${FONT_SANS}`);
    const rowH = expLines.length * 22 + 16;

    builder.ensureSpace(rowH + 6);
    drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, rowH, 10);
    builder.ctx.fillStyle = '#ffffff';
    builder.ctx.fill();
    builder.ctx.strokeStyle = '#e2e8f0';
    builder.ctx.lineWidth = 1.2;
    builder.ctx.stroke();

    let ey = builder.y + 24;
    builder.ctx.font = `400 15px ${FONT_SANS}`;
    builder.ctx.fillStyle = '#334155';
    for (const line of expLines) {
      builder.ctx.fillText(line, MARGIN_X + 16, ey);
      ey += 22;
    }
    builder.y += rowH + 8;
  });

  await builder.finalizeAndSave(`dersnotu-test-${slugifyTurkish(title)}.pdf`, startedAt);
}

export async function exportVocabToPdf(params: {
  topic: TopicUnit;
  subjectName?: string;
  accentHex?: string;
  studentName?: string;
}) {
  const {
    topic,
    subjectName = 'İngilizce',
    accentHex = '#4f46e5',
    studentName,
  } = params;

  const vocabulary = topic.vocabulary ?? [];
  if (vocabulary.length === 0) return;

  const startedAt = Date.now();
  await waitForUiPaint();

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const today = new Date().toLocaleDateString('tr-TR');
  const headerRight = studentName?.trim()
    ? `${subjectName} · ${studentName.trim()} · ${today}`
    : `${subjectName} Kelime Listesi · ${today}`;

  const builder = new PdfSheetBuilder(accentHex, headerRight);

  // Header Banner
  const titleText = `${topic.unitTitle} — Kelime Hazinesi`;
  const titleLines = wrapText(builder.ctx, titleText, CONTENT_W - 44, `800 28px ${FONT_SANS}`);
  const bannerH = 44 + titleLines.length * 36 + 26;
  builder.ensureSpace(bannerH + 22);

  drawRoundedRect(builder.ctx, MARGIN_X, builder.y, CONTENT_W, bannerH, 16);
  builder.ctx.fillStyle = '#f8fafc';
  builder.ctx.fill();
  builder.ctx.strokeStyle = '#cbd5e1';
  builder.ctx.lineWidth = 1.5;
  builder.ctx.stroke();

  builder.ctx.font = `700 14px ${FONT_SANS}`;
  builder.ctx.fillStyle = accentHex;
  builder.ctx.fillText(
    `${subjectName.toUpperCase()}  ·  ${topic.topicTitle.toUpperCase()}`,
    MARGIN_X + 22,
    builder.y + 28
  );

  let by = builder.y + 62;
  builder.ctx.font = `800 28px ${FONT_SANS}`;
  builder.ctx.fillStyle = '#0f172a';
  for (const line of titleLines) {
    builder.ctx.fillText(line, MARGIN_X + 22, by);
    by += 36;
  }

  builder.ctx.font = `500 14px ${FONT_SANS}`;
  builder.ctx.fillStyle = '#64748b';
  builder.ctx.fillText(
    `Toplam ${vocabulary.length} Kelime & Kalıp İfade${studentName?.trim() ? `   ·   Öğrenci: ${studentName.trim()}` : ''}`,
    MARGIN_X + 22,
    by + 6
  );

  builder.y += bannerH + 20;

  // 2-column high-legibility vocabulary cards
  const colGap = 16;
  const colW = (CONTENT_W - colGap) / 2;
  const enFont = `700 16px ${FONT_SANS}`;
  const trFont = `400 14.5px ${FONT_SANS}`;
  const typeFont = `600 11.5px ${FONT_SANS}`;

  for (let i = 0; i < vocabulary.length; i += 2) {
    const pair = vocabulary.slice(i, i + 2);
    const layouts = pair.map((item, colOffset) => {
      const globalNum = i + colOffset + 1;
      const prefix = `${String(globalNum).padStart(2, '0')}. `;
      const typeReserve = item.type ? 62 : 12;
      const enLines = wrapText(builder.ctx, `${prefix}${item.en}`, colW - 32 - typeReserve, enFont);
      const trLines = wrapText(builder.ctx, item.tr, colW - 32, trFont);
      const cardH = 18 + enLines.length * 22 + 4 + trLines.length * 20 + 14;
      return { item, enLines, trLines, cardH };
    });

    const rowH = Math.max(...layouts.map((l) => l.cardH));
    builder.ensureSpace(rowH + 10);
    const rowY = builder.y;
    const isAltRow = (i / 2) % 2 === 0;

    layouts.forEach((layout, colIdx) => {
      const cx = MARGIN_X + colIdx * (colW + colGap);
      drawRoundedRect(builder.ctx, cx, rowY, colW, rowH, 12);
      builder.ctx.fillStyle = isAltRow ? '#f8fafc' : '#ffffff';
      builder.ctx.fill();
      builder.ctx.strokeStyle = '#e2e8f0';
      builder.ctx.lineWidth = 1.3;
      builder.ctx.stroke();

      if (layout.item.type) {
        builder.ctx.font = typeFont;
        builder.ctx.fillStyle = accentHex;
        builder.ctx.textAlign = 'right';
        builder.ctx.fillText(layout.item.type, cx + colW - 14, rowY + 25);
        builder.ctx.textAlign = 'left';
      }

      let vy = rowY + 26;
      builder.ctx.font = enFont;
      builder.ctx.fillStyle = '#0f172a';
      for (const el of layout.enLines) {
        builder.ctx.fillText(el, cx + 16, vy);
        vy += 22;
      }

      vy += 3;
      builder.ctx.font = trFont;
      builder.ctx.fillStyle = '#334155';
      for (const tl of layout.trLines) {
        builder.ctx.fillText(tl, cx + 16, vy);
        vy += 20;
      }
    });

    builder.y = rowY + rowH + 10;
  }

  await builder.finalizeAndSave(`dersnotu-kelimeler-${slugifyTurkish(topic.unitTitle)}.pdf`, startedAt);
}

