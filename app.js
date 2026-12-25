'use strict';
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
  );
const shapes = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  link: 'M14 4h6v6m0-6L9 15m1-10H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
  search: 'M17 17l4 4M19 10.8a8.2 8.2 0 1 1-16.4 0 8.2 8.2 0 1 1 16.4 0',
  moon: 'M20.6 14.2A9 9 0 0 1 9.8 3.4 9 9 0 1 0 20.6 14.2Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  settings:
    'M3 6h10m4 0h4M3 12h2m4 0h12M3 18h12m4 0h2M17 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M9 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  home: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  cards: 'M7 7h14v13H7zM3 16V3h14M11 12h6m-6 4h3',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-9-5v5l3 2',
  review: 'M3 10a9 9 0 1 1 1.3 7M3 4v6h6m0 2.5 2.1 2.1 4-4.5',
  library: 'M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z',
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
  x: 'm6 6 12 12M6 18 18 6',
  check: 'm4 12 5 5L20 6',
  save: 'M6 3h12v18l-6-4-6 4z',
  layers: 'm2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
  1: 'M12 2 3.5 5v6c0 5 5 9 8.5 11 3.5-2 8.5-6 8.5-11V5ZM8 11l3 3 5-5',
  2: 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  3: 'm12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7m4.5-2.5 9 5',
  4: 'M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM6 16v-4h12v4m-6-4V8',
  5: 'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-1a6 5 0 0 1 10-4M14 16l2.5 2.5L22 13',
  6: 'M9 5H5v16h10M15 5h4v5M9 3h6v4H9zM17 18a4 4 0 1 1 0-8 4 4 0 1 1 0 8zm3-1 3 4M8 11h2m-2 4h2',
  7: 'M2 12h5l3-8 4 16 3-8h5',
  8: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  more: 'M4 12h1m6 0h1m6 0h1',
  folder: 'M2 6h8l2 2h10v12H2z',
  print: 'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6z',
  target: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-4 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0m-9 0h.01',
};
const icon = (n, size = 19) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${shapes[n] || shapes.arrow}"/></svg>`;
const act = (action, label, cls = 'btn', attr = '') =>
  `<button class="${cls}" data-a="${esc(action)}" ${attr}>${label}</button>`;
const ib = (a, ic, title, extra = '') =>
  act(a, icon(ic), 'ib ' + extra, `title="${esc(title)}" aria-label="${esc(title)}"`);
const go = (route, title, cls = 'btn') => `<a href="#${route}" class="${cls}">${title}</a>`;
const src = (key, label = '', cls = 'textlink') =>
  `<a class="${cls}" href="${esc(sources[key][1])}" target="_blank" rel="noopener noreferrer">${esc(label || sources[key][0])} ${icon('link', 15)}</a>`;
const showDay = (t, year = false) =>
  new Date(t).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(year ? { year: 'numeric' } : {}),
  });
const titleFor = (d, y = ed()) => domainName(+d, y);
const ed = () => (p.mode === 'auto' ? editionFor(p.date || localDay()) : Number(p.mode));
const mark = (d) => `<span class="symbol d${d}">${icon(d, 23)}</span>`;
const eyebrow = (t) => `<div class="eyebrow">${t}</div>`;
const bar = (n, t) => `<div class="bar"><div style="width:${pct(n, t)}%"></div></div>`;
const rowTitle = (t, tail = '') => `<div class="row spread"><h2>${t}</h2>${tail}</div>`;
const tag = (t) => `<span class="tag">${t}</span>`;
const notice = (t) => `<div class="notice">${t}</div>`;
const obj = (l) => `${l.id} · ${esc(l.title)}`;
const tagD = (d) => `Domain ${d} · ${weights[ed()][d - 1]}%`;
const inDomain = (list, d) => list.filter((x) => !Number(d) || x.d === Number(d));
const bank = () => available(ed());
const accuracy = (qs) => {
  const seen = qs.filter((q) => p.stats[q.id]);
  return { seen: seen.length, correct: seen.filter((q) => p.stats[q.id].ok).length };
};
const missed = (qs = pool) => qs.filter((q) => p.stats[q.id]?.ok === false);
const pending = (qs = cards) => qs.filter((q) => p.cards[q.id] && p.cards[q.id].due <= Date.now());
const readCount = (ls) => ls.filter((l) => p.read[l.id]).length;
const lessonQs = (id, version = ed()) => available(version).filter((q) => q.uid === id);
const qLabel = (n) => n + ' question' + (n === 1 ? '' : 's');
const linkStudy = (id) => go('lesson/' + id, icon('book', 16) + obj(unit[id]), 'textlink');
const size = (s) => String(s).padStart(2, '0');
const sections = [
  ['home', 'Dashboard', 'home'],
  ['learn', 'Study', 'book'],
  ['cards', 'Flashcards', 'cards'],
  ['practice', 'Practice', 'bolt'],
  ['mock', 'Mock exam', 'clock'],
  ['review', 'Review', 'review'],
  ['library', 'Library', 'library'],
];
const route = () => location.hash.slice(1).split('/');
const modal = $('overlay');
let p = newProgress(),
  deck = null,
  renderingTimer = 0,
  msgTimer = 0;
