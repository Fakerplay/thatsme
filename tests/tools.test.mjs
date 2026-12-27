import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { aiCheck, aiAnswers, aiFaq, grader, graderAnswers, graderFaq, promptGroups, allPrompts, aiMax, graderMax, tools, aiPitch, graderPitch, aiSamples, graderSamples, samplePrompts } from '../src/lib/tools.js';

const words = (text) => text.trim().split(/\s+/).length;
function helpers() {
  const context = {};
  vm.runInNewContext(fs.readFileSync('assets/tools.js', 'utf8'), context);
  return context.StudioTools;
}

test('the tools keep their promised shape: 15 questions, 25 prompts, 12 questions worth 100', () => {
  assert.equal(aiCheck.groups.flatMap((g) => g.questions).length, 15);
  assert.equal(aiMax, 30);
  assert.equal(allPrompts.length, 25);
  assert.equal(new Set(allPrompts).size, 25);
  assert.equal(promptGroups.length, 5);
  assert.equal(grader.groups.flatMap((g) => g.questions).length, 12);
  assert.equal(grader.groups.length, 5);
  assert.equal(graderMax, 100);
  for (const item of [...aiCheck.groups, ...grader.groups].flatMap((g) => g.questions)) assert.ok(item.q && item.why && item.fix);
  assert.equal(tools.length, 2);
});

test('each buyer question opens with a 40 to 60 word answer, and no FAQ question repeats', () => {
  for (const item of [...aiAnswers, ...graderAnswers]) assert.ok(words(item.answer) >= 40 && words(item.answer) <= 60, `${item.question}: ${words(item.answer)} words`);
  for (const set of [[...aiAnswers, ...aiFaq], [...graderAnswers, ...graderFaq]]) assert.equal(new Set(set.map((i) => i.question)).size, set.length);
});

test('prompts only use the four placeholders the page can fill in', () => {
  for (const prompt of allPrompts) for (const [, key] of prompt.matchAll(/\[([^\]]+)\]/g)) assert.ok(['your firm', 'client type', 'city', 'competitor'].includes(key), prompt);
});

test('the sales pages tease three real questions and prompts, never the whole set', () => {
  const { sample } = helpers();
  assert.equal(aiSamples.length, 3);
  assert.equal(graderSamples.length, 3);
  assert.equal(samplePrompts.length, 3);
  for (const item of [...aiSamples, ...graderSamples]) assert.ok(item.q && item.why && item.n > 0);
  for (const prompt of samplePrompts) assert.ok(allPrompts.includes(prompt.text));
  for (const pitch of [aiPitch, graderPitch]) { assert.equal(pitch.cards.length, 3); assert.equal(pitch.inside.length, 4); }
  const gaps = sample([{ n: 1, value: 'yes' }, { n: 2, value: 'no' }, { n: 5, value: 'partly' }], 15, 'pack');
  assert.equal(gaps.yes, 1);
  assert.match(gaps.text, /^2 of these 3 need work\..*other 12 questions.*pack\.$/);
  assert.equal(gaps.summary, '1 of 3 yes (Q1 yes, Q2 no, Q5 partly)');
  assert.match(sample([{ n: 1, value: 'yes' }, { n: 3, value: 'no' }, { n: 7, value: 'yes' }], 12, 'scorecard').text, /^1 of these 3 needs work\./);
  assert.match(sample([{ n: 1, value: 'yes' }, { n: 3, value: 'yes' }, { n: 7, value: 'yes' }], 12, 'scorecard').text, /^All 3 in place\..*other 9 questions/);
});

test('scoring: scaled to 100, per group, and only complete when every question is answered', () => {
  const { score, band } = helpers();
  const ai = (points) => points.map((p, i) => ({ points: p, max: 2, group: 'g' + Math.floor(i / 3) }));
  assert.equal(score(ai(Array(15).fill(2))).score, 100);
  assert.equal(score(ai(Array(15).fill(0))).score, 0);
  const mixed = score(ai([2, 1, 0, 2, 2, 1, 0, 0, 2, 1, 2, 0, 1, 0, 0]));
  assert.equal(mixed.score, 47);
  assert.equal(mixed.complete, true);
  assert.equal(mixed.groups.g0.score, 50);
  const partial = score(ai([2, null, 0, ...Array(12).fill(null)]));
  assert.equal(partial.complete, false);
  assert.equal(partial.answered, 2);
  const weights = grader.groups.flatMap((g) => g.questions.map(() => ({ points: g.points, max: g.points, group: g.id })));
  assert.equal(score(weights).score, 100);
  assert.equal(band(aiCheck.bands, 100).name, aiCheck.bands[0].name);
  assert.equal(band(aiCheck.bands, 47).name, aiCheck.bands[1].name);
  assert.equal(band(grader.bands, 0).name, grader.bands[2].name);
});

test('prompt fill-in leaves empty placeholders alone, and the log exports safe CSV', () => {
  const { fill, csv } = helpers();
  assert.equal(fill('Best advisor for [client type] in [city]?', { client: 'physicians', city: ' Austin ' }), 'Best advisor for physicians in Austin?');
  assert.equal(fill('Compare [your firm] and [competitor].', { firm: 'Northfield' }), 'Compare Northfield and [competitor].');
  assert.equal(csv([['a', 'He said "hi", twice'], [1, null]]), '"a","He said ""hi"", twice"\r\n"1",""');
});

test('a download request counts as a lead only after the form provider confirms it', async () => {
  const events = [];
  const handlers = {};
  const node = (extra = {}) => ({ textContent: '', dataset: {}, hidden: true, value: '', querySelector: () => node(), querySelectorAll: () => [], addEventListener() {}, getAttribute: () => null, click() {}, ...extra });
  const files = node();
  const status = node();
  const button = node({ disabled: false, querySelector: () => node({ textContent: 'Send' }) });
  const form = node({
    action: 'https://formsubmit.co/test', getAttribute: () => 'quiz',
    querySelector: (q) => q.startsWith('button') ? button : q === '.sr-form-status' ? status : q === '[data-downloads]' ? files : node(),
    addEventListener: (name, fn) => { handlers[name] = fn; },
  });
  let honey = '', reply = {};
  const window = {
    document: { querySelectorAll: (q) => (q === '[data-lead]' ? [form] : []), addEventListener() {}, dispatchEvent: (e) => events.push(e.type) },
    location: { search: '?sent=1' }, FormData: class { get() { return honey; } }, fetch: async () => ({ ok: true, json: async () => reply }),
    URLSearchParams, Event, CustomEvent: Event, setTimeout,
  };
  vm.runInNewContext(fs.readFileSync('assets/tools.js', 'utf8'), { window, URLSearchParams, Event, FormData: window.FormData });
  assert.equal(files.hidden, false, 'the return link after a plain POST shows the files');
  assert.deepEqual(events, [], 'but it never counts as a lead');
  for (const [body, trap] of [[{}, ''], [{ success: 'false' }, ''], [{ success: true }, 'spam'], [{ success: 'true' }, '']]) {
    reply = body; honey = trap; button.disabled = false;
    handlers.submit({ preventDefault() {} });
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.deepEqual(events, ['portfolio:lead']);
});
