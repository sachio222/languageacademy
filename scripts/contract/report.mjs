// Runs the "as planned" rows over the units of a plan and writes what they show: one Markdown proof table and one
// JSON file for each unit, and a summary of all the units checked.
//
// checkPlan({ ctx, order, units?, sources?, orderFile?, rows? }) -> results
//   rows              the row list (default: lesson.rows.json). Each row's level comes from it.
//   results.units[]   { unit, lessons: [{ key, name, locked, rows }], rows: { 'forms-in-a-row', 'comes-back' }, counts }
//   results.counts    { lessons, PROVEN, FAILED, UNKNOWN, blocking, lockedReported, needsReviewer, reported }
//                     blocking: FAILED rows at level blocks, outside locked lessons. lockedReported: the same rows
//                     inside locked lessons ("locked: reported"). needsReviewer: the UNKNOWN rows at level judged.
//                     reported: rows at level reported that gave their number (they are no pass and no fail).
// exitCode(results)  0 when no row at level blocks FAILED outside a locked lesson, 1 otherwise. Judged and reported
//                    rows never change it. UNKNOWN is not a pass and does not fail the run; the summary line says
//                    how many rows are UNKNOWN.
// blockingFailures(results) -> [{ unit, lessonNumber, title, lesson, row, evidence, items }]  the rows the exit code counts
// summaryLine(results), renderUnit(results, unit), renderSummary(results), writeResults(results, outDir) -> [file]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { countReuse } from './comes-back.mjs';
import { checkLesson, checkUnit, lessonName, makePlan } from './planned.mjs';
import { NEEDS_REVIEWER, PAGE, REPO_ROOT, pageRows, readRows } from './rows.mjs';

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const zero = () => ({ PROVEN: 0, FAILED: 0, UNKNOWN: 0, blocking: 0, lockedReported: 0, needsReviewer: 0, reported: 0 });
function tally(counts, r) {
  if (r.status === null) { counts.reported += 1; return; } // a number with no pass or fail
  counts[r.status] += 1;
  if (r.status === 'UNKNOWN' && r.level === 'judged') counts.needsReviewer += 1;
  if (r.status === 'FAILED' && r.level === 'blocks') counts[r.locked ? 'lockedReported' : 'blocking'] += 1;
}
const add = (a, b) => { for (const k of Object.keys(b)) a[k] = (a[k] ?? 0) + b[k]; return a; };

export function checkPlan({ ctx, order, units, sources = {}, orderFile = null, rows = readRows() }) {
  const plan = makePlan({ ctx, order, sources, rows });
  const comesBack = plan.unavailable ? null : countReuse({ ctx, order, texts: sources.reuseTexts ?? [] });
  const out = [];
  for (const unit of units ?? plan.units) {
    const lessons = plan.teachingOf(unit).map((l) => ({ key: l.key, unit: l.unit, lesson: l.lesson, title: l.title, name: lessonName(l), locked: l.locked, rows: checkLesson(plan, l) }));
    const unitRows = checkUnit(plan, unit, { comesBack });
    const counts = { lessons: lessons.length, ...zero() };
    for (const l of lessons) { l.counts = zero(); for (const r of Object.values(l.rows)) tally(l.counts, r); add(counts, l.counts); }
    for (const r of Object.values(unitRows)) tally(counts, r);
    out.push({ unit, lessons, rows: unitRows, counts });
  }
  const counts = out.reduce((a, u) => add(a, u.counts), { lessons: 0, ...zero() });
  return {
    lang: ctx.lang,
    contract: { page: relative(REPO_ROOT, PAGE), version: pageRows(readFileSync(PAGE, 'utf8')).version },
    orderFile, gaps: sources.gaps ?? [], unavailable: plan.unavailable,
    rowList: rows.map(({ name, stage, level, check, settledBy }) => ({ name, stage, level, check, ...(settledBy ? { settledBy } : {}) })),
    units: out, counts,
  };
}

export const exitCode = (results) => (results.counts.blocking > 0 ? 1 : 0);

