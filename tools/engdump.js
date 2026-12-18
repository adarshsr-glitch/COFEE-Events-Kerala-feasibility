// Dumps ENGINE runs so the spreadsheet matches the report exactly (same search as the report's "Recommended")
const root = process.argv[2], E = require(root + '/report5/engine.js'), M = require(root + '/report5/data/model.json');
const S = E.scenarios(), out = {};
const fix = q => ({ ...q, capital: E.run({ ...q, capital: null }, M).ms.capital });
const COMBOS = []; for (let o = 1; o <= 4; o++) for (let b = 0; b <= 4; b++) if (o + b >= 3 && o + b <= 6) COMBOS.push([o / 100, b / 100]);
const cases = { Conservative: fix(S.Conservative), Base: fix(S.Base), Aggressive: fix(S.Aggressive) };
for (const n in cases) { const r = E.run(cases[n], M); out[n] = { stages: r.stages, P: r.P, months: r.months.map(({ pc, ...m }) => m), years: r.years, ms: r.ms, cohorts: r.cohorts, U: r.U, C: r.C }; }
out.grid = E.grid(cases.Base, M, COMBOS).map(({ r, ...g }) => ({ ...g, pay: r.ms.payback || (r.ms.paybackEst && r.ms.paybackEst <= 120 ? '~' + r.ms.paybackEst : 'not within 10 years') }));
require('fs').writeFileSync(root + '/report5/data/engine.json', JSON.stringify(out));
console.log('engine.json', Object.keys(out));
