#!/usr/bin/env bash
# Rerun every check of the course plan from a clean copy of one commit, and print one line per claim:
# PROVEN (the check ran and showed the claim), FAILED (it ran and showed the opposite) or UNKNOWN (it could not run).
#
#   review/rerun.sh <commit> --freq <dir> [--repo <git repository>] [--work <dir>] [--keep]
#
#   <commit>       the commit to check, as a hash or any name git knows
#   --freq <dir>   the folder that holds the frequency files, fr.tsv and nb.tsv. They are not in the repository;
#                  each is checked against the sha256 its pack pins before any run. A missing file turns the claims
#                  that need it into UNKNOWN.
#   --repo <dir>   the git repository to export from (default: the repository this script is in)
#   --work <dir>   where to put the clean copy and the logs (default: a new temporary folder)
#   --keep         keep the clean copy afterwards (the logs are always kept)
#
# What it does: exports <commit> with `git archive` into <work>/repo (no working-tree file can leak in), installs the
# locked dependencies with `pnpm install --frozen-lockfile --ignore-scripts` (no dependency's install script runs; the
# ones that would have run are listed as FLAG lines), then runs each check from <work>/src and saves its output in
# <work>/logs. Every check reads files only; nothing is sent anywhere except the package download pnpm makes.
#
# Exit: 0 every claim PROVEN; 1 at least one FAILED; 3 none FAILED but at least one UNKNOWN; 2 bad input.
set -u

usage() { sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }

COMMIT=""; FREQ=""; REPO=""; WORK=""; KEEP=0
while [ $# -gt 0 ]; do
  case "$1" in
    --freq) FREQ="${2:-}"; shift 2 ;;
    --repo) REPO="${2:-}"; shift 2 ;;
    --work) WORK="${2:-}"; shift 2 ;;
    --keep) KEEP=1; shift ;;
    -h|--help) usage ;;
    -*) echo "unknown option $1" >&2; usage ;;
    *) COMMIT="$1"; shift ;;
  esac
done
[ -n "$COMMIT" ] || usage
[ -n "$FREQ" ] || { echo "--freq <dir> is required (it may be an empty folder; the claims that need a file are then UNKNOWN)" >&2; exit 2; }
[ -d "$FREQ" ] || { echo "--freq $FREQ is not a folder" >&2; exit 2; }
FREQ="$(cd "$FREQ" && pwd)"
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="${REPO:-$(git -C "$HERE" rev-parse --show-toplevel)}"
for tool in git node pnpm shasum tar; do command -v "$tool" >/dev/null || { echo "needs $tool on the PATH" >&2; exit 2; }; done
FULL="$(git -C "$REPO" rev-parse --verify --quiet "$COMMIT^{commit}")" || { echo "no commit $COMMIT in $REPO" >&2; exit 2; }
WORK="${WORK:-$(mktemp -d "${TMPDIR:-/tmp}/la-rerun.XXXXXX")}"
mkdir -p "$WORK"; WORK="$(cd "$WORK" && pwd)"
SRC="$WORK/repo"; LOGS="$WORK/logs"   # not "src": a test of the zz pack treats any path with /src/ as French app code
[ -e "$SRC" ] && { echo "$SRC exists; give an empty --work folder" >&2; exit 2; }
mkdir -p "$SRC" "$LOGS"

SUMMARY="$LOGS/summary.txt"
: > "$SUMMARY"
PROVEN=0; FAILED=0; UNKNOWN=0
say() { echo "$*" | tee -a "$SUMMARY"; }
claim() { # status, claim, evidence
  case "$1" in PROVEN) PROVEN=$((PROVEN+1)) ;; FAILED) FAILED=$((FAILED+1)) ;; *) UNKNOWN=$((UNKNOWN+1)) ;; esac
  printf '%-7s  %s  [%s]\n' "$1" "$2" "$3" | tee -a "$SUMMARY"
}
digest() { shasum -a 256 "$1" | cut -c1-12; }

say "commit $FULL"
say "node $(node --version), pnpm $(pnpm --version), $(uname -sm)"
say "clean copy $SRC; logs $LOGS"

# 1. A clean copy of the commit.
git -C "$REPO" archive --format=tar "$FULL" | tar -x -C "$SRC" || { echo "git archive failed" >&2; exit 2; }

# 2. Locked dependencies, with no install script run.
(cd "$SRC" && pnpm install --frozen-lockfile --ignore-scripts --prefer-offline) > "$LOGS/install.txt" 2>&1
INSTALL=$?
if [ $INSTALL -ne 0 ]; then
  claim FAILED "the locked dependencies install (pnpm install --frozen-lockfile)" "exit $INSTALL, logs/install.txt"
else
  claim PROVEN "the locked dependencies install (pnpm install --frozen-lockfile --ignore-scripts)" "logs/install.txt"