// the words or forms a failing row names, where its data lists them
const itemsOf = (r) => (r.data?.misses ?? []).map((m) => m.word ?? m.form).filter(Boolean);
function failures(results, locked) {
  const out = [];
  const is = (r) => r.status === 'FAILED' && r.level === 'blocks' && !!r.locked === locked;
  for (const u of results.units) {
    for (const [row, r] of Object.entries(u.rows)) if (is(r)) out.push({ unit: u.unit, lessonNumber: null, title: null, lesson: `Unit ${u.unit}`, row, evidence: r.evidence, items: itemsOf(r) });
    for (const l of u.lessons) for (const [row, r] of Object.entries(l.rows)) if (is(r)) out.push({ unit: l.unit, lessonNumber: l.lesson, title: l.title, lesson: l.name, row, evidence: r.evidence, items: itemsOf(r) });
  }
  return out;
}
/** Every FAILED row at level blocks outside a locked lesson: what the exit code counts. */
export const blockingFailures = (results) => failures(results, false);
/** The same rows inside locked lessons: shown as "locked: reported", and not counted by the exit code. */
export const lockedFailures = (results) => failures(results, true);

const failedParts = (c) => {
  const parts = [c.blocking ? `${c.blocking} block` : null, c.lockedReported ? `${c.lockedReported} locked: reported` : null].filter(Boolean);
  return parts.length ? ` (${parts.join(', ')})` : '';
};
const countsLine = (c) => `${plural(c.PROVEN, 'row')} PROVEN, ${c.FAILED} FAILED${failedParts(c)}, ${c.UNKNOWN} UNKNOWN${c.needsReviewer ? ` (${c.needsReviewer} ${c.needsReviewer === 1 ? 'needs' : 'need'} a reviewer)` : ''}, ${c.reported} reported as numbers`;
const unitsLabel = (results) => { const us = results.units.map((u) => u.unit); return us.length === 1 ? `Unit ${us[0]}` : `Units ${us[0]} to ${us.at(-1)}`; };

export function summaryLine(results) {
  return `${results.lang}, ${unitsLabel(results)}, as planned: ${plural(results.counts.lessons, 'teaching lesson')}; ${countsLine(results.counts)}. UNKNOWN is not a pass. The "as written" rows were checked on no lesson.`;
}

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const tick = (name) => `\`${name}\``;
// a result's status as a table cell
const statusOf = (r) => (r.status === 'FAILED' ? `FAILED, ${r.locked ? 'locked: reported' : 'blocks'}` : r.status === null ? 'reported' : r.level === 'judged' ? NEEDS_REVIEWER : r.status);
// a reported or judged result as one short cell: its number, where it has one
const valueOf = (r) => (r.level === 'judged' ? `${NEEDS_REVIEWER}${r.value ? `: ${r.value}` : ''}` : r.status === 'UNKNOWN' ? 'UNKNOWN' : r.value ?? 'reported');
const namesAt = (results, level) => results.rowList.filter((r) => r.stage === 'planned' && r.level === level).map((r) => r.name);

function writtenRows(results) {
  return results.rowList.filter((r) => r.stage === 'written').map((r) => ({
    name: r.name, level: r.level, status: r.level === 'judged' ? NEEDS_REVIEWER : 'UNKNOWN',
    why: r.check === 'script' ? 'the check is built and passes its tests on test lessons; it was run on no written lesson'
      : r.check === 'not built' ? 'the check for this row is not built yet'
        : `no script settles this row; ${r.settledBy ?? 'a native-speaker reader'} settles it`,
  }));
}

