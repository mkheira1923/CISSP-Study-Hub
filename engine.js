'use strict';
// Only local date strings take part in the blueprint switch. No UTC midnight rollover.
const CUTOVER = '2027-04-15',
  CHECKED = '2026-12-25';
const names = [
  'Security and Risk Management',
  'Asset Security',
  'Security Architecture and Engineering',
  'Communication and Network Security',
  'Identity and Access Management',
  'Security Assessment and Testing',
  'Security Operations',
  'Software Development Security',
];
const domains = [1, 2, 3, 4, 5, 6, 7, 8];
const emphasis = [
  'Build ongoing oversight into governance. When a team introduces AI, evaluate affected people, obtain stakeholder feedback and measure whether staff behavior changes.',
  'Include retention and retirement in asset management. A cloud-native application protection platform (CNAPP) combines several controls for cloud posture and workloads.',
  'Consider operational technology, autonomous systems and assurance of AI training data. Add hardware key custody and planning for post-quantum migration to your review.',
  'Review how software-defined security changes network architecture. A single change to central policy may affect many independent locations.',
  'Connect provisioning, review and revocation. Distinguish the sign-in decision from a resource decision that may change with device or session context.',
  'Use audit as well as test evidence. Turn observations into findings with business impact, ownership and a way to verify closure.',
  'Compare SIEM, SOAR, EDR and XDR. Test immutable backups, warm site readiness and actual restoration times against targets.',
  'Know where the Secure Software Development Framework (SSDF) fits. Connect release-specific component lists to risk decisions and move feedback earlier in delivery.',
];
const bigIdea = [
  'Who owns the risk, what could be lost, and who can decide?',
  'Follow a record from initial collection to verified disposal.',
  'Choose controls based on what must remain trustworthy, including during failure.',
  'Draw where traffic flows, who can see it and where policy is enforced.',
  'Separate proving identity from deciding which action is allowed.',
  'Decide what evidence would actually establish the claim.',
  'Choose the next safe action, then verify that the business can recover.',
  'Prevent recurring defects and check what reaches production.',
];
const weights = {
  2024: [16, 10, 13, 13, 13, 12, 13, 10],
  2027: [13.6, 12, 12.8, 12.8, 13.6, 11.2, 12.8, 11.2],
};
const localDay = (d = new Date()) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join(
    '-',
  );
const editionFor = (day) => (day >= CUTOVER ? 2027 : 2024);
const domainName = (d, v) =>
  d === 1 && v === 2027 ? 'Security Governance and Risk Management' : names[d - 1];
const progressKey = 'CISSP.StudyHub.v1';
const newProgress = () => ({
  version: 1,
  read: {},
  cards: {},
  stats: {},
  flags: {},
  runs: [],
  active: null,
  theme: 'light',
  date: '',
  mode: 'auto',
  resume: '',
  notes: {},
});
const indexById = (list) => Object.fromEntries(list.map((v) => [v.id, v]));
const unit = indexById(lessons);
const pool = [],
  cards = [];
