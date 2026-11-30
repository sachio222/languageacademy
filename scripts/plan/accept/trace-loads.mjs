// Records every file a Node process loads or reads, for the reproduction lists (content/<lang>/orders/SHA256SUMS).
// Load it before the program with --import, and name the trace file in LA_TRACE_FILE:
//   LA_TRACE_FILE=/tmp/t.txt node --import ./scripts/plan/accept/trace-loads.mjs scripts/plan/accept/verify.mjs fr
// Each module the process imports or requires and each file it reads with readFileSync is appended to the trace file,
// one absolute path a line, when the process exits. A child process started with the same NODE_OPTIONS traces too,
// so `verify`, which starts one run per recorded order file, traces every run.
import { appendFileSync } from 'node:fs';
import fs from 'node:fs';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = process.env.LA_TRACE_FILE;
if (out) {
  const seen = new Set();
  const note = (p) => { if (typeof p === 'string' && p) seen.add(resolve(p)); };
  registerHooks({
    load(url, context, nextLoad) {
      if (url.startsWith('file:')) note(fileURLToPath(url));
      return nextLoad(url, context);
    },
  });
  const read = fs.readFileSync;
  fs.readFileSync = function readFileSyncTraced(path, ...rest) {
    if (typeof path === 'string') note(path);
    else if (path instanceof URL && path.protocol === 'file:') note(fileURLToPath(path));
    return read.call(this, path, ...rest);
  };
  syncBuiltinESMExports();
  process.on('exit', () => { if (seen.size) appendFileSync(out, `${[...seen].join('\n')}\n`); });
}