export function renderUnit(results, unit) {
  const u = results.units.find((x) => x.unit === unit);
  const has = (names) => names.filter((n) => u.lessons.some((l) => l.rows[n]));
  const lines = [
    `# Lesson contract, as planned: ${results.lang}, Unit ${unit}`, '',
    `Contract page: \`${results.contract.page}\`. ${results.contract.version}`, '',
    ...(results.orderFile ? [`Order file: \`${results.orderFile}\``, ''] : []),
    `${plural(u.counts.lessons, 'teaching lesson')}; ${countsLine(u.counts)}. UNKNOWN is not a pass.`, '',
    ...(results.unavailable ? [`Some rows could not be read: ${results.unavailable}.`, ''] : []),
    '## Unit level', '', '| Row | Level | Status | Evidence |', '|---|---|---|---|',
    ...Object.entries(u.rows).map(([name, r]) => `| ${tick(name)} | ${r.level} | ${statusOf(r)} | ${cell(r.evidence)} |`), '',
  ];

  // rows that block: every one that is not proven
  const open = u.lessons.flatMap((l) => Object.entries(l.rows).filter(([, r]) => r.level === 'blocks' && r.status !== 'PROVEN').map(([name, r]) => `| ${cell(l.name)} | ${tick(name)} | ${statusOf(r)} | ${cell(r.evidence)} |`));
  lines.push('## Rows that block', '', ...(open.length ? ['| Lesson | Row | Status | Evidence |', '|---|---|---|---|', ...open] : ['Every row that blocks is PROVEN for every lesson.']), '');

  // reported rows: a number for each lesson, then the promises not kept
  const reported = has(namesAt(results, 'reported'));
  if (reported.length) {
    const notKept = u.lessons.flatMap((l) => reported.filter((n) => l.rows[n] && l.rows[n].met !== true).map((n) => `| ${cell(l.name)} | ${tick(n)} | ${cell(l.rows[n].evidence)} |`));
    lines.push('## Reported', '', 'Numbers and shares to watch. None of them fails a lesson.', '',
      `| Lesson | ${reported.map(tick).join(' | ')} |`, `|---|${reported.map(() => '---').join('|')}|`,
      ...u.lessons.map((l) => `| ${cell(l.name)} | ${reported.map((n) => cell(l.rows[n] ? valueOf(l.rows[n]) : '')).join(' | ')} |`), '',
      ...(notKept.length ? ['Where the promise is not kept, or not yet:', '', '| Lesson | Row | What was counted |', '|---|---|---|', ...notKept, ''] : []));
  }

  // judged rows: a person decides
  const judged = has(namesAt(results, 'judged'));
  if (judged.length) {
    lines.push('## Needs a reviewer', '', 'A person decides these rows. Where a script could count something, the count follows.', '',
      `| Lesson | ${judged.map(tick).join(' | ')} |`, `|---|${judged.map(() => '---').join('|')}|`,
      ...u.lessons.map((l) => `| ${cell(l.name)} | ${judged.map((n) => cell(l.rows[n] ? valueOf(l.rows[n]) : '')).join(' | ')} |`), '');
  }

  lines.push('## Rows by lesson', '', '| Lesson | Locked | PROVEN | FAILED | UNKNOWN | Reported as numbers |', '|---|---|---|---|---|---|', ...u.lessons.map((l) => `| ${cell(l.name)} | ${l.locked ? 'yes' : ''} | ${l.counts.PROVEN} | ${l.counts.FAILED} | ${l.counts.UNKNOWN} | ${l.counts.reported} |`), '');
  lines.push('## As written', '', 'No written lesson was read on this run, so no row below has a result for any lesson of the unit.', '', '| Row | Level | Status | Why |', '|---|---|---|---|', ...writtenRows(results).map((r) => `| ${tick(r.name)} | ${r.level} | ${r.status} | ${r.why} |`), '');
  return lines.join('\n');
}

/**
 * Counts of each lesson-level row over a set of lessons:
 * { row: { level, PROVEN, FAILED, UNKNOWN, kept, notKept, open } }. kept, notKept and open count a reported row's
 * numbers: the promise holds, does not hold, or the number is a bare count or not final.
 */
export function byRow(lessons) {
  const out = {};
  for (const l of lessons) for (const [name, r] of Object.entries(l.rows)) {
    out[name] ??= { level: r.level, PROVEN: 0, FAILED: 0, UNKNOWN: 0, kept: 0, notKept: 0, open: 0 };
    if (r.status === null) out[name][r.met === true ? 'kept' : r.met === false ? 'notKept' : 'open'] += 1;
    else out[name][r.status] += 1;
  }
  return out;
}

