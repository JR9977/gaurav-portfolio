import fs from 'node:fs';

const raw = fs.readFileSync('css/main.css', 'utf8');
const lines = raw.split(/\r?\n/);

const pPrint1Start = lines.findIndex(l => l.trim() === '@page {');
const pPortStart = lines.findIndex(l => l.startsWith('html[data-theme="portfolio"]'));
const pDosStart = lines.findIndex(l => l.startsWith('html[data-theme="dossier"]'));
const pPrint2Start = lines.findIndex((l, i) => i > pDosStart && l.trim() === '@media print {');

const screenParts = [];
if (pPrint1Start !== -1 && pDosStart !== -1) {
  screenParts.push(lines.slice(0, pPrint1Start).join('\n'));
  screenParts.push(lines.slice(pDosStart, pPrint2Start !== -1 ? pPrint2Start : lines.length).join('\n'));
} else if (pPrint2Start !== -1) {
  screenParts.push(lines.slice(0, pPrint2Start).join('\n'));
} else {
  screenParts.push(raw);
}

const printParts = [];
if (pPrint1Start !== -1) {
  const pPrint1End = pPortStart !== -1 ? pPortStart : pDosStart;
  printParts.push(lines.slice(pPrint1Start, pPrint1End).join('\n'));
}
if (pPrint2Start !== -1) {
  printParts.push(lines.slice(pPrint2Start).join('\n'));
}

const minifyCss = s => s
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};:,>~])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

const mainMin = minifyCss(screenParts.join('\n'));
const printMin = minifyCss(printParts.join('\n'));

fs.writeFileSync('css/main.min.css', mainMin + '\n');
fs.writeFileSync('css/print.min.css', printMin + '\n');

console.log(`Built css/main.min.css (${mainMin.length} B) and css/print.min.css (${printMin.length} B)`);
