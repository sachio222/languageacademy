// The rows of the lesson contract: the list the checker reads (lesson.rows.json) and the page it mirrors
// (docs/contracts/lesson.md, section 3). The page is never written by a tool; pageRows reads its two tables and its
// version line, so a test can hold the list and the page together.
//
// Each row has one of three levels, and the level is data (the `level` field of lesson.rows.json):
//   blocks    a script checks it; a FAILED result outside a locked lesson makes contract:check exit 1
//   judged    a person decides; the checker prints "needs a reviewer" with what it could count, and never fails on it
//   reported  a number or a share to watch; it never fails
// A check says what it found; atLevel turns that into the row's result at the row's level. No check names a level.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(HERE, '..', '..');
export const PAGE = join(REPO_ROOT, 'docs', 'contracts', 'lesson.md');
export const ROWS_FILE = join(HERE, 'lesson.rows.json');

export const STAGES = ['planned', 'unit', 'written'];
export const LEVELS = ['blocks', 'judged', 'reported'];
export const CHECKS = ['script', 'reviewer', 'native reader', 'not built'];
export const STATUSES = ['PROVEN', 'FAILED', 'UNKNOWN'];
export const NEEDS_REVIEWER = 'needs a reviewer';

/** The row list: [{ name, stage, level, check, settledBy?, note? }]. */
export const readRows = (file = ROWS_FILE) => JSON.parse(readFileSync(file, 'utf8')).rows;

/**
 * What a check found, as the result of a row at the row's level.
 *   row    { name, level, settledBy? }   a line of lesson.rows.json
 *   found  { status, evidence, data?, value?, counted? }
 *            status   PROVEN, FAILED or UNKNOWN; null for a number with no pass or fail
 *            value    the number or share in a few words, for a table cell
 *            counted  true when status is UNKNOWN and a number was counted all the same
 *   locked the lesson is locked (for a unit-level row: every teaching lesson of the unit is)
 * -> { status, level, evidence, value?, data?, met?, settledBy?, locked? }
 *   blocks    status as found. FAILED in a locked lesson carries locked: true ("locked: reported").
 *   judged    status UNKNOWN whatever the script counted, with settledBy; the evidence opens "needs a reviewer".
 *   reported  status null and met: true (the promise holds), false (it does not) or null (a bare number). UNKNOWN
 *             only when nothing could be counted.
 */
export function atLevel(row, found, { locked = false } = {}) {
  if (!LEVELS.includes(row.level)) throw new Error(`row ${row.name}: level "${row.level}" is none of ${LEVELS.join(', ')}`);
  const rest = { ...(found.value !== undefined ? { value: found.value } : {}), ...(found.data ? { data: found.data } : {}) };
  if (row.level === 'judged') return { status: 'UNKNOWN', level: row.level, evidence: `${NEEDS_REVIEWER}. ${found.evidence}`, ...rest, settledBy: row.settledBy ?? 'a reviewer' };
  if (row.level === 'reported') {
    if (found.status === 'UNKNOWN' && !found.counted) return { status: 'UNKNOWN', level: row.level, evidence: found.evidence, ...rest };
    return { status: null, level: row.level, evidence: found.evidence, ...rest, met: found.status === 'PROVEN' ? true : found.status === 'FAILED' ? false : null };
  }
  return {
    status: found.status, level: row.level, evidence: found.evidence, ...rest,
    ...(found.status === 'UNKNOWN' && row.settledBy ? { settledBy: row.settledBy } : {}),
    ...(found.status === 'FAILED' && locked ? { locked: true } : {}),
  };
}

/**
 * The row names of the page's "As planned" and "As written" tables, each row's level (the first word of its last
 * cell, "If it fails"), and the page's version line (the first line of text under its title). A row is a table line
 * whose first cell starts with a name in backticks.
 */
export function pageRows(markdown) {
  const out = { planned: [], written: [], version: '', levels: {} };
  let table = null;
  for (const line of String(markdown).split('\n')) {
    if (!out.version && line.trim() && !line.startsWith('#')) out.version = line.trim();
    const h = /^(#{2,3}) (.*)$/.exec(line);
    if (h) { table = /^As planned\b/.test(h[2]) ? 'planned' : /^As written\b/.test(h[2]) ? 'written' : null; continue; }
    const row = table && /^\| `([a-z][a-z0-9-]*)`/.exec(line);
    if (!row) continue;
    out[table].push(row[1]);
    const cells = line.replace(/\|\s*$/, '').split('|');
    out.levels[row[1]] = /^[a-z]+/.exec(cells.at(-1).trim())?.[0] ?? '';
  }
  return out;
}
