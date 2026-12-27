// Builds the downloadable files for the free tools into assets/tools/ from the same content the pages use (src/lib/tools.js):
//   ai-visibility-pack.pdf, ai-visibility-tracker.csv, wealth-website-scorecard.pdf, page previews of both PDFs and three share images.
// The page previews need pdftoppm (poppler); without it they are skipped and the existing ones are kept.
// The outputs are committed, so Vercel never runs this. Re-run it after editing src/lib/tools.js:
//   CHROME=/path/to/chrome FONT_DIR=/path/to/woff2 node scripts/build-tool-downloads.mjs
// FONT_DIR is optional (hedvig-letters-serif-latin-400-normal.woff2 and geist-latin-wght-normal.woff2); without it the fonts load from Google Fonts.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { aiCheck, promptGroups, engines, grader, sources, TOOLS_UPDATED } from '../src/lib/tools.js';
import { logoDefs, logo } from '../src/lib/studio.js';

const chrome = process.env.CHROME || '/usr/bin/google-chrome';
const out = path.resolve('assets/tools');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tool-downloads-'));
fs.mkdirSync(out, { recursive: true });
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const date = new Date(TOOLS_UPDATED + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const fontDir = process.env.FONT_DIR;
const fonts = fontDir
  ? `@font-face{font-family:"Hedvig Letters Serif";src:url("${pathToFileURL(path.join(fontDir, 'hedvig-letters-serif-latin-400-normal.woff2'))}") format("woff2");font-weight:400}
     @font-face{font-family:"Geist";src:url("${pathToFileURL(path.join(fontDir, 'geist-latin-wght-normal.woff2'))}") format("woff2");font-weight:100 900}`
  : '@import url("https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif:opsz@12..24&family=Geist:wght@400;500&display=swap");';
const mark = `${logoDefs}<span class="mark">${logo}</span>`;

const css = `${fonts}
@page{size:Letter;margin:16mm 16mm 18mm}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 10.5pt/1.5 "Geist",Arial,sans-serif;color:#202020}
h1,h2,h3{font-family:"Hedvig Letters Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;margin:0}
p{margin:0}
.mark{display:block;width:34mm;color:#141412}.mark svg{display:block;width:100%;height:auto}
.cover{height:238mm;display:flex;flex-direction:column;break-after:page}
.cover h1{margin-top:auto;font-size:52pt;line-height:1.02}
.cover .deck{margin-top:8mm;max-width:130mm;font-size:14pt;line-height:1.45;color:#62645D}
.cover .meta{margin-top:14mm;padding-top:5mm;border-top:.3mm solid #202020;display:flex;justify-content:space-between;font-size:9.5pt;color:#62645D}
.cover .blue{color:#2340E0}
h2{font-size:24pt;line-height:1.1;margin:0 0 3mm}
.lede{max-width:150mm;color:#62645D;font-size:11pt;margin-bottom:6mm}
.page{break-before:page}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin:0 0 8mm;padding:0;list-style:none;counter-reset:s}
.steps li{counter-increment:s;padding:4mm;border:.25mm solid #d9d9d2;font-size:9.5pt;color:#62645D}
.steps li::before{content:counter(s) ". ";color:#62645D}.steps b{font-weight:500;color:#202020}
h3{font-size:15pt;margin:7mm 0 1mm;break-after:avoid}
h3+.note{color:#62645D;font-size:9.5pt;margin-bottom:2mm;break-after:avoid}
.q{display:grid;grid-template-columns:1fr auto;gap:2mm 6mm;padding:3.5mm 0;border-top:.25mm solid #d9d9d2;break-inside:avoid}
.q .text{font-weight:500;font-size:10.5pt;line-height:1.4}
.q .why,.q .fix{grid-column:1;font-size:9.5pt;line-height:1.45;color:#62645D}
.q .fix b{font-weight:500;color:#202020}
.boxes{grid-row:1 / span 3;grid-column:2;display:flex;gap:3mm;align-items:flex-start;font-size:8.5pt;color:#62645D;white-space:nowrap}
.boxes span::before{content:"";display:inline-block;width:3.6mm;height:3.6mm;margin-right:1.2mm;border:.3mm solid #202020;vertical-align:-0.7mm}
.pts{font-size:8.5pt;color:#2340E0}
.prompt{display:grid;grid-template-columns:1fr auto;gap:1.5mm 6mm;padding:3mm 0;border-top:.25mm solid #d9d9d2;break-inside:avoid}
.prompt .text{font-size:10.5pt;line-height:1.4}
.prompt .line{grid-column:1;font-size:8.5pt;color:#62645D;border-bottom:.25mm solid #b9b9b2;padding-bottom:3.5mm}
.prompt .boxes{grid-row:1 / span 2}
.score{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin:6mm 0}
.score div{padding:4mm;border:.25mm solid #d9d9d2;font-size:9.5pt;color:#62645D}
.score b{display:block;font-family:"Hedvig Letters Serif",Georgia,serif;font-weight:400;font-size:13pt;color:#202020;margin-bottom:1mm}
.score i{font-style:normal;color:#2340E0}
table{width:100%;border-collapse:collapse;margin:4mm 0 6mm;font-size:10pt}
th,td{text-align:left;padding:2.6mm 2mm;border-bottom:.25mm solid #d9d9d2;font-weight:400}
th{font-weight:500}td.n,th.n{text-align:right;width:28mm}
.cta{margin-top:8mm;padding:6mm;background:#2340E0;color:#fff;break-inside:avoid}
.cta h3{margin:0 0 2mm;font-size:17pt;color:#fff}.cta p{font-size:10.5pt;color:#fff;max-width:140mm}
.small{margin-top:6mm;font-size:8.5pt;line-height:1.5;color:#62645D}
.url{color:#2340E0}`;

const shell = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>${body}</body></html>`;
const cover = (title, deck, url) => `<section class="cover">${mark}<h1>${esc(title)}</h1><p class="deck">${esc(deck)}</p><div class="meta"><span>By Shubham Shinde, Studio Shubham</span><span>Updated ${date}</span><span class="blue">${url}</span></div></section>`;
const closing = (heading, text) => `<div class="cta"><h3>${esc(heading)}</h3><p>${esc(text)}</p></div>`;

// ---------- AI Visibility Pack ----------
let n = 0;
const aiQuestions = aiCheck.groups.map((group) => `<h3>${esc(group.name)}</h3><p class="note">${esc(group.lead)}</p>` + group.questions.map((item) => `<div class="q"><p class="text">${++n}. ${esc(item.q)}</p><div class="boxes"><span>Yes</span><span>Partly</span><span>No</span></div><p class="why">${esc(item.why)}</p><p class="fix"><b>Fix:</b> ${esc(item.fix)}</p></div>`).join('')).join('');
let p = 0;
const promptPages = promptGroups.map((group) => `<h3>${esc(group.name)}</h3><p class="note">${esc(group.note)}</p>` + group.prompts.map((text) => `<div class="prompt"><p class="text">${++p}. ${esc(text)}</p><div class="boxes">${engines.map((engine) => `<span>${esc(engine)}</span>`).join('')}</div><p class="line">Who was named instead?</p></div>`).join('')).join('');
const aiHtml = shell('AI Visibility Pack', `
${cover('AI Visibility Pack', 'A 15-question self-check and 25 copy-paste prompts for wealth managers, RIAs and advisory firms. See whether ChatGPT, Gemini, Perplexity and Google AI Overviews can understand your firm and recommend it.', 'studioshubham.com/tools')}
<section><h2>How to use this pack</h2>
<p class="lede">On 28 October 2026 the PR firm Gregory published a study of 8,389 AI answers to 248 questions about hiring a financial adviser. Of the 100 firms on CNBC’s 2026 Financial Advisor 100 list, 84 were never named. This pack helps you find out where your firm stands.</p>
<ol class="steps"><li><b>Score your readiness.</b> Answer the 15 questions for your public website as it is today.</li><li><b>Run the prompts.</b> Fill in the brackets and paste each one into a fresh chat in every tool.</li><li><b>Log who is named.</b> Tick a tool if it named your firm. Note who was named instead.</li></ol>
<h2>The 15-question self-check</h2>
<p class="lede">“Yes” scores 2, “Partly” 1 and “No” 0. Add them up, divide by 30 and multiply by 100. Or let the interactive version do the sums: <span class="url">studioshubham.com/tools/ai-visibility-check/interactive</span></p>
<div class="score">${aiCheck.bands.map((band, index) => `<div><b>${esc(band.name)}</b><i>${index === 0 ? band.min + ' to 100' : band.min + ' to ' + (aiCheck.bands[index - 1].min - 1)}</i></div>`).join('')}</div>
${aiQuestions}</section>
<section class="page"><h2>The 25 prompts</h2>
<p class="lede">Replace the brackets with your details, for example “best fee-only advisor for physicians in Austin”. Run each prompt signed out if you can. Tick a box when that tool names your firm.</p>
${promptPages}
${closing('Want me to run these for you?', 'I’ll run the key prompts for your firm and email you screenshots of who gets named, free. Ask at studioshubham.com/tools/ai-visibility-check or write to shubhamshinde52@gmail.com.')}
<p class="small">Source: ${esc(sources.gregory.label)}. This is a marketing and design check, not compliance advice. A high score shows readiness; nobody can guarantee a mention in an AI answer. © Shubham Shinde, studioshubham.com</p></section>`);

// ---------- Wealth Website Scorecard ----------
let g = 0;
const graderQuestions = grader.groups.map((group) => `<h3>${esc(group.name)}</h3><p class="note">${esc(group.lead)} ${group.points} points for each “yes”.</p>` + group.questions.map((item) => `<div class="q"><p class="text">${++g}. ${esc(item.q)}</p><div class="boxes"><span>Yes</span><span>No</span></div><p class="why">${esc(item.why)}</p><p class="fix"><b>Fix:</b> ${esc(item.fix)}${item.daulat ? ' ' + esc(item.daulat) : ''}</p></div>`).join('')).join('');
const graderHtml = shell('Wealth Website Scorecard', `
${cover('Wealth Website Scorecard', 'Twelve yes-or-no questions that score a wealth management or RIA website out of 100, with a fix for every gap. Print it, and answer it as a stranger would see your site.', 'studioshubham.com/tools')}
<section><h2>Five pillars, 100 points</h2>
<p class="lede">Open your website on a phone and be strict: if you have to think about it, the answer is “No”. Each “yes” earns the points shown. Or let the interactive version add it up: <span class="url">studioshubham.com/tools/wealth-website-grader/interactive</span></p>
<table><tr><th>Pillar</th><th>What it checks</th><th class="n">Points</th><th class="n">Your score</th></tr>${grader.groups.map((group) => `<tr><td>${esc(group.name)}</td><td>${esc(group.lead)}</td><td class="n">${group.points * group.questions.length}</td><td class="n"></td></tr>`).join('')}<tr><th>Total</th><td></td><th class="n">100</th><td class="n"></td></tr></table>
<div class="score">${grader.bands.map((band, index) => `<div><b>${esc(band.name)}</b><i>${index === 0 ? band.min + ' to 100' : band.min + ' to ' + (grader.bands[index - 1].min - 1)}</i></div>`).join('')}</div>
<h2>The twelve questions</h2>
${graderQuestions}
${closing('Want a second pair of eyes?', 'I’ll look at your site myself and email you annotated notes on the pages that matter most, free. Ask at studioshubham.com/tools/wealth-website-grader or write to shubhamshinde52@gmail.com.')}
<p class="small">Daulat is a wealth-management firm whose website I designed. In the three months after its June launch, compared with the three months before, the firm had 15% more site visits and form submissions. The compliance pillar checks whether disclosures are easy to find, not whether they are correct; confirm what applies to your firm with whoever handles compliance. © Shubham Shinde, studioshubham.com</p></section>`);

// ---------- Tracking sheet ----------
const cell = (value) => '"' + String(value).replace(/"/g, '""') + '"';
let row = 0;
const csv = [['#', 'Group', 'Prompt', ...engines.map((engine) => engine + ' (named? Y/N)'), 'Who was named instead', 'Sources cited', 'Date run']]
  .concat(promptGroups.flatMap((group) => group.prompts.map((text) => [++row, group.name, text, ...engines.map(() => ''), '', '', ''])))
  .map((cells) => cells.map(cell).join(',')).join('\r\n');
fs.writeFileSync(path.join(out, 'ai-visibility-tracker.csv'), '\ufeff' + csv + '\r\n');

// ---------- Share images (1200 x 630) ----------
const og = (title, line) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
html,body{margin:0}body{width:1200px;height:630px;background:#FAFAF7;color:#202020;font-family:"Geist",Arial,sans-serif;display:flex;flex-direction:column;padding:64px 72px;box-sizing:border-box}
.mark{display:block;width:150px;color:#141412}.mark svg{display:block;width:100%;height:auto}
h1{margin:auto 0 0;font:400 92px/1.02 "Hedvig Letters Serif",Georgia,serif;letter-spacing:-.025em;max-width:1000px;text-wrap:balance}
p{margin:28px 0 0;font-size:28px;line-height:1.35;color:#62645D;max-width:900px}
i{position:absolute;right:72px;top:64px;padding:14px 22px;background:#2340E0;color:#fff;font-style:normal;font-size:22px;font-weight:500}
</style></head><body>${mark}<i>Free download</i><h1>${esc(title)}</h1><p>${esc(line)}</p></body></html>`;
const shots = {
  'og-tools': og('Free tools for advisory firms.', 'An AI visibility pack and a website scorecard for wealth managers and RIAs.'),
  'og-ai-visibility': og('AI is naming advisors. Is it naming you?', 'A free 15-question self-check and 25 prompts for advisory firms.'),
  'og-website-grader': og('Is your website turning prospects away?', 'A free scorecard: twelve questions, a score out of 100, a fix for every gap.'),
};

const run = (args) => execFileSync(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=4000', ...args], { stdio: 'ignore' });
for (const [name, html] of [['ai-visibility-pack', aiHtml], ['wealth-website-scorecard', graderHtml]]) {
  const file = path.join(tmp, name + '.html');
  fs.writeFileSync(file, html);
  run(['--no-pdf-header-footer', `--print-to-pdf=${path.join(out, name + '.pdf')}`, pathToFileURL(file).href]);
}
for (const [name, html] of Object.entries(shots)) {
  const file = path.join(tmp, name + '.html');
  fs.writeFileSync(file, html);
  run(['--window-size=1200,630', `--screenshot=${path.join(out, name + '.png')}`, pathToFileURL(file).href]);
}
// Page previews for the sales pages: [pdf, page, output name]
try {
  for (const [pdf, pageNumber, name] of [['ai-visibility-pack', 1, 'preview-ai-1'], ['ai-visibility-pack', 2, 'preview-ai-2'], ['ai-visibility-pack', 6, 'preview-ai-3'], ['wealth-website-scorecard', 1, 'preview-scorecard-1'], ['wealth-website-scorecard', 2, 'preview-scorecard-2'], ['wealth-website-scorecard', 3, 'preview-scorecard-3']]) {
    execFileSync('pdftoppm', ['-jpeg', '-jpegopt', 'quality=82', '-r', '92', '-f', String(pageNumber), '-l', String(pageNumber), '-singlefile', path.join(out, pdf + '.pdf'), path.join(out, name)], { stdio: 'ignore' });
  }
} catch (error) { console.warn('Skipped page previews (pdftoppm not found).'); }
console.log('Wrote', fs.readdirSync(out).join(', '));