for (const l of lessons) {
  l.d = Number(l.id[0]);
  l.objective = l.id.replace(/[a-z]$/, '');
  l.cards.forEach(([term, stem, why], j) => {
    const id = l.id + 'c' + j;
    const item = {
      id,
      uid: l.id,
      d: l.d,
      kind: 'recall',
      stem,
      options: l.cards.map((x) => x[0]),
      key: j,
      why,
      term,
    };
    pool.push(item);
    cards.push(item);
  });
  l.cases.forEach(([stem, right, a, b, c, why, extra], j) =>
    pool.push({
      id: l.id + 's' + j,
      uid: l.id,
      d: l.d,
      kind: 'case',
      stem,
      options: [right, a, b, c],
      key: 0,
      why,
      year: typeof extra === 'number' ? extra : undefined,
      alternatives: Array.isArray(extra) ? extra : undefined,
    }),
  );
}
const questions = indexById(pool);
const available = (year) => pool.filter((q) => !q.year || q.year === year);
const chapters = [
  'Governance and policy',
  'Personnel and risk',
  'Business continuity',
  'Law and compliance',
  'Asset protection',
  'Cryptography fundamentals',
  'PKI and applications',
  'Models and design',
  'Architecture risks',
  'Physical security',
  'Networking fundamentals',
  'Secure channels',
  'Identity and authentication',
  'Access control',
  'Assessment and testing',
  'Operations',
  'Incident response',
  'Disaster recovery',
  'Investigations and ethics',
  'Secure development',
  'Application security',
];
const shuffle = (arr, random = Math.random) => {
  let out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
const pct = (n, t) => (t ? Math.round((100 * n) / t) : 0);
function allocation(version, n) {
  const fractional = weights[version].map((w) => (w * n) / 100);
  const counts = fractional.map(Math.floor);
  const remaining = n - counts.reduce((s, x) => s + x, 0);
  fractional
    .map((f, i) => [i, Math.round((f - counts[i]) * 1e6)])
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, remaining)
    .forEach(([i]) => counts[i]++);
  return counts;
}
// Stable independent forms use disjoint slices. A second pass over a lesson follows coverage of other lessons.
function balanced(items, n, random = Math.random) {
  const mix = shuffle(items, random),
    groups = new Map(),
    order = [];
  for (const q of mix) {
    if (!groups.has(q.uid)) groups.set(q.uid, []);
    groups.get(q.uid).push(q);
  }
  for (const group of groups.values())
    group.sort((a, b) => Number(b.kind === 'case') - Number(a.kind === 'case'));
  while (order.length < mix.length)
    for (const group of groups.values()) if (group.length) order.push(group.shift());
  return order.slice(0, n);
}
function seeded(n) {
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
// Keep the short mixed quiz broad, even for domains with very few lessons.
function mixedQuiz(version, stats) {
  const candidates = available(version);
  const picked = [];
  const take = (kind, d) => {
    const choices = shuffle(
      candidates.filter((q) => q.kind === kind && (!d || q.d === d) && !picked.some((x) => x.uid === q.uid)),
    );
    picked.push(choices.find((q) => !stats[q.id]) || choices[0]);
  };
  shuffle(domains).forEach((d, i) => take(i < 6 ? 'case' : 'recall', d));
  take('recall');
  take('recall');
  return shuffle(picked);
}
// Apply this within a domain so coverage stays fixed as the learner makes progress.
function newFirst(items, n, stats) {
  const fresh = items.filter((q) => !stats[q.id]);
  const unique = balanced(fresh, n);
  if (unique.length === n) return unique;
  const seen = balanced(
    items.filter((q) => stats[q.id]),
    items.length,
  );
  seen.sort((a, b) => stats[a.id].time - stats[b.id].time);
  return shuffle([...unique, ...seen.slice(0, n - unique.length)]);
}
function mockQuestions(version, n, form = 'mix', stats = {}) {
  const counts = allocation(version, n),
    bank = available(version);
  return shuffle(
    domains.flatMap((d, i) => {
      const choose = bank.filter((q) => q.d === d),
        k = counts[i];
      if (form === 'mix') return newFirst(choose, k, stats);
      const rng = seeded(42131 + version + d);
      // New comparison exercises must not change the two existing fixed forms.
      const order = balanced(
        choose.filter((q) => !q.alternatives),
        choose.length,
        rng,
      );
      // Share scenarios and recall questions across the two forms.
      const cases = order.filter((q) => q.kind === 'case'),
        facts = order.filter((q) => q.kind === 'recall');
      const result = [[], []];
      for (const list of [cases, facts])
        for (const q of list) {
          const slot = result[0].length <= result[1].length ? 0 : 1;
          if (result[slot].length < k) result[slot].push(q);
        }
      return result[form === 'A' ? 0 : 1];
    }),
  );
}
function buildRun(label, items, version, minutes = 0) {
  const now = Date.now();
  return {
    label,
    version,
    start: now,
    until: minutes ? now + minutes * 60000 : 0,
    ids: items.map((q) => q.id),
    order: items.map(() => shuffle([0, 1, 2, 3])),
    answers: [],
    pos: 0,
    selected: null,
    marked: [],
  };
}
function score(run) {
  let correct = 0,
    wrong = [],
    unanswered = [],
    byDomain = {},
    byLesson = {};
  run.ids.forEach((id, i) => {
    const q = questions[id],
      good = run.answers[i] === q.key;
    if (good) correct++;
    else if (run.answers[i] == null) unanswered.push(id);
    else wrong.push(id);
    for (const [map, key] of [
      [byDomain, q.d],
      [byLesson, q.uid],
    ]) {
      const tally = (map[key] ||= { n: 0, c: 0 });
      tally.n++;
      if (good) tally.c++;
    }
  });
  return { correct, wrong, unanswered, byDomain, byLesson, percent: pct(correct, run.ids.length) };
}
function finishRun(p, run, now = Date.now()) {
  const result = score(run);
  for (const [i, id] of run.ids.entries()) {
    // Blanks cost points on this timed form but give no evidence about knowledge.
    if (run.answers[i] == null) continue;
    const stat = (p.stats[id] ||= { attempt: 0, right: 0 });
    stat.attempt++;
    stat.ok = run.answers[i] === questions[id].key;
    if (stat.ok) stat.right++;
    stat.time = now;
  }
  run.end = now;
  run.separateBlanks = true;
  delete run.order;
  delete run.selected;
  p.runs.unshift(run);
  p.runs.length = Math.min(50, p.runs.length);
  p.active = null;
  return result;
}
// Repair earlier timed sessions only where retained history proves the prior
// attempt count and answer. Never erase older work outside the history window.
function separateOldBlanks(progress) {
  const legacy = progress.runs.filter((r) => r.until && !r.separateBlanks);
  if (!legacy.length) return;
  const blanks = new Set(legacy.flatMap((r) => score(r).unanswered));
  for (const id of blanks) {
    const stat = progress.stats[id];
    if (!stat) continue;
    const history = progress.runs.filter(
      (r) => r.ids.includes(id) && (!r.separateBlanks || r.answers[r.ids.indexOf(id)] != null),
    );
    if (history.length !== stat.attempt) continue;
    const done = history.filter((r) => r.answers[r.ids.indexOf(id)] != null);
    if (!done.length) delete progress.stats[id];
    else {
      const latest = done[0];
      stat.attempt = done.length;
      stat.time = latest.end;
      stat.ok = latest.answers[latest.ids.indexOf(id)] === questions[id].key;
    }
  }
  for (const r of legacy) r.separateBlanks = true;
}
function rateCard(p, id, good, now = Date.now()) {
  const prior = p.cards[id]?.level || 0;
  const level = good ? Math.min(6, prior + 1) : 0;
  const due = now + (level ? [0, 1, 3, 7, 14, 30, 60][level] * 86400000 : 600000);
  p.cards[id] = { level, due };
  return due;
}