fi
# Every installed package that declares an install-time script. None of them ran (--ignore-scripts); each is listed
# so a reviewer can judge whether it would fetch remote code.
node -e '
  const fs = require("fs"), path = require("path");
  const root = path.join(process.argv[1], "node_modules", ".pnpm");
  const seen = new Set();
  if (fs.existsSync(root)) for (const d of fs.readdirSync(root)) {
    const nm = path.join(root, d, "node_modules");
    if (!fs.existsSync(nm)) continue;
    for (const a of fs.readdirSync(nm)) {
      const dirs = a.startsWith("@") ? fs.readdirSync(path.join(nm, a)).map((b) => path.join(nm, a, b)) : [path.join(nm, a)];
      for (const p of dirs) {
        let j; try { j = JSON.parse(fs.readFileSync(path.join(p, "package.json"), "utf8")); } catch { continue; }
        const s = j.scripts || {}; const k = ["preinstall", "install", "postinstall"].filter((x) => s[x]);
        const id = j.name + "@" + j.version;
        if (k.length && !seen.has(id)) { seen.add(id); console.log("FLAG     " + id + " declares " + k.map((x) => x + ": " + s[x]).join("; ") + " (not run)"); }
      }
    }
  }
  if (!seen.size) console.log("FLAG     none: no installed package declares an install script");
' "$SRC" | tee -a "$SUMMARY"

# 3. The frequency files against their pins.
export LA_FREQUENCY_DIR="$FREQ"
freq_ok() { # lang -> 0 when the file is there and matches the pin
  local pin file want have
  pin="$SRC/curriculum-graph/languages/$1/frequency.json"
  file="$FREQ/$(node -p "require('$pin').file")"
  want="$(node -p "require('$pin').sha256")"
  [ -f "$file" ] || { claim UNKNOWN "the $1 frequency file matches its pin" "no file at $file; ask the team for it"; return 1; }
  have="$(shasum -a 256 "$file" | cut -d' ' -f1)"
  if [ "$have" = "$want" ]; then claim PROVEN "the $1 frequency file matches its pin" "sha256 $have"; return 0; fi
  claim FAILED "the $1 frequency file matches its pin" "pinned $want, found $have"; return 1
}
FR=0; NB=0
freq_ok fr && FR=1
freq_ok nb && NB=1

N() { node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON "$@"; }
run() { # log name, then the command; runs from the clean copy, keeps stdout and stderr, returns the exit code
  local log="$LOGS/$1.txt"; shift
  (cd "$SRC" && "$@") > "$log" 2>&1
}

# 4. The packs.
for lang in fr nb; do
  run "pack-check-$lang" N scripts/plan/accept/pack-check.mjs "$lang"; ec=$?
  last="$(tail -n 1 "$LOGS/pack-check-$lang.txt")"
  if [ $ec -eq 0 ] && [ "$last" = "ok" ]; then claim PROVEN "pack-check $lang: the $lang pack is whole and every cross-reference resolves" "exit 0, ok, logs/pack-check-$lang.txt $(digest "$LOGS/pack-check-$lang.txt")"
  else claim FAILED "pack-check $lang: the $lang pack is whole and every cross-reference resolves" "exit $ec, last line: $last"; fi
done

# 5. Every file the French runs read has its recorded checksum.
run sha256sums-fr shasum -a 256 -c content/fr/orders/SHA256SUMS; ec=$?
lines=$(grep -c ': OK$' "$LOGS/sha256sums-fr.txt")
if [ $ec -eq 0 ]; then claim PROVEN "every file the French runs read has the checksum content/fr/orders/SHA256SUMS records" "$lines files OK"
else claim FAILED "every file the French runs read has the checksum content/fr/orders/SHA256SUMS records" "$(grep -vc ': OK$' "$LOGS/sha256sums-fr.txt") lines not OK, logs/sha256sums-fr.txt"; fi

run trace-fr N "$HERE/trace-check.mjs" fr --repo "$SRC"; ec=$?
if [ $FR -ne 1 ]; then claim UNKNOWN "SHA256SUMS names every file a French run reads (a traced run in the clean copy)" "needs the fr frequency file"
elif [ $ec -eq 0 ]; then claim PROVEN "SHA256SUMS names every file a French run reads (a traced run in the clean copy)" "$(head -1 "$LOGS/trace-fr.txt")"
else claim FAILED "SHA256SUMS names every file a French run reads (a traced run in the clean copy)" "exit $ec; logs/trace-fr.txt"; fi