// Store only identifiers so a resumed deck always uses the current explanations.
function deckState(d) {
  if (!d || d.i >= d.list.length) return null;
  return {
    i: d.i,
    list: d.list.map((q) => q.id),
    again: d.again.map((q) => q.id),
    known: d.known,
    skipped: d.skipped.map((q) => q.id),
    flipped: d.flipped,
  };
}
function restoreDeck(d) {
  const valid = (a) =>
    Array.isArray(a) &&
    a.length <= cards.length &&
    new Set(a).size === a.length &&
    a.every((k) => typeof k === 'string' && Object.hasOwn(questions, k) && questions[k].kind === 'recall');
  if (
    !d ||
    !valid(d.list) ||
    !valid(d.again) ||
    !valid(d.skipped) ||
    !Number.isInteger(d.i) ||
    d.i < 0 ||
    d.i >= d.list.length ||
    !Number.isInteger(d.known) ||
    d.known < 0 ||
    d.known + d.again.length + d.skipped.length !== d.i
  )
    return null;
  const prior = new Set(d.list.slice(0, d.i));
  if (![...d.again, ...d.skipped].every((k) => prior.delete(k))) return null;
  const mapped = (list) => list.map((id) => questions[id]);
  return {
    list: mapped(d.list),
    i: d.i,
    again: mapped(d.again),
    known: d.known,
    flipped: d.flipped === true,
    skipped: mapped(d.skipped),
  };
}
try {
  const saved = JSON.parse(localStorage.getItem(progressKey));
  if (saved?.version === 1) {
    p = { ...p, ...saved };
    separateOldBlanks(p);
    deck = restoreDeck(p.deck);
  }
} catch {
  warn();
}
function warn() {
  $('storage').textContent = 'Browser storage is unavailable. Export a backup before closing this tab.';
}
function persist() {
  p.deck = deckState(deck);
  try {
    localStorage.setItem(progressKey, JSON.stringify(p));
  } catch {
    warn();
  }
}
function toast(text) {
  $('toast').textContent = text;
  $('toast').className = 'on';
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => ($('toast').className = ''), 2600);
}
function navigate(path) {
  if (location.hash === '#' + path) render();
  else location.hash = path;
}
function setTheme() {
  document.documentElement.dataset.theme = p.theme;
}
function pageHeading(title, sub = '', tools = '') {
  return `<div class="top"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${tools}</div>`;
}
function dateButton() {
  return act(
    'date',
    icon('calendar', 17) +
      (p.date && p.mode === 'auto' ? showDay(p.date + 'T12:00', true) + ' · ' : '') +
      ed() +
      ' exam outline ' +
      icon('down', 15),
    'btn soft small',
  );
}
function header(section) {
  const nav = sections
    .map(([key, label, ic], i) =>
      go(key, icon(ic, 17) + `<span>${label}</span>`, 'nav n' + i + (section === key ? ' active' : '')),
    )
    .join('');
  $('header').innerHTML =
    `<div class="frame head">${go('home', '<img width="33" height="36" src="mark.svg" alt=""><b>CISSP</b><span>Study Hub</span>', 'brand')}<nav aria-label="Study hub">${nav}${act('more', icon('more') + 'More', 'nav mobile' + (['review', 'library', 'mock'].includes(section) ? ' active' : ''))}</nav><div class="utils">${ib('search', 'search', 'Search lessons and glossary (/)')}${ib('theme', p.theme === 'dark' ? 'sun' : 'moon', 'Toggle dark mode')}${ib('settings', 'settings', 'Study settings and backup')}</div></div>`;
  $('foot').innerHTML =
    `<div class="frame row spread"><span>Independent study aid · No ISC2 affiliation</span>${go('library', 'Sources reviewed Dec 25, 2026 ' + icon('right', 14), 'mutelink')}</div>`;
}
function dialog(title, content) {
  modal.innerHTML = `<div class="row spread"><h2 id="dt">${title}</h2>${ib('close', 'x', 'Close')}</div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function dateDialog() {
  dialog(
    'Choose your exam outline',
    `<p>ISC2 changes the exam on April 15, 2027. Use your exam date or preview either version. Your study history stays intact.</p>
 <label>Planned exam date <input type="date" id="examdate" value="${esc(p.date)}"></label>
 <label>Outline<select id="mode">${[
   ['auto', 'Automatic · exam date or today'],
   ['2024', '2024 · through April 14, 2027'],
   ['2027', '2027 · from April 15, 2027'],
 ]
   .map(([n, t]) => `<option value="${n}" ${p.mode === n ? 'selected' : ''}>${t}</option>`)
   .join('')}</select></label>
 <p id="choice"></p>${act('setdate', 'Save outline')} ${go('outline', 'Compare outlines', 'btn soft')}`,
  );
  const change = () => {
    const effective = editionFor($('examdate').value || localDay()),
      v = $('mode').value === 'auto' ? effective : Number($('mode').value);
    $('choice').textContent =
      'Using ' +
      v +
      ' weights and guidance.' +
      (v !== effective ? ' This preview differs from the date selected.' : '');
  };
  $('examdate').oninput = () => {
    $('mode').value = 'auto';
    change();
  };
  $('mode').onchange = change;
  change();
}
function preferences() {
  dialog(
    'Study settings',
    `<p>Progress, notes and saved sessions stay in this browser on this device. Use a backup to move between devices. Keep personal or confidential information out of your notes.</p><div class="stack">${dateButton()}
 ${act('export', 'Export progress', 'btn soft')}<label class="btn soft upload">Import a backup<input id="upload" type="file" accept=".json,application/json"></label>${act('reset', 'Clear this device’s progress', 'textlink danger')}</div>`,
  );
  $('upload').onchange = importBackup;
}
let imported;
async function importBackup(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.size > 4000000) throw Error();
    const t = JSON.parse(await file.text()),
      v = newProgress();
    if (t.version !== 1 || !Array.isArray(t.runs) || !t.stats || !t.cards || !t.read) throw Error();
    for (const q of pool) {
      let k = q.id,
        s = t.stats[k],
        c = t.cards[k];
      if (s && Number.isInteger(s.attempt) && Number.isInteger(s.right) && typeof s.ok === 'boolean')
        v.stats[k] = { attempt: s.attempt, right: s.right, ok: s.ok, time: Number(s.time) || 0 };
      if (c && Number.isInteger(c.level) && c.level >= 0 && c.level <= 6 && Number.isFinite(c.due))
        v.cards[k] = { level: c.level, due: c.due };
      if (t.flags?.[k]) v.flags[k] = true;
    }
    for (const l of lessons) {
      if (t.read[l.id]) v.read[l.id] = true;
      if (typeof t.notes?.[l.id] === 'string') v.notes[l.id] = t.notes[l.id].slice(0, 2000);
    }
    if (/^\d{4}-\d\d-\d\d$/.test(t.date) && Number.isFinite(Date.parse(t.date))) v.date = t.date;
    if (['auto', '2024', '2027'].includes(t.mode)) v.mode = t.mode;
    if (t.theme === 'dark') v.theme = 'dark';
    if (Object.hasOwn(unit, t.resume)) v.resume = t.resume;
    const validRun = (r) =>
      r &&
      [2024, 2027].includes(r.version) &&
      typeof r.label === 'string' &&
      Array.isArray(r.ids) &&
      r.ids.length > 0 &&
      r.ids.length <= pool.length &&
      new Set(r.ids).size === r.ids.length &&
      r.ids.every((k) => typeof k === 'string' && Object.hasOwn(questions, k)) &&
      Array.isArray(r.answers) &&
      r.answers.length <= r.ids.length &&
      r.answers.every((a) => a === null || [0, 1, 2, 3].includes(a)) &&
      Array.isArray(r.marked) &&
      r.marked.every((a) => r.ids.includes(a)) &&
      Number.isFinite(r.start) &&
      Number.isFinite(r.until) &&
      (!r.until || r.until > r.start);
    v.runs = t.runs.filter((r) => validRun(r) && Number.isFinite(r.end)).slice(0, 50);
    const a = t.active;
    if (
      validRun(a) &&
      Number.isInteger(a.pos) &&
      a.pos >= 0 &&
      a.pos < a.ids.length &&
      [null, 0, 1, 2, 3].includes(a.selected) &&
      Array.isArray(a.order) &&
      (a.answers.length === a.pos ||
        (!a.until && a.answers.length === a.pos + 1 && a.answers[a.pos] === a.selected)) &&
      a.order.length === a.ids.length &&
      a.order.every((o) => Array.isArray(o) && o.length === 4 && [0, 1, 2, 3].every((n) => o.includes(n)))
    )
      v.active = a;
    separateOldBlanks(v);
    v.deck = deckState(restoreDeck(t.deck));
    imported = v;
    dialog(
      'Replace this device’s progress?',
      `<p>This backup contains ${readCountFor(v)} completed lessons and ${v.runs.length} recent sessions. Importing replaces local progress, including any active session.</p>${act('import', 'Import and replace')} ${act('close', 'Cancel', 'btn soft')}`,
    );
  } catch {
    toast('Unable to read this backup. Choose a CISSP Study Hub JSON file.');
  }
}
const readCountFor = (v) => Object.keys(v.read).length;
function heroArt() {
  const polar = (r, a) =>
    [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r]
      .map((x) => x.toFixed(1))
      .join(',');
  const ticks = Array.from(
    { length: 120 },
    (_, i) => `M${polar(i % 15 === 0 ? 87 : i % 5 === 0 ? 93 : 98, i * 3)}L${polar(102, i * 3)}`,
  ).join(' ');
  const contours = Array.from(
    { length: 31 },
    (_, j) =>
      `<path d="M${15 + j * 9} 353q60 -116 144 -136c100 -23 ${60 + j} -146 ${169 + j} -162s84 30 170-${82 + j * 3}"/>`,
  ).join('');
  return `<svg class="art" viewBox="0 0 604 304" fill="none" aria-hidden="true"><g stroke="#81ceab" stroke-width=".8" opacity=".28">${contours}</g>
 <g transform="translate(390,151)"><circle r="128" stroke="#a1dfbf" stroke-dasharray="1 7" opacity=".6"/><circle r="111" stroke="#6fae98" stroke-width=".8" fill="#073e38" fill-opacity=".82"/>
 <path d="${ticks}" stroke="#abe3c8" stroke-width="1.15"/><circle r="75" stroke="#81c6aa" stroke-width=".7" stroke-dasharray="3 5"/>
 <path d="M-90 0H90M0-90V90M-63-63 63 63M63-63-63 63" stroke="#76bca3" opacity=".45" stroke-width=".8"/>
 <g fill="#b4ecd2" font-family="sans-serif" font-weight="600" font-size="12" text-anchor="middle"><text y="-116">N</text><text y="126">S</text><text x="-121" y="4">W</text><text x="121" y="4">E</text></g>
 <g transform="rotate(34)"><path d="M0-88 21 0 0-8Z" fill="#e4ffa9"/><path d="M0-88-21 0 0 8Z" fill="#a0dc75"/><path d="M0 88 21 0 0-8Z" fill="#defbed"/><path d="M0 88-21 0 0-8Z" fill="#6eb49c"/><path d="M0-88V88" stroke="#9cc6ab" opacity=".4"/><circle r="10" fill="#07423c" stroke="#d1f1cc" stroke-width="2"/><circle r="4" fill="#d9f79e"/></g></g>
 <path d="M-10 200C100 211 135 85 199 109S216 264 320 237M465 72Q505 14 620 93" stroke="#c5efaa" stroke-dasharray="4 7" stroke-width="1.5" opacity=".6"/>
 <g fill="#ddff9c" stroke="#0d584c" stroke-width="4"><circle cx="199" cy="109" r="6"/><circle cx="542" cy="59" r="6"/></g></svg>`;
}
const empty = (title, body, tools) =>
  `<div class="panel empty">${icon('layers', 32)}<h2>${title}</h2><p>${body}</p>${tools}</div>`;
const banner = () =>
  p.active
    ? `<div class="notice row spread"><strong>${esc(p.active.label)} · ${p.active.pos + 1} of ${p.active.ids.length}${p.active.until ? ' · Timer running' : ''}</strong>${go('session', 'Resume ' + icon('arrow'), 'btn small')}</div>`
    : '';
const countMeter = (n, t, label) =>
  `<div class="meter"><strong>${n}<small> / ${t}</small></strong><span>${label}</span></div>`;
function domainRow(d) {
  const ls = inDomain(lessons, d),
    n = readCount(ls),
    qs = inDomain(bank(), d),
    a = accuracy(qs);
  return go(
    'learn/' + d,
    mark(d) +
      `<div class="grow">${eyebrow('Domain ' + size(d) + ' <span>·</span> ' + weights[ed()][d - 1] + '%')}<strong>${titleFor(d)}</strong><div class="smallprint">${n} of ${ls.length} lessons${a.seen ? ' · ' + pct(a.correct, a.seen) + '% latest accuracy' : ''}</div></div><div class="domainbar">${bar(n, ls.length)}</div>${icon('right', 17)}`,
    'domainrow',
  );
}
function progressPanel() {
  const count = readCount(lessons),
    status = accuracy(bank()),
    ratio = pct(count, lessons.length);
  return `<div class="panel">${rowTitle('Your progress', go('review', 'Details', 'textlink'))}<div class="row ringrow"><div class="ring" style="--p:${ratio}%"><b>${ratio}%</b></div><div><strong>${count} of ${lessons.length} lessons</strong><p class="smallprint">${count ? 'Marked complete' : 'Start with any domain'}</p></div></div>
 <div class="meters">${countMeter(status.seen, bank().length, 'Questions tried')}${countMeter(cards.filter((c) => p.cards[c.id]?.level).length, cards.length, 'Cards recalled')}</div></div>`;
}
function home() {
  const needs = missed(),
    next = lessons.find((l) => !p.read[l.id]),
    last = unit[p.resume],
    focus = last && !p.read[last.id] ? last : next;
  let hero = p.active
    ? [
        'Session in progress',
        esc(p.active.label),
        'You’re on question ' +
          (p.active.pos + 1) +
          ' of ' +
          p.active.ids.length +
          '. ' +
          (p.active.until ? 'The exam timer keeps running.' : 'Your answers are saved here.'),
        go('session', 'Resume session ' + icon('arrow'), 'btn lime'),
      ]
    : needs.length
      ? [
          'Your review plan',
          'Revisit your missed topics',
          qLabel(needs.length) +
            ' to revisit. Start with the lesson behind each miss, then check your understanding.',
          go('review', 'Open review plan ' + icon('arrow'), 'btn lime'),
        ]
      : (p.runs.length || last || readCount(lessons)) && focus
        ? [
            tagD(focus.d),
            esc(focus.title),
            bigIdea[focus.d - 1],
            go('lesson/' + focus.id, 'Continue studying ' + icon('arrow'), 'btn lime'),
          ]
        : readCount(lessons) === lessons.length
          ? [
              'All lessons complete',
              'Put it all together',
              'Practice deciding under time pressure with a fresh mix of questions.',
              go('mock', 'Choose an exam ' + icon('arrow'), 'btn lime'),
            ]
          : [
              '8 questions · About 10 minutes',
              'Find your starting point',
              'Try one scenario from each domain. Get a study plan based on the questions you miss.',
              act('diagnostic', 'Start diagnostic ' + icon('arrow'), 'btn lime'),
            ];
  const quick = (ic, head, desc, a) =>
    act(
      a,
      `<span class="mini">${icon(ic)}</span><span class="grow"><strong>${head}</strong><span class="smallprint">${desc}</span></span>${icon('right', 16)}`,
      'listbtn',
    );
  return (
    pageHeading('Study dashboard', '', dateButton()) +
    (localDay() > '2027-03-25'
      ? notice(
          'Last content review December 25, 2026. ' +
            src('outline', 'Check the current ISC2 outline before your exam'),
        )
      : '') +
    `<div class="cover">${heroArt()}<div class="heroCopy">${eyebrow('<i></i>' + hero[0])}<h2>${hero[1]}</h2><p>${hero[2]}</p><div class="row">${hero[3]}${go('outline', icon('book', 17) + ' Exam guide', 'btn glass')}</div></div></div>
 <div class="layout"><div class="stack">${rowTitle('Study by domain', go('learn', 'All lessons ' + icon('right', 15), 'textlink'))}<div class="panel flush">${domains.map(domainRow).join('')}</div></div>
 <aside class="stack">${progressPanel()}<section class="panel">${rowTitle('Quick practice')}${quick('bolt', 'Mixed quiz', '10 questions · All domains', 'quick')}${quick('cards', 'Flashcard review', pending().length ? Math.min(10, pending().length) + ' due in this set' : '10 cards · Spaced review', 'daily')}${quick('target', 'Scenarios', '10 real-world decisions', 'scenarios')}${quick('clock', 'Timed mock', 'Choose an exam length', 'route:mock')}</section>
 <div class="panel hint"><h3>Official study materials</h3><p>${ed() === 2027 ? 'The new outline takes effect April 15, 2027.' : 'Taking the exam on or after April 15, 2027? Select the updated outline above.'}</p>${src(ed() === 2027 ? 'next' : 'current', 'Exam outline PDF')}${src('book', 'Official Study Guide · 10th ed.')}${ed() === 2027 ? src('book11', '11th edition listing') : ''}</div></aside></div>`
  );
}
function studyStart() {
  const first = lessons.find((l) => !p.read[l.id]);
  const last = unit[p.resume];
  const next = last && !p.read[last.id] ? last : first;
  const brandNew = !last && !readCount(lessons);
  return `<section class="panel guideStart"><div class="row spread"><div class="grow"><h2>${brandNew ? 'Start with one lesson' : next ? 'Continue your study guide' : 'Revisit your study guide'}</h2>
  <p>${brandNew ? 'Read the example, try four cards from memory, then take the lesson quiz.' : next ? obj(next) : 'Use your practice results to choose what to review.'}</p></div>
  ${next ? go('lesson/' + next.id, (brandNew ? 'Start lesson 1.1' : 'Open lesson ' + next.id) + icon('arrow', 16), 'btn small') : go('review', 'Review plan', 'btn small')}</div>
  <div class="row guideLinks">${src('book', 'Official Study Guide · 10th ed.')}${src(ed() === 2027 ? 'next' : 'current', 'ISC2 outline · PDF')}${go('library/Study', 'Study strategies', 'textlink')}</div></section>`;
}
function outline() {
  const v = ed();
  return (
    pageHeading('Exam guide', 'Choose the outline that applies on your exam date.', dateButton()) +
    studyStart() +
    `<div class="layout"><div class="stack"><section class="panel">
 ${rowTitle('CISSP at a glance', tag(v + ' outline'))}
 <div class="facts"><div><b>3 hours</b>Maximum time</div><div><b>100-150</b>Items</div><div><b>700 / 1,000</b>Scaled pass score</div></div>
 <p>The computerized adaptive test (CAT) adjusts as you answer. There are 25 unscored items you cannot distinguish from scored ones. You cannot go back after submitting an answer. Expect multiple choice and advanced item formats.</p>
 <p>Use this hub for practice and timing. Its percentages are raw accuracy. A 70% practice score does not translate into a 700 on the exam.</p>
 <div class="row">${src('cat', 'ISC2 CAT rules')}${src('outline', 'Live ISC2 outline')}</div></section>
 <section class="panel"><h2>Compare domain weights</h2><p>The 2024 outline applies through April 14, 2027. The next outline applies from April 15, 2027. Domain 1 adds “Governance” to its title.</p>
 <table><thead><tr><th>Domain</th>${[2024, 2027].map((y) => `<th class="${v === y ? 'chosen' : ''}">${y}</th>`).join('')}</tr></thead><tbody>${domains.map((d) => `<tr><td>${go('learn/' + d, d + '. ' + titleFor(d), 'plain')}</td>${[2024, 2027].map((y) => `<td class="${v === y ? 'chosen' : ''}">${weights[y][d - 1]}%</td>`).join('')}</tr>`).join('')}</tbody></table><div class="row gap">${src('current', '2024 PDF')}${src('next', '2027 PDF')}${src('updates', 'ISC2 change notes')}</div></section>
 <section class="panel"><h2>What to revisit for 2027</h2>${domains.map((d) => `<details><summary>${d}. ${titleFor(d, 2027)}</summary><p>${emphasis[d - 1]}</p>${go('learn/' + d, 'Study this domain ' + icon('arrow', 16), 'textlink')}</details>`).join('')}<div class="gap">${act('updatequiz', 'Try 8 transition scenarios')}</div></section>
 <section class="panel"><h2>How to use the Official Study Guide</h2><p>These topic labels locate readings in the Sybex 10th edition. Select a chapter to see its matching lessons. Use ISC2’s updated objectives alongside the book for 2027.</p>
 ${chapters
   .map(
     (t, i) =>
       `<details><summary>${i + 1}. ${t}</summary><div class="stack tight">${lessons
         .filter((l) => l.ch.split(', ').includes(String(i + 1)))
         .map((l) => linkStudy(l.id))
         .join('')}</div></details>`,
   )
   .join('')}</section></div>
 <aside class="stack"><div class="panel hint"><h2>Study guides</h2>${['book', 'toc', 'book11', 'official', 'overview'].map((k) => src(k)).join('')}<p>Wiley lists the 11th edition for April 2027. Chapter links here use the published 10th edition. Books may require purchase or library access.</p></div>
 <div class="panel"><h2>A study routine</h2><ol><li>Take the eight-domain diagnostic.</li><li>Read one short lesson. Close it and explain the decision in your own words.</li><li>Study the cards, then take the lesson quiz. Explain why the nearest alternative fails.</li><li>Retry missed topics after a break. Mix domains once you can switch between similar ideas.</li><li>Reserve a timed form for a fresh check. Use the results to plan your next reading.</li></ol>${act('diagnostic', 'Start diagnostic ' + icon('arrow'))}</div>
 <div class="panel"><h3>Keep the guide current</h3><p>Reviewed December 25, 2026. The date selector handles the published transition. Later changes need a new review. Check the official outline before scheduling.</p>${src('outline', 'Check with ISC2')}</div></aside></div>`
  );
}
const chooseDomain = (active, id = 'domain', all = 'All domains') =>
  `<select id="${id}" aria-label="Choose domain"><option value="0">${all}</option>${domains.map((d) => `<option value="${d}" ${+active === d ? 'selected' : ''}>${d}. ${titleFor(d)}</option>`).join('')}</select>`;
function learn(d = 0) {
  d = Number(d);
  if (!domains.includes(d)) d = 0;
  const list = inDomain(lessons, d);
  return (
    pageHeading(
      d ? titleFor(d) : 'Study guide',
      d ? bigIdea[d - 1] : '68 lessons mapped to 62 ISC2 objectives. Study in order or choose a domain.',
      dateButton(),
    ) +
    (d ? '' : studyStart()) +
    `<div class="row learnTools">${chooseDomain(d, 'browse')}${act('search', icon('search', 16) + ' Search topics', 'btn soft')}${go('outline', 'Exam guide ' + icon('right', 15), 'textlink')}</div>
 ${banner()}${inDomain(
   domains.map((d) => ({ d })),
   d,
 )
   .map(({ d }) => {
     const ls = inDomain(lessons, d),
       done = readCount(ls),
       scorepart = accuracy(inDomain(bank(), d));
     return `<section class="panel unitList"><div class="row spread"><div class="row nowrap">${mark(d)}<div>${eyebrow(tagD(d))}<h2>${titleFor(d)}</h2></div></div><span class="smallprint">${done}/${ls.length} lessons complete · ${scorepart.seen ? scorepart.correct + '/' + scorepart.seen + ' correct' : 'Unassessed'}</span></div>
 ${bar(done, ls.length)}${ed() === 2027 ? notice('<strong>2027 focus</strong> ' + emphasis[d - 1]) : ''}
 <div class="row gap">${act('quizd:' + d, icon('bolt', 17) + ' Domain quiz', 'btn small')}${act('shortmock:' + d, icon('clock', 17) + ' Timed exam', 'btn soft small')}${act('deck:d' + d, icon('cards', 17) + ' Cards', 'btn soft small')}${go('practice/' + d, 'Custom practice', 'textlink')}</div>
 ${ls
   .map((l) => {
     const qs = lessonQs(l.id),
       n = accuracy(qs),
       miss = missed(qs).length;
     return `<div class="lessonRow">${go('lesson/' + l.id, `<span class="check ${p.read[l.id] ? 'done' : ''}" aria-label="${p.read[l.id] ? 'Complete' : 'Unread'}">${p.read[l.id] ? icon('check', 14) : ''}</span><b>${obj(l)}</b>`, 'plain row nowrap grow')}<span class="smallprint ${miss ? 'warn' : ''}">${n.seen ? n.correct + '/' + n.seen + ' correct' : qLabel(qs.length)}${miss ? ' · ' + miss + ' to review' : ''}</span>${go('lesson/' + l.id, icon('right', 16), 'plain endarrow')}</div>`;
   })
   .join('')}</section>`;
   })
   .join('')}`
  );
}
function studyLinks(l, v = ed()) {
  const code = l.objective;
  return `<div class="readlinks">${src('book', 'Official Study Guide · 10th ed.')}<div class="smallprint">${l.ch
    .split(', ')
    .map((ch) => 'Ch. ' + ch + ' · ' + chapters[+ch - 1])
    .join(
      '<br>',
    )}</div>${src(v === 2027 ? 'next' : 'current', 'ISC2 objective ' + code + ' · ' + v + ' PDF')}${l.refs.map((k) => src(k)).join('')}</div>`;
}
function lesson(id) {
  const l = unit[id];
  if (!l) return learn();
  const idx = lessons.indexOf(l),
    nxt = lessons[idx + 1],
    prev = lessons[idx - 1],
    qs = lessonQs(id);
  p.resume = id;
  persist();
  return `<div class="row spread crumb">${go('learn/' + l.d, icon('back', 16) + titleFor(l.d), 'textlink')}${ib('print', 'print', 'Print lesson')}</div>
 <div class="layout"><article class="stack"><section class="panel lesson">${eyebrow('Objective ' + l.objective + ' · Domain ' + l.d + ' · ' + weights[ed()][l.d - 1] + '%')}<h1>${esc(l.title)}</h1><p class="lead">${esc(l.body)}</p>
 <div class="notice"><strong>How to decide</strong><p>${esc(l.tip)}</p></div>
 <h2>Worked example</h2><p class="example">${esc(l.example)}</p><h2>Test your recall</h2><p>Answer aloud before opening each prompt.</p>
 ${l.cards.map(([term, q, why]) => `<details class="recall"><summary>${esc(q)}</summary><strong>${esc(term)}</strong><p>${esc(why)}</p></details>`).join('')}
 <div class="row between">${act('complete:' + id, icon('check', 17) + (p.read[id] ? 'Lesson complete' : 'Mark complete'), 'btn ' + (p.read[id] ? 'soft' : ''))}${nxt ? go('lesson/' + nxt.id, 'Next lesson ' + icon('arrow', 16), 'textlink') : go('review', 'Review plan', 'textlink')}</div></section>
 <section class="panel"><h2>In your own words</h2><p>What clue would change your answer?</p><textarea id="note" data-id="${id}" rows="3" maxlength="2000" aria-label="Personal study notes" placeholder="Saved only in this browser">${esc(p.notes[id])}</textarea></section>
 <div class="row spread">${prev ? go('lesson/' + prev.id, icon('back', 15) + ' Previous', 'textlink') : ''}${go('learn/' + l.d, 'Domain lessons ' + icon('layers', 16), 'textlink')}</div></article>
 <aside class="stack">${banner()}<section class="panel stack tight"><h2>Practice this lesson</h2><p>${qs.filter((q) => q.kind === 'case').length} ${qs.filter((q) => q.kind === 'case').length === 1 ? 'scenario' : 'scenarios'} · 4 recall checks</p>${act('lessonquiz:' + id, icon('bolt', 17) + ' Start lesson quiz')}${act('deck:l' + id, icon('cards', 17) + ' Study four cards', 'btn soft')}${act('quizd:' + l.d, 'Quiz the full domain', 'textlink')}</section>
 <section class="panel"><h2>Read further</h2>${studyLinks(l)}</section>
 ${ed() === 2027 ? `<section class="panel hint"><h3>2027 domain focus</h3><p>${emphasis[l.d - 1]}</p></section>` : ''}</aside></div>`;
}
function createDeck(key) {
  let list =
    key === 'due'
      ? pending()
      : key === 'saved'
        ? cards.filter((q) => p.flags[q.id])
        : key === 'new'
          ? cards.filter((q) => !p.cards[q.id])
          : key === 'missed'
            ? cards.filter((c) => missed().some((q) => q.uid === c.uid))
            : key.startsWith('d')
              ? inDomain(cards, key.slice(1))
              : key.startsWith('l')
                ? cards.filter((q) => q.uid === key.slice(1))
                : cards;
  if (key === 'daily')
    list = [
      ...shuffle(pending()),
      ...shuffle(cards.filter((q) => !p.cards[q.id])),
      ...shuffle(cards.filter((q) => p.cards[q.id]?.due > Date.now())),
    ].slice(0, 10);
  else list = shuffle(list);
  if (!list.length) {
    toast('No cards in this selection yet.');
    return;
  }
  deck = { list, i: 0, flipped: false, again: [], skipped: [], known: 0 };
  persist();
  navigate('cards/study');
}
const bookmark = (q) =>
  ib('flag:' + q.id, 'save', p.flags[q.id] ? 'Remove bookmark' : 'Bookmark', p.flags[q.id] ? 'saved' : '');
function flash(study) {
  if (study === 'study' && deck) {
    const { i, list, flipped, known, again } = deck;
    if (i >= list.length) {
      const remaining = again.length + deck.skipped.length;
      const summary = [
        known + ' recalled',
        again.length + ' marked Again',
        deck.skipped.length + ' skipped',
      ].join(' · ');
      const detail =
        (again.length ? ' Cards marked Again are due in 10 minutes.' : '') +
        (deck.skipped.length ? ' Skips leave your review dates unchanged.' : '');
      return `<div class="narrow">${empty('Deck complete', summary + '.' + detail, `<div class="row centered">${remaining ? act('again', 'Retry ' + remaining + ' now') : ''}${go('cards', 'All decks', 'btn soft')}</div>`)}</div>`;
    }
    const q = list[i],
      l = unit[q.uid];
    return `<div class="narrow"><div class="row spread crumb">${go('cards', icon('back', 16) + ' Decks', 'textlink')}<b>${i + 1} / ${list.length}</b>${bookmark(q)}</div>${bar(i, list.length)}
  <button class="panel flash" data-a="flip">${eyebrow('Domain ' + q.d + ' · ' + (flipped ? 'Answer' : 'Recall'))}<h2>${esc(flipped ? q.term : q.stem)}</h2>${flipped ? `<p>${esc(q.why)}</p><p class="smallprint">${esc(q.stem)}</p>` : ''}<span class="textlink">${icon('review', 16)} ${flipped ? 'Show question' : 'Tap to reveal'}</span></button>
  <div class="row spread">${flipped ? act('rate:again', 'Again · 10 min', 'btn soft') + act('rate:good', 'Got it · ' + [1, 3, 7, 14, 30, 60, 60][p.cards[q.id]?.level || 0] + 'd') : act('skipcard', 'Skip', 'btn soft') + act('flip', 'Show answer ' + icon('arrow', 17))}</div>
  <div class="gap">${linkStudy(l.id)}</div></div>`;
  }
  const due = pending().length,
    unseen = cards.filter((q) => !p.cards[q.id]).length,
    saved = cards.filter((c) => p.flags[c.id]).length;
  return (
    pageHeading(
      'Flashcards',
      '272 cards · Start with a short review or choose a domain.',
      act('daily', 'Review 10 cards ' + icon('arrow', 17)),
    ) +
    `<div class="panel row spread"><div><h2>Spaced review</h2><p>${due} due · ${unseen} new · ${saved} bookmarked</p></div><div class="row">${[
      ['due', 'Due now', due],
      ['new', 'New', unseen],
      ['saved', 'Saved', saved],
      ['missed', 'Weak topics', missed().length],
      ['all', 'All cards', 1],
    ]
      .map(([k, t, n]) => act('deck:' + k, t, 'btn soft small', n ? '' : 'disabled'))
      .join('')}</div></div>
 ${deck && deck.i < deck.list.length ? notice(act('route:cards/study', 'Resume deck · Card ' + (deck.i + 1) + ' of ' + deck.list.length + ' →', 'textlink')) : ''}
 <div class="decks">${domains
   .map((d) => {
     const set = inDomain(cards, d),
       k = set.filter((q) => p.cards[q.id]?.level).length;
     return act(
       'deck:d' + d,
       mark(d) +
         `<div class="grow">${eyebrow('Domain ' + d)}<h3>${titleFor(d)}</h3>${bar(k, set.length)}<div class="smallprint">${k} of ${set.length} recalled · ${pending(set).length} due</div></div>${icon('right', 17)}`,
       'panel deck',
     );
   })
   .join('')}</div>
 <p class="smallprint">Again schedules a card in 10 minutes. Got it spaces reviews at 1, 3, 7, 14, 30 and 60 days. Cards and recall questions test the same concepts.</p>`
  );
}
const options = (arr, current = '') =>
  arr
    .map(
      ([k, v]) =>
        `<option value="${k}" ${String(k) === String(current) ? 'selected' : ''}>${esc(v)}</option>`,
    )
    .join('');
function practice(d = 0) {
  return (
    pageHeading(
      'Practice questions',
      'Get an explanation after each answer. Use Review for targeted retries.',
      dateButton(),
    ) +
    banner() +
    `<div class="layout"><div class="stack"><section class="panel stack"><h2>Build a quiz</h2>
 <label>Domain${chooseDomain(d)}</label>
 <label>Lesson<select id="subject"></select></label>
 <div class="fields"><label>Question type<select id="kind">${options([
   ['all', 'Scenarios & recall'],
   ['case', 'Scenarios only'],
   ['recall', 'Recall only'],
 ])}</select></label><label>Include<select id="scope">${options([
   ['all', 'All questions'],
   ['new', 'Unattempted'],
   ['wrong', 'Missed'],
   ['saved', 'Bookmarked'],
 ])}</select></label></div>
 <label>Quiz length<select id="amt">${options(
   [5, 10, 20, 25, 50, 100, 150, pool.length].map((n) => [
     n,
     n === pool.length ? 'All available' : n + ' questions',
   ]),
   10,
 )}</select></label>
 <div class="row spread"><p id="quantity" aria-live="polite"></p>${act('startcustom', 'Start quiz ' + icon('arrow'), 'btn', 'id="startquiz"')}</div></section>
 <section class="panel hint"><h2>Compare close answers</h2><p>16 scenarios, two per domain. Choose the best answer, then see how each alternative falls short. Flag any question you guessed so you can revisit it afterward.</p>${act('decisions', 'Practice 16 decisions ' + icon('arrow', 16), 'btn small')}</section>
 <section class="panel"><h2>Domain practice exams</h2><p>20 questions in 24 minutes. Submit one answer at a time and review after the timer stops.</p>${domains.map((d) => act('shortmock:' + d, mark(d) + `<b class="grow">${d}. ${titleFor(d)}</b>${icon('clock', 17)}`, 'listbtn')).join('')}</section></div>
 <aside class="stack"><section class="panel stack tight"><h2>Quick start</h2>${act('diagnostic', '8-domain diagnostic', 'btn soft')}${act('scenarios', '10 scenarios', 'btn soft')}${act('retry', 'Retry missed · ' + missed().length, 'btn soft', missed().length ? '' : 'disabled')}${act('updatequiz', '2027 transition · 8 cases', 'btn soft')}</section>
 <div class="panel hint"><h3>Answer the question asked</h3><p>Identify your role and the decision. Circle the constraint mentally. For a FIRST question, ask which step makes the next one possible. For BEST, compare the remaining risk.</p><p>A specific technical fix can be right when the question asks for a specific control. Avoid automatically picking the broadest answer.</p>${go('library/Practice', 'More practice sets ' + icon('arrow', 16), 'textlink')}</div></aside></div>`
  );
}
function customItems() {
  const d = $('domain').value,
    l = $('subject').value,
    k = $('kind').value,
    s = $('scope').value;
  return inDomain(bank(), d).filter(
    (q) =>
      (!l || q.uid === l) &&
      (k === 'all' || q.kind === k) &&
      (s === 'all' ||
        (s === 'new' && !p.stats[q.id]) ||
        (s === 'wrong' && p.stats[q.id]?.ok === false) ||
        (s === 'saved' && p.flags[q.id])),
  );
}
function updatePractice(reset = false) {
  if (reset)
    $('subject').innerHTML = options([
      ['', 'All lessons'],
      ...inDomain(lessons, $('domain').value).map((l) => [l.id, obj(l)]),
    ]);
  const qty = customItems().length;
  $('quantity').textContent = qty
    ? Math.min(+$('amt').value, qty) + ' of ' + qty + ' available'
    : 'No matches. Try a wider selection.';
  $('startquiz').disabled = !qty;
}
function mock() {
  const v = ed();
  return (
    pageHeading(
      'Mock exams',
      'A timed, one-way practice session. Review your decisions after submission.',
      dateButton(),
    ) +
    banner() +
    `<div class="layout"><div class="stack"><div class="panel stack"><h2>Choose a timed exam</h2><label>Format<select id="form">${options(
      [
        ['A', 'Form A · 100 questions · 3 hours'],
        ['B', 'Form B · 100 questions · 3 hours'],
        ['mix125', 'Mixed · 125 questions · 3 hours'],
        ['mix150', 'Endurance · 150 questions · 3 hours'],
        ['mix25', 'Sprint · 25 questions · 30 minutes'],
      ],
    )}</select></label>
 <div><b id="unseenCount" aria-live="polite"></b><p id="selectionNote" class="smallprint"></p></div>
 <div class="row spread"><h3>Question distribution</h3>${tag(v + ' weights')}</div><div id="distribution"></div>${act('startmock', icon('clock') + ' Start timed exam')}</div></div>
 <aside class="stack"><section class="panel hint"><h2>Before you start</h2><ul><li>Once submitted, an answer is locked. Bookmark for review afterward.</li><li>The clock keeps running if you leave. Reopen on this browser to resume.</li><li>Unanswered items score zero. Only submitted answers change your topic accuracy and review plan.</li><li>Each mock uses fixed-length, single-best-answer questions. Actual CAT scoring and advanced formats differ.</li></ul>${src('cat', 'Official exam rules')}</section><section class="panel"><h2>External exam sets</h2><div class="readlinks">${['official', 'sample', 'quantum', 'boson', 'mobile', 'free2'].map((k) => src(k)).join('')}</div></section></aside></div>`
  );
}
function formatInfo() {
  const k = $('form').value,
    n = Number(k.slice(3)) || 100;
  return {
    n,
    minutes: n === 25 ? 30 : 180,
    form: k.length === 1 ? k : 'mix',
    label: k.length === 1 ? 'Mock exam · Form ' + k : 'Timed mock · ' + n,
  };
}
function showDistribution() {
  const { n, form } = formatInfo();
  const unseen = mockQuestions(ed(), n, form, p.stats).filter((q) => !p.stats[q.id]).length;
  $('unseenCount').textContent = unseen + ' of ' + n + ' unattempted';
  $('selectionNote').textContent =
    form === 'mix'
      ? 'Each domain uses unattempted questions first, then the ones you answered longest ago. The mix of recall and scenarios can change.'
      : 'Forms A and B have no questions in common within one outline. Both share questions with other practice modes.';
  $('distribution').innerHTML = allocation(ed(), n)
    .map(
      (x, i) =>
        `<div class="row spread tally"><span>${i + 1}. ${titleFor(i + 1)}</span><strong>${x}</strong></div>`,
    )
    .join('');
}
function startRun(label, items, minutes = 0, version = ed()) {
  if (!items.length) {
    toast('No matching questions yet.');
    return;
  }
  if (p.active) {
    dialog(
      'You have a session in progress',
      `<p>Resume ${esc(p.active.label)} or discard its unscored answers to start ${esc(label)}.</p><div class="row">${go('session', 'Resume current session')}${act('replace', 'Discard and start new', 'btn soft')}</div>`,
    );
    const b = modal.querySelector('[data-a=replace]');
    b.onclick = (ev) => {
      ev.stopPropagation();
      p.active = null;
      modal.close();
      startRun(label, items, minutes, version);
    };
    return;
  }
  // Transition questions can also enter via mixed-outline bookmarks or retries.
  if (items.some((q) => q.year === 2027)) version = 2027;
  p.active = buildRun(label, items, version, minutes);
  persist();
  navigate('session');
}
function varied(items, n) {
  // Use both question types and prioritize breadth for brief quizzes.
  const allCases = items.filter((q) => q.kind === 'case'),
    recall = items.filter((q) => q.kind === 'recall');
  const caseN = Math.min(allCases.length, Math.max(Math.round(n * 0.6), n - recall.length));
  const first = balanced(allCases, caseN);
  const touched = new Set(first.map((x) => x.uid));
  const second = balanced(recall, recall.length)
    .sort((a, b) => Number(touched.has(a.uid)) - Number(touched.has(b.uid)))
    .slice(0, n - caseN);
  return shuffle([...first, ...second]);
}
function planDiagnostic() {
  const set = domains.map((d) => {
    const a = shuffle(inDomain(bank(), d).filter((q) => q.kind === 'case'));
    return a.find((q) => !p.stats[q.id]) || a[0];
  });
  startRun('8-domain diagnostic', set);
}
function finalize(expired = false) {
  const r = p.active;
  if (!r) return;
  if (modal.open) modal.close();
  clearInterval(renderingTimer);
  r.expired = Boolean(expired);
  finishRun(p, r);
  persist();
  navigate('result/0');
}
const letter = (i) => 'ABCD'[i];
function sourceFor(q) {
  const specific = {
    1.7: 'd7',
    1.9: 'd1',
    '1.10': 'threat',
    1.11: 'supply',
    2.2: 'd2',
    2.4: 'media',
    2.6: 'd2',
    3.4: 'd3',
    3.7: 'key',
    3.8: 'd3',
    '4.1a': 'network',
    '4.1b': 'd4',
    '4.1c': 'traffic',
    '4.2a': 'd4',
    '4.3a': 'd4',
    '4.3b': 'vpn',
    5.2: 'identity',
    5.3: 'federate',
    5.4: 'd5',
    5.5: 'control',
    5.6: 'd5',
    '6.2b': 'd6',
    6.5: 'd6',
    7.2: 'd7',
    7.7: 'd7',
    '7.10': 'd7',
    7.12: 'exercise',
    '8.2a': 'pipeline',
    '8.2b': 'd8',
    8.3: 'asvs',
    8.5: 'authz',
    '1.3s2': 'csf',
    '3.5s0': 'ot',
    '3.5s1': 'cloud',
    '3.6s1': 'agility',
    '3.7c3': 'agility',
    '4.1as1': 'net6',
    '4.1as2': 'net6',
    '5.2c0': 'proof',
    '5.2s0': 'identity',
    '5.3s1': 'oidc',
    '5.3c2': 'idtoken',
    '5.3c3': 'accesstoken',
    '5.4s0': 'abac',
    '5.6s0': 'scim',
    '5.6s1': 'webauthn',
    '5.6c0': 'identity1',
    '5.6c2': 'scim',
    '5.6c3': 'webauthn',
    '7.2s1': 'd7',
    '7.10s0': 'backup',
    '7.10s2': 'backup',
    '7.10c0': 'backup',
    '7.10c1': 'backup',
    '7.10c3': 'p1',
    '8.2as1': 'a2',
    '8.2as0': 'ssdf',
    '8.5s1': 'safe',
    '8.5s2': 'log',
    '8.5c1': 'safe',
    '1.2c3': 'intro',
    '1.12s1': 'training',
    '3.5s2': 'airmf',
    '5.6s2': 'a3',
    '6.4s2': 'test',
    '7.10s3': 'p1',
    '8.1s2': 'ssdf',
    '1.3s3': 'enterprise',
    '1.4c0': 'privacybasics',
    '1.4c1': 'privacybasics',
    '1.4s1': 'privacybasics',
    '1.7c0': 'rto',
    '1.7c1': 'rpo',
    '1.7s1': 'rpo',
    '1.7s3': 'rto',
    '1.11c0': 'depgraph',
    '1.11c1': 'slsa',
    '2.1c0': 'mapping',
    '2.2c2': 'privacyroles',
    '2.2c3': 'privacyroles',
    '2.2s2': 'privacyroles',
    '2.2s3': 'privacyroles',
    '2.5s2': 'control',
    '2.6c3': 'cnapp',
    '2.6s2': 'cnapp',
    '3.1c0': 'refmon',
    '3.1c3': 'sod',
    '3.1s1': 'sod',
    '3.1s3': 'sod',
    '3.4s2': 'refmon',
    '3.5c2': 'cloudmodels',
    '3.9c0': 'control',
    '3.9c1': 'control',
    '3.9c2': 'control',
    '3.9c3': 'control',
    '3.9s0': 'control',
    '3.10c2': 'continuous',
    '4.1bs3': 'zta',
    '4.3ac0': 'tls13',
    '4.3ac1': 'vpn',
    '4.3ac2': 'ssh',
    '4.3ac3': 'tls13',
    '4.3as0': 'tls13',
    '4.3as1': 'vpn',
    '4.3as2': 'tls13',
    '4.3bs0': 'least',
    '5.3s2': 'saml',
    '5.3s3': 'accesstoken',
    '5.5s0': 'sod',
    '5.6c1': 'ldap',
    '6.1c2': 'assessplan',
    '6.1s1': 'assessplan',
    '6.2bc3': 'confirm',
    '6.2bs3': 'confirm',
    '6.4c3': 'confirm',
    '7.2c3': 'logmgmt',
    '7.2s0': 'logmgmt',
    '7.4c0': 'least',
    '7.4s0': 'sod',
    '7.10s4': 'drcloud',
    '7.11s0': 'bc',
    '8.2ac3': 'slsa',
    '8.2as2': 'slsa',
    '8.2bc3': 'depgraph',
    '8.2bs1': 'deps',
    '8.3c1': 'verify',
    '8.4c1': 'cloudmodels',
    '8.5c0': 'inputcheck',
    '8.5c2': 'encoding',
    '8.5s3': 'encoding',
  };
  return specific[q.id] || (q.year === 2027 ? 'updates' : specific[q.uid] || unit[q.uid].refs[0]);
}
function feedback(q, ans, v) {
  const l = unit[q.uid],
    ok = q.key === ans,
    blank = ans == null;
  const reference = sourceFor(q);
  const contrasts =
    q.kind === 'recall' ? l.cards.map((card) => card[2]) : q.alternatives ? [q.why, ...q.alternatives] : null;
  const other = (i) => `<p><b>${esc(q.options[i])}</b> · ${esc(contrasts[i])}</p>`;
  const choice = !blank && !ok && contrasts ? `<div class="smallprint">Your choice</div>${other(ans)}` : '';
  const alternatives = contrasts
    ? q.options.map((_, i) => (i === q.key || i === ans ? '' : other(i))).join('')
    : '';
  return `<div class="feedback ${ok ? 'good' : 'bad'}"><strong>${ok ? 'Correct' : 'Correct answer'} · ${esc(q.options[q.key])}</strong><p>${esc(q.why)}</p>
 ${choice}${alternatives ? `<details class="compare"><summary>Compare the other choices</summary>${alternatives}</details>` : ''}
 <div class="row">${linkStudy(l.id)}${src(reference, sources[reference][0])}</div><details><summary>Reading and sources</summary>${studyLinks(l, v)}</details></div>`;
}
function session() {
  const a = p.active;
  if (!a) return p.runs[0] ? results(0) : practice();
  const i = a.pos,
    q = questions[a.ids[i]],
    done = a.answers[i] != null,
    ix = a.order[i],
    timed = a.until > 0;
  return `<div class="narrow"><div class="row spread crumb"><div>${eyebrow(esc(a.label) + ' · ' + a.version)}<h2>Question ${i + 1} of ${a.ids.length}</h2></div><div class="row">${timed ? `<span id="clock" role="timer"></span>` : ''}${bookmark(q)}</div></div>${bar(i + Number(done), a.ids.length)}
 <div class="panel question"><div class="row spread"><span class="smallprint">${timed ? 'Select one answer' : 'Domain ' + q.d + ' · ' + (q.kind === 'case' ? 'Scenario' : 'Recall')}</span>${act('mark', icon('target', 16) + (a.marked.includes(q.id) ? ' Flagged' : ' Flag for review'), 'textlink')}</div><h1>${esc(q.stem)}</h1>
 <div class="stack tight options">${ix.map((key, k) => act('option:' + key, `<span>${letter(k)}</span><b>${esc(q.options[key])}</b>${done && key === q.key ? icon('check') : done && key === a.selected ? icon('x') : ''}`, 'option ' + (done ? (key === q.key ? 'yes' : key === a.selected ? 'no' : '') : key === a.selected ? 'selected' : ''), done ? 'disabled' : `aria-pressed="${a.selected === key}"`)).join('')}</div>
 ${done ? feedback(q, a.answers[i], a.version) : ''}
 <div class="row spread gap"><div>${act('end', timed ? 'Submit early' : 'Finish early', 'mutelink')}</div>${act('submit', (!timed && !done ? 'Check answer' : i === a.ids.length - 1 ? (timed ? 'Submit exam' : 'View results') : timed ? 'Lock & continue' : 'Next question') + icon('arrow', 17), 'btn', a.selected == null ? 'disabled' : '')}</div></div>
 <div class="row spread below"><span>${timed ? 'Answers lock when submitted. The timer continues away from this page.' : 'Progress saved locally. Use A-D to choose, Enter to continue.'}</span>${go('home', 'Save & leave', 'textlink')}</div></div>`;
}
function tick() {
  const r = p.active;
  if (!r?.until) return;
  const seconds = Math.ceil((r.until - Date.now()) / 1000);
  if (seconds <= 0) return finalize(true);
  if ($('clock')) {
    $('clock').textContent = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map(size)
      .join(':');
    $('clock').className = seconds <= 300 ? 'danger' : '';
  }
}
function submit() {
  const a = p.active;
  if (!a || a.selected == null) return;
  if (a.until && Date.now() >= a.until) return finalize(true);
  if (a.answers[a.pos] == null) {
    a.answers[a.pos] = a.selected;
    if (!a.until) {
      persist();
      render(false);
      document.querySelector('.feedback')?.scrollIntoView({ block: 'nearest' });
      return;
    }
  }
  if (a.pos + 1 === a.ids.length) return finalize();
  a.pos++;
  a.selected = null;
  persist();
  render();
}
function relatedItems(ids, v) {
  const weak = new Set(ids.map((id) => questions[id].uid));
  return available(v).filter(
    (q) => weak.has(q.uid) && !p.stats[q.id] && q.kind === 'case' && !ids.includes(q.id),
  );
}
function relatedLink(ids, v, key = 'review') {
  const n = Math.min(10, relatedItems(ids, v).length);
  return n
    ? act(
        'related:' + key,
        'New scenario' + (n === 1 ? '' : 's') + ' on these topics (' + n + ')',
        'btn soft small',
      )
    : '';
}
function freshLink() {
  const n = Math.min(10, bank().filter((q) => !p.stats[q.id]).length);
  return n
    ? act('fresh', 'Try ' + n + ' unattempted', 'btn soft')
    : go('mock', 'Practice under time pressure', 'btn soft');
}
function focusPlan(ids, v = ed()) {
  const count = {};
  for (const id of ids) {
    const uid = questions[id].uid;
    count[uid] = (count[uid] || 0) + 1;
  }
  const sorted = Object.keys(count).sort(
    (a, b) => count[b] - count[a] || weights[v][unit[b].d - 1] - weights[v][unit[a].d - 1],
  );
  return sorted
    .map((uid) => {
      const l = unit[uid];
      return `<div class="plan"><div class="row spread">${linkStudy(uid)}<span class="smallprint">${count[uid]} missed · Ch. ${l.ch}</span></div><p>${esc(l.tip)}</p><div class="row">${act('deck:l' + uid, 'Review cards', 'textlink')}${act('lessonquiz:' + uid, 'Retake lesson quiz ' + icon('arrow', 14), 'textlink')}</div></div>`;
    })
    .join('');
}
function resultDetail(q, ans, v, marked = false) {
  return `<details class="answer"><summary><span class="check ${q.key === ans ? 'done' : 'redo'}">${icon(q.key === ans ? 'check' : 'x', 14)}</span><span>${marked ? '⚑ ' : ''}${esc(q.stem)}</span></summary><div class="row spread"><b>Your choice · ${esc(q.options[ans] || 'Unanswered')}</b>${bookmark(q)}</div>${feedback(q, ans, v)}</details>`;
}
function results(n = 0) {
  n = +n;
  const r = p.runs[n];
  if (!r) return review();
  const out = score(r),
    bad = out.wrong,
    blank = out.unanswered.length,
    flagged = r.marked.length,
    newCases = bad.length ? relatedLink(bad, r.version, n) : '',
    next = bad.length
      ? newCases
        ? 'Read the decision cue for each missed topic. Try a new scenario, then retry the original question.'
        : 'Read the decision cue for each missed topic. Explain what would change your answer, then retry the question.'
      : blank
        ? 'Unanswered questions scored zero on this exam. They did not change your topic accuracy. Try them without the clock to separate pacing from knowledge gaps.'
        : flagged
          ? 'You answered every question correctly. Revisit the ones you flagged and explain why you chose each answer.'
          : 'You answered every question correctly. Use a different set to check that you can apply the same ideas in a new situation.';
  return (
    pageHeading(
      esc(r.label) + ' results',
      showDay(r.end, true) + ' · ' + r.version + ' outline' + (r.expired ? ' · Time expired' : ''),
      go('review', 'All sessions ' + icon('right', 16), 'btn soft'),
    ) +
    `<div class="layout"><div class="stack"><div class="panel"><div class="row ringrow"><div class="ring" style="--p:${out.percent}%"><b>${out.percent}%</b></div><div><h2>${out.correct} of ${r.ids.length} correct</h2><p>${bad.length} incorrect · ${blank} unanswered · ${flagged} flagged</p></div></div><p class="smallprint">Raw practice accuracy. A small sample cannot establish exam readiness.</p>
 <div class="row gap">${bad.length ? act('errors:' + n, 'Retry missed (' + bad.length + ')') : ''}${blank ? act('blanks:' + n, 'Practice unanswered (' + blank + ')', bad.length ? 'btn soft' : 'btn') : ''}${flagged ? act('flagged:' + n, 'Practice flagged (' + flagged + ')', 'btn soft') : ''}${act('redo:' + n, r.until ? 'Repeat timed' : 'Repeat set', 'btn soft')}</div>
 <div class="row gap">${act('jumpanswers', 'Review answers ' + icon('down', 16), 'textlink')}</div></div>
 <div class="panel"><h2>What to study next</h2><p>${next}</p>${bad.length ? newCases + focusPlan(bad, r.version) : blank ? '' : freshLink()}</div></div>
 <aside class="panel"><h2>By domain</h2>${Object.entries(out.byDomain)
   .map(
     ([d, s]) =>
       `<div class="resultpart">${go('learn/' + d, titleFor(d, r.version), 'plain')}<div class="row nowrap">${bar(s.c, s.n)}<b>${s.c}/${s.n}</b></div></div>`,
   )
   .join('')}</aside></div>
 <div class="panel gap">${rowTitle(
   'Review answers',
   `<select id="answers" class="compact" aria-label="Filter answers">${options(
     [
       ['all', 'All answers'],
       ['miss', 'Incorrect'],
       ['blank', 'Unanswered'],
       ['flag', 'Flagged'],
       ['correct', 'Correct'],
     ],
     bad.length ? 'miss' : blank ? 'blank' : 'all',
   )}</select>`,
 )}<div id="answerlist"></div></div>`
  );
}
function filterAnswers(n) {
  const r = p.runs[+n],
    mode = $('answers').value;
  $('answerlist').innerHTML =
    r.ids
      .map((id, i) => {
        const q = questions[id],
          ans = r.answers[i],
          flag = r.marked.includes(id);
        if (
          (mode === 'flag' && !flag) ||
          (mode === 'miss' && (ans == null || q.key === ans)) ||
          (mode === 'blank' && ans != null) ||
          (mode === 'correct' && q.key !== ans)
        )
          return '';
        return resultDetail(q, ans, r.version, flag);
      })
      .join('') || '<p>No answers in this filter.</p>';
}
function review() {
  const status = accuracy(pool),
    wrong = missed(),
    qs = pool.filter((q) => p.flags[q.id]),
    notes = lessons.filter((l) => p.notes[l.id]?.trim());
  return (
    pageHeading(
      'Review plan',
      'Latest answer across both outlines. A correct retry clears that miss from your plan.',
      dateButton(),
    ) +
    banner() +
    `<div class="layout"><div class="stack"><div class="panel">${rowTitle('Topics to revisit', tag(wrong.length + ' missed'))}
 ${
   wrong.length
     ? `<div class="row gap">${act('retry', 'Retry missed')}${act('deck:missed', 'Review cards', 'btn soft')}${relatedLink(
         wrong.map((q) => q.id),
         ed(),
       )}</div>${focusPlan(wrong.map((q) => q.id))}`
     : `<p>${status.seen ? 'All attempted questions are currently correct. Keep going with unseen material.' : 'Take the diagnostic to build a plan from your own answers.'}</p>${status.seen ? freshLink() : act('diagnostic', 'Start diagnostic')}`
 }</div>
 <div class="panel">${rowTitle('Bookmarks', tag(qs.length))}${qs.length ? act('savedquiz', 'Practice bookmarks', 'btn soft small gap') + qs.map((q) => `<div class="row nowrap lessonRow">${bookmark(q)}${go('lesson/' + q.uid, esc(q.stem), 'plain grow')}</div>`).join('') : '<p>Bookmark a card or question to revisit it here.</p>'}</div>
 <div class="panel"><h2>Your notes</h2>${notes.length ? notes.map((l) => `<div class="plan">${linkStudy(l.id)}<p class="note">${esc(p.notes[l.id])}</p></div>`).join('') : '<p>Notes written in a lesson appear here.</p>'}</div></div>
 <aside class="stack"><section class="panel"><h2>Latest accuracy</h2><div class="ringrow row"><div class="ring" style="--p:${pct(status.correct, status.seen)}%"><b>${status.seen ? pct(status.correct, status.seen) + '%' : 'N/A'}</b></div><p>${status.correct} correct across<br>${status.seen} unique attempts</p></div>
 ${domains
   .map((d) => {
     const a = accuracy(inDomain(pool, d));
     return `<div class="resultpart">${go('learn/' + d, d + '. ' + titleFor(d), 'plain')}<div class="row nowrap">${bar(a.correct, a.seen)}<b>${a.seen ? a.correct + '/' + a.seen : 'New'}</b></div></div>`;
   })
   .join('')}</section>
 <section class="panel"><h2>Recent sessions</h2>${p.runs.map((r, i) => go('result/' + i, `<span class="grow"><b>${esc(r.label)}</b><span class="smallprint">${showDay(r.end)} · ${qLabel(r.ids.length)} · ${r.version}</span></span>${score(r).percent}% ${icon('right', 15)}`, 'listbtn')).join('') || '<p>Completed sessions appear here.</p>'}</section></aside></div>`
  );
}
const groups = [...new Set(Object.values(sources).map((s) => s[2]))];
function library(filter = '') {
  const current = groups.find((v) => v.startsWith(filter) && filter) || 'All';
  return (
    pageHeading(
      'Resource library',
      Object.keys(sources).length + ' sources · Reviewed December 25, 2026',
      go('outline', icon('book', 16) + ' Exam guide', 'btn soft'),
    ) +
    `<div class="panel row spread"><input type="search" id="refSearch" placeholder="Search titles, topics or publishers" aria-label="Search resources"><select id="group" class="compact" aria-label="Filter resources">${options(
      ['All', ...groups].map((g) => [g, g === 'All' ? 'All resources' : g]),
      current,
    )}</select></div><p class="smallprint">Use ISC2 for exam rules, published references for technical answers and candidate accounts for study habits. External tests stay with their providers. Some require registration or payment.</p><div id="references"></div>`
  );
}
function showRefs() {
  const match = $('group').value,
    term = $('refSearch').value.trim().toLowerCase();
  $('references').innerHTML =
    groups
      .map((g) => {
        const items = Object.entries(sources).filter(
          ([k, a]) =>
            a[2] === g && (match === 'All' || g === match) && a.join(' ').toLowerCase().includes(term),
        );
        return items.length
          ? `<section class="refgroup"><h2>${g} ${tag(items.length)}</h2><div class="refs">${items.map(([k, a]) => src(k, '', 'ref panel').replace(esc(a[0]) + ' ', `<span><strong>${esc(a[0])}</strong><span>${esc(a[3])}</span></span>`)).join('')}</div></section>`
          : '';
      })
      .join('') || '<p>No matching resources. Try another term.</p>';
}
function searchDialog() {
  dialog(
    'Search lessons and glossary',
    `<input type="search" placeholder="Try RPO, Biba or identity…" aria-label="Search study material" id="search" autocomplete="off"><div id="matches"></div>`,
  );
  $('search').oninput = searchContent;
  $('search').focus();
  searchContent();
}
function searchContent() {
  const t = $('search').value.toLowerCase().trim();
  const contains = (...fields) => fields.join(' ').toLowerCase().includes(t);
  const results = [];
  for (const q of cards
    .filter((q) => contains(q.term) || (t && contains(q.stem, q.why)))
    .sort(
      (a, b) =>
        Number(b.term.toLowerCase().includes(t)) - Number(a.term.toLowerCase().includes(t)) ||
        a.term.localeCompare(b.term),
    )) {
    results.push(
      go(
        'lesson/' + q.uid,
        `<span><b>${esc(q.term)}</b><span class="smallprint">${esc(q.stem)} · ${q.uid}</span></span>${icon('right', 15)}`,
        'listbtn',
      ),
    );
  }
  const ls = lessons
    .filter((l) => t && contains(l.title, l.id, l.body, l.tip, l.example, titleFor(l.d), p.notes[l.id] || ''))
    .map((l) => go('lesson/' + l.id, icon('book', 17) + obj(l), 'listbtn'));
  $('matches').innerHTML =
    `<p class="smallprint">${t ? ls.length + ' lessons · ' : ''}${results.length} card entries</p>` +
    [...results.slice(0, 5), ...ls, ...results.slice(5)].join('');
}
function render(scroll = true) {
  if (modal.open) modal.close();
  clearInterval(renderingTimer);
  if (p.active?.until && Date.now() >= p.active.until) {
    finalize(true);
    return;
  }
  let [page, arg] = route();
  if (!page || page === 'content') page = 'home';
  if ((page === 'result' && (!/^\d+$/.test(arg) || !p.runs[+arg])) || (page === 'session' && !p.active))
    page = 'review';
  if (page === 'lesson' && !Object.hasOwn(unit, arg || '')) page = 'learn';
  const section =
    { lesson: 'learn', outline: 'learn', session: p.active?.until ? 'mock' : 'practice', result: 'review' }[
      page
    ] || page;
  setTheme();
  header(section);
  const views = {
    home,
    outline,
    learn,
    lesson,
    cards: flash,
    practice,
    mock,
    review,
    result: results,
    session,
    library,
  };
  const fn = Object.hasOwn(views, page) ? views[page] : home;
  $('content').innerHTML = fn(arg);
  document.title = ($('content').querySelector('h1')?.textContent || 'Home') + ' | CISSP Study Hub';
  if (page === 'practice') {
    updatePractice(true);
    $('domain').onchange = () => updatePractice(true);
    for (const id of ['subject', 'kind', 'scope', 'amt']) $(id).onchange = () => updatePractice();
  }
  if (page === 'mock') {
    showDistribution();
    $('form').onchange = showDistribution;
  }
  if (page === 'result') {
    filterAnswers(arg);
    $('answers').onchange = () => filterAnswers(arg);
  }
  if (page === 'library') {
    showRefs();
    $('group').onchange = showRefs;
    $('refSearch').oninput = showRefs;
  }
  if ($('browse')) $('browse').onchange = () => navigate('learn/' + $('browse').value);
  if ($('note'))
    $('note').oninput = (e) => {
      p.notes[arg] = e.target.value;
      persist();
    };
  if (p.active?.until) {
    tick();
    renderingTimer = setInterval(tick, 1000);
  }
  if (page === 'cards' && arg === 'study' && deck) document.title = 'Flashcards | CISSP Study Hub';
  if (scroll) {
    window.scrollTo(0, 0);
    $('content').focus({ preventScroll: true });
  }
}
function action(a, node) {
  const [type, key] = a.split(':');
  const r = p.active;
  if (r?.until && Date.now() >= r.until) return finalize(true);
  switch (type) {
    case 'route':
      if (modal.open) modal.close();
      navigate(key);
      break;
    case 'theme':
      p.theme = p.theme === 'dark' ? 'light' : 'dark';
      setTheme();
      persist();
      node.innerHTML = icon(p.theme === 'dark' ? 'sun' : 'moon');
      break;
    case 'search':
      searchDialog();
      break;
    case 'more':
      dialog(
        'Study tools',
        `<div class="stack gap">${sections
          .slice(4)
          .map(([k, t, i]) => go(k, icon(i) + t, 'btn soft'))
          .join(
            '',
          )}${go('outline', icon('book') + ' Exam guide', 'btn soft')}${act('settings', 'Study settings', 'btn soft')}</div>`,
      );
      break;
    case 'settings':
      preferences();
      break;
    case 'close':
      modal.close();
      break;
    case 'date':
      dateDialog();
      break;
    case 'setdate':
      if (!$('examdate').reportValidity()) return;
      p.date = $('examdate').value;
      p.mode = $('mode').value;
      persist();
      render(false);
      break;
    case 'export': {
      const u = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' })),
        e = document.createElement('a');
      e.href = u;
      e.download = 'CISSP-study-' + localDay() + '.json';
      e.click();
      setTimeout(() => URL.revokeObjectURL(u), 2000);
      break;
    }
    case 'reset':
      dialog(
        'Clear all local progress?',
        `<p>This removes lessons, notes, card schedules, saved sessions and history from this browser. You can export a backup first.</p><div class="row">${act('export', 'Export first', 'btn soft')}${act('clear', 'Clear local data', 'btn dangerbg')}</div>`,
      );
      break;
    case 'clear':
    case 'import':
      p = type === 'clear' ? newProgress() : imported;
      deck = restoreDeck(p.deck);
      persist();
      modal.close();
      navigate('home');
      break;
    case 'print': {
      const hidden = [...document.querySelectorAll('details.recall:not([open])')];
      hidden.forEach((x) => (x.open = true));
      window.addEventListener('afterprint', () => hidden.forEach((x) => (x.open = false)), { once: true });
      window.print();
      break;
    }
    case 'complete':
      p.read[key] = !p.read[key];
      persist();
      render(false);
      toast(p.read[key] ? 'Lesson marked complete' : 'Lesson reopened');
      break;
    case 'daily':
      createDeck('daily');
      break;
    case 'deck':
      createDeck(key);
      break;
    case 'flip':
      if (deck && deck.i < deck.list.length) {
        deck.flipped = !deck.flipped;
        persist();
        render(false);
      }
      break;
    case 'skipcard':
      deck.skipped.push(deck.list[deck.i]);
      deck.i++;
      deck.flipped = false;
      persist();
      render(false);
      break;
    case 'rate': {
      if (!deck?.flipped) return;
      const q = deck.list[deck.i];
      rateCard(p, q.id, key === 'good');
      if (key === 'good') deck.known++;
      else deck.again.push(q);
      deck.i++;
      deck.flipped = false;
      persist();
      render(false);
      break;
    }
    case 'again':
      deck = {
        i: 0,
        list: shuffle([...deck.again, ...deck.skipped]),
        again: [],
        skipped: [],
        known: 0,
        flipped: false,
      };
      persist();
      render();
      break;
    case 'flag':
      p.flags[key] = !p.flags[key];
      persist();
      if (route()[0] === 'review') render(false);
      else node.outerHTML = bookmark(questions[key]);
      toast(p.flags[key] ? 'Bookmark saved' : 'Bookmark removed');
      break;
    case 'quick':
      startRun('Mixed quiz', mixedQuiz(ed(), p.stats));
      break;
    case 'scenarios':
      startRun(
        'Scenario practice',
        newFirst(
          bank().filter((q) => q.kind === 'case'),
          10,
          p.stats,
        ),
      );
      break;
    case 'decisions':
      startRun('Compare close answers', shuffle(bank().filter((q) => q.alternatives)));
      break;
    case 'diagnostic':
      planDiagnostic();
      break;
    case 'quizd':
      startRun('Domain ' + key + ' quiz', varied(inDomain(bank(), key), 10));
      break;
    case 'lessonquiz':
      startRun(unit[key].title, shuffle(lessonQs(key)));
      break;
    case 'updatequiz':
      startRun('2027 transition', shuffle(pool.filter((q) => q.year === 2027)), 0, 2027);
      break;
    case 'shortmock':
      startRun('Domain ' + key + ' exam', newFirst(inDomain(bank(), key), 20, p.stats), 24);
      break;
    case 'retry':
      startRun('Missed questions', shuffle(missed()));
      break;
    case 'fresh':
      startRun(
        'Unattempted questions',
        varied(
          bank().filter((q) => !p.stats[q.id]),
          10,
        ),
      );
      break;
    case 'savedquiz':
      startRun('Bookmarked questions', shuffle(pool.filter((q) => p.flags[q.id])));
      break;
    case 'startcustom': {
      const list = customItems(),
        qty = Math.min(list.length, +$('amt').value);
      const label = $('subject').value
        ? unit[$('subject').value].title
        : $('domain').value !== '0'
          ? 'Domain ' + $('domain').value + ' practice'
          : 'Mixed practice';
      startRun(label, varied(list, qty));
      break;
    }
    case 'startmock': {
      const { label, n, minutes, form } = formatInfo();
      startRun(label, mockQuestions(ed(), n, form, p.stats), minutes);
      break;
    }
    case 'option':
      if (!r || r.answers[r.pos] != null) return;
      r.selected = Number(key);
      persist();
      render(false);
      break;
    case 'mark': {
      const id = r.ids[r.pos];
      r.marked = r.marked.includes(id) ? r.marked.filter((x) => x !== id) : [...r.marked, id];
      persist();
      render(false);
      break;
    }
    case 'submit':
      submit();
      break;
    case 'end': {
      const unanswered = r.ids.length - r.answers.length;
      dialog(
        'End this session?',
        `<p>${r.until ? 'All ' + unanswered + ' unsubmitted answers will count as missed. A selected answer only counts after you lock it.' : 'Only answers already checked will be scored. Unseen questions will stay unattempted.'}</p><div class="row">${act('close', 'Continue', 'btn soft')}${act('endnow', r.until ? 'Submit exam' : r.answers.length ? 'Score checked answers' : 'Discard session')}</div>`,
      );
      break;
    }
    case 'endnow':
      if (!r.until) {
        if (!r.answers.length) {
          p.active = null;
          persist();
          modal.close();
          navigate('practice');
          break;
        }
        r.ids = r.ids.slice(0, r.answers.length);
        r.marked = r.marked.filter((x) => r.ids.includes(x));
      }
      finalize();
      break;
    case 'jumpanswers':
      $('answers').focus({ preventScroll: true });
      $('answers').scrollIntoView({ block: 'center' });
      break;
    case 'related': {
      const past = key === 'review' ? null : p.runs[Number(key)];
      const ids = past ? score(past).wrong : missed().map((q) => q.id);
      const version = past ? past.version : ed();
      startRun('New scenarios on missed topics', balanced(relatedItems(ids, version), 10), 0, version);
      break;
    }
    case 'errors':
    case 'flagged':
    case 'blanks':
    case 'redo': {
      const old = p.runs[Number(key)];
      const [label, ids] = {
        errors: ['Retry missed', score(old).wrong],
        blanks: ['Unanswered practice', score(old).unanswered],
        flagged: ['Flagged practice', old.marked],
        redo: [old.until ? old.label : 'Repeat set', old.ids],
      }[type];
      const minutes = type === 'redo' && old.until ? (old.until - old.start) / 60000 : 0;
      startRun(label, shuffle(ids.map((id) => questions[id])), minutes, old.version);
      break;
    }
  }
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-a]');
  if (a && !a.disabled) {
    action(a.dataset.a, a);
    return;
  }
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor?.hash === '#content') {
    e.preventDefault();
    $('content').focus();
    return;
  }
  if (anchor && modal.open) {
    modal.close();
    if (anchor.hash === location.hash) render();
  }
});
document.addEventListener('keydown', (e) => {
  if (modal.open || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName))
    return;
  if (e.key === '/') {
    e.preventDefault();
    searchDialog();
    return;
  }
  if (route()[0] === 'session' && p.active) {
    const pos = 'abcd'.indexOf(e.key.toLowerCase());
    if (pos !== -1 && e.key.length === 1) action('option:' + p.active.order[p.active.pos][pos]);
    else if (e.key === 'Enter' && !e.target.closest('button,a,summary')) {
      e.preventDefault();
      if (!e.repeat) submit();
    }
  }
  if (
    route()[0] === 'cards' &&
    route()[1] === 'study' &&
    deck &&
    deck.i < deck.list.length &&
    !e.target.closest('button,a') &&
    e.key === ' '
  ) {
    e.preventDefault();
    action('flip');
  }
});
window.addEventListener('hashchange', () => render());
window.addEventListener('storage', (e) => {
  if (e.key === progressKey && e.newValue) {
    try {
      const change = JSON.parse(e.newValue);
      if (change.version === 1) {
        p = change;
        deck = restoreDeck(p.deck);
        render(false);
      }
    } catch {}
  }
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) tick();
});
render();