export function summaryData(results) {
  const lessons = results.units.flatMap((u) => u.lessons);
  const sum = (u, f) => u.lessons.reduce((n, l) => n + f(l), 0);
  return {
    lang: results.lang, contract: results.contract, orderFile: results.orderFile, gaps: results.gaps, counts: results.counts,
    blocking: blockingFailures(results), lockedReported: lockedFailures(results),
    rows: { all: byRow(lessons), locked: byRow(lessons.filter((l) => l.locked)), notLocked: byRow(lessons.filter((l) => !l.locked)) },
    lessons: { all: lessons.length, locked: lessons.filter((l) => l.locked).length },
    units: results.units.map((u) => ({
      unit: u.unit, counts: u.counts,
      formsInARow: u.rows['forms-in-a-row']?.data?.most ?? null, formsInARowLessons: u.rows['forms-in-a-row']?.data?.lessons ?? [],
      comesBack: u.rows['comes-back'] ? valueOf(u.rows['comes-back']) : null,
      comesBackShare: u.rows['comes-back']?.data?.share ?? null,
      listed: sum(u, (l) => l.rows['words-in-examples']?.data?.listed ?? 0),
      inNoExample: sum(u, (l) => l.rows['words-in-examples']?.data?.uncovered.length ?? 0),
      firstByRule: sum(u, (l) => l.rows.forms?.data?.firstByRule ?? 0),
      formsReported: sum(u, (l) => l.rows.forms?.data?.reported?.length ?? 0),
    })),
  };
}

export function renderSummary(results) {
  const s = summaryData(results);
  const table = (rows) => ['| Row | Level | PROVEN | FAILED | UNKNOWN | Reported: promise kept | Reported: not kept | Reported: open |', '|---|---|---|---|---|---|---|---|', ...Object.entries(rows).map(([name, c]) => `| ${tick(name)} | ${c.level} | ${c.PROVEN} | ${c.FAILED} | ${c.UNKNOWN} | ${c.kept} | ${c.notKept} | ${c.open} |`)];
  const failed = (list) => (list.length ? ['| Lesson | Row | What failed |', '|---|---|---|', ...list.map((f) => `| ${cell(f.lesson)} | ${tick(f.row)} | ${cell(f.evidence)} |`)] : ['None.']);
  return [
    `# Lesson contract, as planned: ${results.lang}, ${unitsLabel(results)}`, '',
    `Contract page: \`${results.contract.page}\`. ${results.contract.version}`, '',
    ...(results.orderFile ? [`Order file: \`${results.orderFile}\``, ''] : []),
    summaryLine(results), '',
    'Only a row at level blocks can fail, and only its failures outside locked lessons set the exit code. A judged row needs a reviewer. A reported row is a number or a share.', '',
    ...(s.gaps.length ? ['## Where the plan data and the tools differ', '', ...s.gaps.map((g) => `- ${g}`), ''] : []),
    `## Blocking failures (${s.blocking.length})`, '', ...failed(s.blocking), '',
    `## Locked: reported (${s.lockedReported.length})`, '', ...failed(s.lockedReported), '',
    `## Rows, locked lessons (${s.lessons.locked})`, '', ...table(s.rows.locked), '',
    `## Rows, other lessons (${s.lessons.all - s.lessons.locked})`, '', ...table(s.rows.notLocked), '',
    '## By unit', '', '| Unit | Lessons | PROVEN | FAILED | Block | UNKNOWN | `comes-back` | `forms-in-a-row` | Listed words in an example | Forms first made by rule | Forms made by a rule taught in words |', '|---|---|---|---|---|---|---|---|---|---|---|',
    ...s.units.map((u) => `| ${u.unit} | ${u.counts.lessons} | ${u.counts.PROVEN} | ${u.counts.FAILED} | ${u.counts.blocking} | ${u.counts.UNKNOWN} | ${u.comesBack ?? ''} | ${u.formsInARow ?? ''} | ${u.listed - u.inNoExample} of ${u.listed} | ${u.firstByRule} | ${u.formsReported} |`), '',
  ].join('\n');
}

export function writeResults(results, outDir) {
  const dir = join(outDir, results.lang);
  mkdirSync(dir, { recursive: true });
  const files = [];
  const put = (name, text) => { const f = join(dir, name); writeFileSync(f, text); files.push(f); };
  for (const u of results.units) {
    put(`unit${u.unit}.md`, renderUnit(results, u.unit));
    put(`unit${u.unit}.json`, `${JSON.stringify({ lang: results.lang, contract: results.contract, orderFile: results.orderFile, ...u }, null, 1)}\n`);
  }
  // the summary is of a whole plan: a run on one unit leaves it as it is
  if (results.units.length > 1) {
    put('summary.md', renderSummary(results));
    put('summary.json', `${JSON.stringify(summaryData(results), null, 1)}\n`);
  }
  return files;
}