# 6. The recorded runs reproduce.
verify() { # lang, needs-frequency flag
  local lang=$1 have=$2 ec out
  if [ "$have" -ne 1 ]; then claim UNKNOWN "verify $lang: every recorded $lang run reproduces" "needs the $lang frequency file"; return; fi
  run "verify-$lang" N scripts/plan/accept/verify.mjs "$lang"; ec=$?
  out="$(grep -E '^(REPRODUCED|DIFFERENT)' "$LOGS/verify-$lang.txt")"
  if [ $ec -eq 0 ]; then claim PROVEN "verify $lang: every recorded $lang run reproduces" "$out"
  elif [ $ec -eq 1 ]; then claim FAILED "verify $lang: every recorded $lang run reproduces" "$out; logs/verify-$lang.txt"
  else claim UNKNOWN "verify $lang: every recorded $lang run reproduces" "the run stopped, exit $ec; logs/verify-$lang.txt"; fi
}
verify fr $FR
verify nb $NB
run verify-zz env LA_FREQUENCY_DIR=scripts/graph/test/fixtures/lang-zz/frequency node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/plan/accept/verify.mjs zz --repo scripts/graph/test/fixtures/lang-zz; ec=$?
out="$(grep -E '^(REPRODUCED|DIFFERENT)' "$LOGS/verify-zz.txt")"
if [ $ec -eq 0 ]; then claim PROVEN "verify zz: the made-up test language's runs reproduce" "$out"; else claim FAILED "verify zz: the made-up test language's runs reproduce" "exit $ec; logs/verify-zz.txt"; fi

# 7. The two proof cases: the run passes the locked French Units 1 and 2 and rejects the withdrawn Units 3 to 10.
proof() { # N, expected verdict, expected exit
  local n=$1 want=$2 wantec=$3 ec line
  if [ $FR -ne 1 ]; then claim UNKNOWN "proof case: accept fr withdrawn.json $n prints $want" "needs the fr frequency file"; return; fi
  run "accept-fr-withdrawn-$n" N scripts/plan/accept/accept.mjs fr content/fr/orders/withdrawn.json "$n"; ec=$?
  line="$(grep -m1 '^ACCEPTANCE' "$LOGS/accept-fr-withdrawn-$n.txt" | cut -c1-40)"
  if [ $ec -eq "$wantec" ] && echo "$line" | grep -q ": $want"; then claim PROVEN "proof case: accept fr withdrawn.json $n prints $want" "exit $ec, $line"
  elif [ $ec -eq 0 ] || [ $ec -eq 1 ]; then claim FAILED "proof case: accept fr withdrawn.json $n prints $want" "exit $ec, $line"
  else claim UNKNOWN "proof case: accept fr withdrawn.json $n prints $want" "the run stopped, exit $ec; logs/accept-fr-withdrawn-$n.txt"; fi
}
proof 2 PASS 0
proof 10 FAIL 1

# 8. The two test suites the tools are guarded by.
suite() { # pnpm script
  local name=$1 ec pass fail todo skip
  run "$name" pnpm --silent "$name"; ec=$?
  count() { grep -E "^(# |ℹ )$1 [0-9]+$" "$LOGS/$name.txt" | tail -1 | awk '{print $3}'; }
  pass=$(count pass); fail=$(count fail); todo=$(count todo); skip=$(count skipped)
  if [ $ec -eq 0 ] && [ "${fail:-x}" = "0" ]; then claim PROVEN "pnpm $name passes" "${pass:-?} pass, ${fail} fail, ${todo:-0} todo, ${skip:-0} skipped"
  else
    local failing why="" notes
    failing="$(grep -E '^(not ok |✖ )' "$LOGS/$name.txt" | grep -v 'failing tests:' | sed -E 's/^(not ok [0-9]* - |✖ )//; s/ \([0-9.]+ms\)$//' | sort -u | head -5 | paste -sd ';' -)"
    # One test traces a French run through the team's planning notes whenever they sit at the fixed path the test
    # names, and those notes run the team's working copy, not this clean copy (README, "Known differences").
    notes="$(sed -n "s/^const VAULT_ACCEPT = '\(.*\)';$/\1/p" "$SRC/scripts/plan/test/accept-sha-list.test.mjs" 2>/dev/null)"
    if echo "$failing" | grep -q 'every file a French acceptance run reads has a line in the reproduction lists' && [ -n "$notes" ] && [ -e "$notes" ]; then
      why="; this machine has the team's planning notes at the path that test names, so it traced the team's working copy, not the clean copy; the trace claim above makes its check on the clean copy"
    fi
    if grep -q 'no frequency file for fr' "$LOGS/$name.txt" && [ "$FR" -ne 1 ]; then
      why="$why; $(grep -c 'no frequency file for fr' "$LOGS/$name.txt") failures stop with 'no frequency file for fr': those tests need the French file and fail without it instead of skipping"
    fi
    claim FAILED "pnpm $name passes" "exit $ec; ${pass:-?} pass, ${fail:-?} fail, ${todo:-0} todo, ${skip:-0} skipped; failing: ${failing}${why}"
  fi
}
suite plan:test
suite graph:test

say "PROVEN $PROVEN, FAILED $FAILED, UNKNOWN $UNKNOWN"
echo "summary: $SUMMARY (sha256 $(shasum -a 256 "$SUMMARY" | cut -d' ' -f1))"
[ $KEEP -eq 1 ] || rm -rf "$SRC"
if [ $FAILED -gt 0 ]; then exit 1; elif [ $UNKNOWN -gt 0 ]; then exit 3; else exit 0; fi
