// Free tools under /tools/: the three-question taster and download form on the sales pages, and scoring, the prompt pack
// and its log on the interactive versions.
// Everything runs in the browser. Answers and the log are kept in localStorage only; nothing is sent unless the form is submitted.
(function (root) {
  'use strict';

  // ----- Pure helpers (also used by tests/tools.test.mjs) -----
  // answers: [{points, max, group}] where points is null until answered.
  function score(answers) {
    var total = 0, max = 0, answered = 0, groups = {};
    answers.forEach(function (a) {
      max += a.max;
      var g = groups[a.group] || (groups[a.group] = { points: 0, max: 0, answered: 0, count: 0 });
      g.max += a.max; g.count += 1;
      if (a.points !== null && a.points !== undefined) { total += a.points; answered += 1; g.points += a.points; g.answered += 1; }
    });
    Object.keys(groups).forEach(function (key) { groups[key].score = groups[key].max ? Math.round(groups[key].points / groups[key].max * 100) : 0; });
    return { score: max ? Math.round(total / max * 100) : 0, answered: answered, count: answers.length, complete: answered === answers.length, groups: groups };
  }
  function band(bands, value) {
    for (var i = 0; i < bands.length; i++) if (value >= bands[i].min) return bands[i];
    return bands[bands.length - 1];
  }
  // Replace [your firm], [client type], [city] and [competitor] with what the visitor typed; untouched if empty.
  function fill(template, values) {
    var map = { 'your firm': values.firm, 'client type': values.client, 'city': values.city, 'competitor': values.competitor };
    return template.replace(/\[([^\]]+)\]/g, function (whole, key) { var v = (map[key] || '').trim(); return v || whole; });
  }
  function csv(rows) {
    return rows.map(function (row) { return row.map(function (cell) { return '"' + String(cell === undefined || cell === null ? '' : cell).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
  }
  // answers: [{n, value: 'yes' | 'partly' | 'no'}] for the sample questions; total is the size of the full check.
  function sample(answers, total, noun) {
    var yes = answers.filter(function (a) { return a.value === 'yes'; }).length;
    var rest = total - answers.length;
    var count = answers.length;
    var text = yes === count
      ? 'All ' + count + ' in place. Good start. The other ' + rest + ' questions go further, and they’re in the ' + noun + '.'
      : (count - yes) + ' of these ' + count + (count - yes === 1 ? ' needs' : ' need') + ' work. The fix for each, and the other ' + rest + ' questions, are in the ' + noun + '.';
    return { yes: yes, text: text, summary: yes + ' of ' + count + ' yes (' + answers.map(function (a) { return 'Q' + a.n + ' ' + a.value; }).join(', ') + ')' };
  }
  root.StudioTools = { score: score, band: band, fill: fill, csv: csv, sample: sample };
  if (!root.document) return;

  var doc = root.document;
  var store = {
    get: function (key, fallback) { try { var raw = root.localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; } },
    set: function (key, value) { try { root.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} },
    remove: function (key) { try { root.localStorage.removeItem(key); } catch (e) {} }
  };
  function each(scope, selector, fn) { Array.prototype.forEach.call(scope.querySelectorAll(selector), fn); }
  var latest = {}; // taster id -> how the sample questions were answered, sent with a download request
  function copyText(text, button) {
    var label = button.textContent;
    var done = function () { button.textContent = 'Copied'; setTimeout(function () { button.textContent = label; }, 1600); };
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(text).then(done, function () {});
    else { var area = doc.createElement('textarea'); area.value = text; doc.body.appendChild(area); area.select(); try { doc.execCommand('copy'); done(); } catch (e) {} doc.body.removeChild(area); }
  }

  // ----- Taster: three sample questions on the sales page -----
  each(doc, '[data-taster]', function (taster) {
    var id = taster.getAttribute('data-taster');
    var items = taster.querySelectorAll('[data-sample]');
    var text = taster.querySelector('[data-taster-text]');
    var total = Number(taster.getAttribute('data-total'));
    var noun = taster.getAttribute('data-noun');
    taster.addEventListener('change', function () {
      var answers = Array.prototype.map.call(items, function (item) { var checked = item.querySelector('input:checked'); item.classList.toggle('is-answered', !!checked); return { n: item.getAttribute('data-sample'), value: checked ? checked.value : null }; });
      if (answers.some(function (a) { return a.value === null; })) return;
      var out = sample(answers, total, noun);
      text.textContent = out.text;
      taster.classList.add('is-done');
      latest[id] = out.summary;
    });
  });
  each(doc, '[data-copy-sample]', function (button) { button.addEventListener('click', function () { copyText(button.getAttribute('data-copy-sample'), button); }); });

  // ----- Quiz -----
  each(doc, '[data-quiz]', function (quiz) {
    var id = quiz.getAttribute('data-quiz');
    var key = 'studio-tools:' + id;
    var bands = JSON.parse(quiz.getAttribute('data-bands'));
    var items = quiz.querySelectorAll('[data-q]');
    var saved = store.get(key, {});
    var result = quiz.querySelector('[data-result]');
    var label = quiz.querySelector('[data-label]');

    each(quiz, '[data-q]', function (item) {
      var n = item.getAttribute('data-q');
      if (saved[n] !== undefined) { var input = item.querySelector('input[value="' + saved[n] + '"]'); if (input) input.checked = true; }
    });
    if (label && saved.label) label.value = saved.label;

    function read() {
      return Array.prototype.map.call(items, function (item) {
        var checked = item.querySelector('input:checked');
        return { n: item.getAttribute('data-q'), el: item, points: checked ? Number(checked.value) : null, max: Number(item.getAttribute('data-max')), group: item.getAttribute('data-group') };
      });
    }
    function render(scrollWhenDone) {
      var answers = read();
      var out = score(answers);
      var state = {};
      answers.forEach(function (a) {
        if (a.points !== null) state[a.n] = a.points;
        a.el.classList.toggle('is-answered', a.points !== null);
        a.el.classList.toggle('is-gap', a.points !== null && a.points < a.max);
        var fix = a.el.querySelector('details');
        if (fix && a.points !== null) fix.open = a.points < a.max;
      });
      if (label && label.value.trim()) state.label = label.value.trim();
      store.set(key, state);

      result.querySelector('[data-answered]').textContent = out.answered;
      result.classList.toggle('is-complete', out.complete);
      result.querySelector('[data-score]').textContent = out.complete ? out.score : '–';
      var current = band(bands, out.score);
      result.querySelector('[data-band]').textContent = out.complete ? current.name : (out.answered ? 'Keep going: ' + (out.count - out.answered) + ' to answer.' : 'Answer every question to see your score.');
      result.querySelector('[data-band-text]').textContent = out.complete ? current.text : '';
      each(result, '[data-bar]', function (row) {
        var g = out.groups[row.getAttribute('data-bar')];
        var done = g && g.answered === g.count;
        row.querySelector('i').style.setProperty('--tl-w', (done ? g.score : 0) + '%');
        row.querySelector('[data-bar-score]').textContent = done ? g.score : '–';
      });
      var fixes = result.querySelector('[data-fixes]');
      var list = fixes.querySelector('ol');
      list.innerHTML = '';
      var gaps = answers.filter(function (a) { return a.points !== null && a.points < a.max; }).sort(function (a, b) { return (b.max - b.points) - (a.max - a.points); });
      gaps.slice(0, 3).forEach(function (a) {
        var li = doc.createElement('li');
        var link = doc.createElement('a');
        link.href = '#' + a.el.id; link.textContent = a.el.querySelector('.tl-qtext').textContent;
        li.appendChild(link); list.appendChild(li);
      });
      fixes.hidden = !out.complete || !gaps.length;
      var clean = result.querySelector('[data-clean]');
      if (clean) clean.hidden = !(out.complete && !gaps.length);
      if (scrollWhenDone && out.complete && root.matchMedia && root.matchMedia('(max-width: 1000px)').matches) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    quiz.addEventListener('change', function (e) { if (e.target.type === 'radio') render(true); });
    if (label) label.addEventListener('input', function () { render(false); });
    each(quiz, '[data-reset]', function (button) { button.addEventListener('click', function () { each(quiz, 'input:checked', function (input) { input.checked = false; }); each(quiz, 'details', function (d) { d.open = false; }); if (label) label.value = ''; store.remove(key); render(false); quiz.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
    each(quiz, '[data-print]', function (button) { button.addEventListener('click', function () { root.print(); }); });
    render(false);
  });

  // ----- Prompt pack and log -----
  each(doc, '[data-pack]', function (pack) {
    var key = 'studio-tools:prompt-log';
    var saved = store.get(key, { fields: {}, log: {}, named: {} });
    saved.fields = saved.fields || {}; saved.log = saved.log || {}; saved.named = saved.named || {};
    var states = ['', 'named', 'missing'];
    var words = { '': 'not logged', named: 'named your firm', missing: 'did not name your firm' };

    function values() { var v = {}; each(pack, '[data-fill]', function (input) { v[input.getAttribute('data-fill')] = input.value; }); return v; }
    function paint() {
      var v = values(); var named = 0, logged = 0;
      each(pack, '[data-prompt]', function (item) {
        var text = item.querySelector('[data-template]');
        text.textContent = fill(text.getAttribute('data-template'), v);
        each(item, '[data-engine]', function (button) {
          var state = (saved.log[item.getAttribute('data-prompt')] || {})[button.getAttribute('data-engine')] || '';
          button.setAttribute('data-state', state);
          button.setAttribute('aria-label', button.getAttribute('data-engine') + ': ' + words[state]);
          if (state) logged += 1; if (state === 'named') named += 1;
        });
      });
      pack.querySelector('[data-named-count]').textContent = named;
      pack.querySelector('[data-logged-count]').textContent = logged;
      saved.fields = v; store.set(key, saved);
    }
    each(pack, '[data-fill]', function (input) { if (saved.fields[input.getAttribute('data-fill')]) input.value = saved.fields[input.getAttribute('data-fill')]; input.addEventListener('input', paint); });
    each(pack, '[data-prompt]', function (item) {
      var n = item.getAttribute('data-prompt');
      var note = item.querySelector('[data-named]');
      if (saved.named[n]) note.value = saved.named[n];
      note.addEventListener('input', function () { saved.named[n] = note.value; store.set(key, saved); });
      each(item, '[data-engine]', function (button) {
        button.addEventListener('click', function () {
          var engine = button.getAttribute('data-engine');
          var row = saved.log[n] || (saved.log[n] = {});
          row[engine] = states[(states.indexOf(row[engine] || '') + 1) % states.length];
          paint();
        });
      });
      var copy = item.querySelector('[data-copy]');
      copy.addEventListener('click', function () { copyText(item.querySelector('[data-template]').textContent, copy); });
    });
    pack.querySelector('[data-export]').addEventListener('click', function () {
      var engines = []; each(pack.querySelector('[data-prompt]'), '[data-engine]', function (b) { engines.push(b.getAttribute('data-engine')); });
      var rows = [['#', 'Prompt'].concat(engines).concat(['Who was named instead', 'Date'])];
      var today = new Date().toISOString().slice(0, 10);
      each(pack, '[data-prompt]', function (item) {
        var n = item.getAttribute('data-prompt'); var row = saved.log[n] || {};
        rows.push([n, item.querySelector('[data-template]').textContent].concat(engines.map(function (e) { return row[e] === 'named' ? 'Named' : row[e] === 'missing' ? 'Not named' : ''; })).concat([saved.named[n] || '', today]));
      });
      var link = doc.createElement('a');
      link.href = URL.createObjectURL(new Blob(['\ufeff' + csv(rows)], { type: 'text/csv;charset=utf-8' }));
      link.download = 'ai-visibility-log-' + today + '.csv';
      doc.body.appendChild(link); link.click(); doc.body.removeChild(link);
    });
    pack.querySelector('[data-clear]').addEventListener('click', function () { saved.log = {}; saved.named = {}; each(pack, '[data-named]', function (input) { input.value = ''; }); paint(); });
    paint();
  });

  // ----- Download form: sends the request by email, then shows the files -----
  each(doc, '[data-lead]', function (form) {
    var status = form.querySelector('.sr-form-status');
    var button = form.querySelector('button[type=submit]');
    var text = button.querySelector('.btn-label');
    var idle = text.textContent;
    var files = form.querySelector('[data-downloads]');
    var quizId = form.getAttribute('data-lead');
    function reveal(start) {
      files.hidden = false;
      status.textContent = 'Thanks. Your files are below, and I’ll be in touch by email.'; status.dataset.state = 'ok';
      if (start) { var first = files.querySelector('a[download]'); if (first) first.click(); }
    }
    function sync() { form.querySelector('[name=sample]').value = latest[quizId] || 'not answered'; }
    if (new URLSearchParams(root.location.search).get('sent')) reveal(false);
    form.addEventListener('submit', function (event) {
      sync();
      if (!root.fetch || !root.FormData) return; // plain POST still works
      event.preventDefault();
      if (button.disabled) return;
      var data = new FormData(form);
      button.disabled = true; text.textContent = 'Sending…'; status.textContent = ''; delete status.dataset.state;
      root.fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: data })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (body) { if (!res.ok || String(body.success) !== 'true') throw new Error('failed'); }); })
        .then(function () {
          if (!data.get('_honey')) doc.dispatchEvent(new Event('portfolio:lead'));
          button.disabled = false; text.textContent = idle; reveal(true);
        })
        .catch(function () {
          button.disabled = false; text.textContent = idle; status.dataset.state = 'error';
          status.innerHTML = 'That didn’t send. Please try again, or email <a href="mailto:shubhamshinde52@gmail.com">shubhamshinde52@gmail.com</a> and I’ll send the files.';
        });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
