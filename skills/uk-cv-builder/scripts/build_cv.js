#!/usr/bin/env node
// Build an ATS-safe UK CV (.docx) from a JSON file, to the uk-cv-builder default design.
// Usage: node build_cv.js cv.json out.docx      (needs: npm install docx)
// JSON shape: see references/example-cv-data.md. Keys starting with "_" are ignored.
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, ExternalHyperlink,
  BorderStyle, Table, TableRow, TableCell, WidthType } = require('docx');

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) { console.error('Usage: node build_cv.js cv.json out.docx'); process.exit(1); }
const cv = JSON.parse(fs.readFileSync(inPath, 'utf8'));

const NAVY = '1F3864', GREY = '404040', F = 'Calibri';
const t = (x, o = {}) => new TextRun({ text: x, font: F, size: 21, ...o });
const P = ch => new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 60, line: 252 }, children: Array.isArray(ch) ? ch : [t(ch)] });
const H = x => new Paragraph({ spacing: { before: 160, after: 80 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 1 } },
  children: [new TextRun({ text: x.toUpperCase(), font: F, size: 23, bold: true, color: NAVY })] });
const B = x => new Paragraph({ numbering: { reference: 'b', level: 0 }, alignment: AlignmentType.JUSTIFIED,
  spacing: { after: 40, line: 252 }, children: Array.isArray(x) ? x : [t(x)] });
const link = u => new ExternalHyperlink({ link: u, children: [new TextRun({ text: u, font: F, size: 19, color: NAVY, underline: {} })] });
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const nb = { top: none, bottom: none, left: none, right: none };

const W = 9860, half = W / 2;
const compTable = items => {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    const cell = x => new TableCell({ width: { size: half, type: WidthType.DXA }, borders: nb, children: x ? [B(x)] : [new Paragraph('')] });
    rows.push(new TableRow({ children: [cell(items[i]), cell(items[i + 1])] }));
  }
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [half, half],
    borders: { ...nb, insideHorizontal: none, insideVertical: none }, rows });
};

const kids = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text: cv.name, font: F, size: 36, bold: true, color: NAVY })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [t(cv.headline, { bold: true, size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [t(cv.contact, { size: 19, color: GREY })] }),
];
if (cv.links && cv.links.length) {
  const ch = [];
  cv.links.forEach((u, i) => { if (i) ch.push(new TextRun({ text: ' | ', font: F, size: 19, color: GREY })); ch.push(link(u)); });
  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: ch }));
}
kids.push(H('Professional Summary'), P(cv.summary));
if (cv.competencies) kids.push(H('Core Competencies'), compTable(cv.competencies));
if (cv.achievements) { kids.push(H('Key Achievements')); cv.achievements.forEach(a => kids.push(B(a))); }
kids.push(H('Professional Experience'));
for (const r of cv.experience) {
  kids.push(new Paragraph({ spacing: { before: 120, after: 0 }, keepNext: true,
    children: [t(`${r.title} | ${r.org}`, { bold: true }), t(`  |  ${r.location}  |  ${r.dates}`)] }));
  if (r.intro) kids.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 40 }, keepNext: true, children: [t(r.intro, { color: GREY, size: 20 })] }));
  r.bullets.forEach(b => kids.push(B(b)));
}
const list = (title, items) => { if (items && items.length) { kids.push(H(title)); items.forEach(i => kids.push(B(i))); } };
list('Education', cv.education);
list('Certifications', cv.certifications);
if (cv.skills) { kids.push(H('Technical Skills')); for (const [k, v] of Object.entries(cv.skills)) kids.push(P([t(k + ': ', { bold: true }), t(v)])); }
list('Publications', cv.publications);
list('Projects', cv.projects);

const doc = new Document({
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
    style: { run: { font: F }, paragraph: { indent: { left: 284, hanging: 284 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1020, bottom: 1020, left: 1020, right: 1020 } } }, children: kids }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(outPath, b); console.log('Wrote', outPath); });
