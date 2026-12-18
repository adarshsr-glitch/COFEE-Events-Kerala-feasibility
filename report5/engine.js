/* COFEE Events Kerala: operating model, built event category by event category.
   One engine for every page, control, scenario and the spreadsheet. Monthly for 60 months; pages show 36.
   Organisers (by category) -> events -> tickets -> GMV -> fees -> contribution -> operating profit -> cash. */
const ENGINE = (() => {
  const GST = 0.18;
  // Share of researched organisers in each category who sell by themselves today (payment links, forms, own site), from the 60 named organisers.
  // The rest already sell through a commission platform (BookMyShow, District, Insider, IndiaEve and others).
  const SELF = { concert: 0.33, conf: 0.29, nye: 0.14, club: 0.33, arts: 0.08, workshop: 0.30, tourist: 0.08, runs: 0.50, fair: 0.17, comedy: 0.13, college: 0.20 };
  // Larger events: these organisers want proof that COFEE can handle a big on-sale before they move, so only part are reachable in year 1.
  const BIG = { concert: 1, conf: 1, nye: 1, arts: 1, runs: 1, fair: 1, college: 1 };
  // per-ticket payment, refund, chargeback and support cost at ticket price p, with realised fee rates of and bf
  const tcost = (p, of, bf, I) => {
    const fee = p * (of + bf), buyer = p + p * bf * (1 + GST);
    return buyer * I.proc + buyer * I.upi_mdr * I.share_over2000 + fee * I.cancel + I.card_share * I.cb_rate * I.cb_cost / I.tpo + I.support_contacts * I.support_cost / I.tpo;
  };
  // Organisers who accept an organiser fee o, relative to the 2% the fit research assumed.
  // Self-sellers compare COFEE with a 0-2% payment link: each point above 2% loses a quarter of them.
  // Platform users compare it with incumbent commissions of about 12%: little changes up to 4%, then each point loses 15%.
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const accSelf = o => clamp(1 - 0.25 * (o * 100 - 2), 0, 1.2);
  const accPlat = o => o * 100 <= 4 ? clamp(1 + 0.025 * (2 - o * 100), 0, 1.05) : clamp(0.95 - 0.15 * (o * 100 - 4), 0, 1);
  const accept = (k, o) => SELF[k] * accSelf(o) + (1 - SELF[k]) * accPlat(o);
  // Orders lost when a buyer fee is shown upfront: 2% of orders at a 3% fee (research), rising with the square of the fee.
  const loss = b => Math.min(0.5, (2 / 9) * Math.pow(b * 100, 2) / 100);
  function cats(M) {
    return M.cats.map(c => ({ k: c.k, n: c.n, ids: c.ids, epo: c.epo, tix: c.base.tix * c.adv, tix_raw: c.base.tix, adv: c.adv, price: c.base.price,
      pool3: c.winnable, out: c.base.orgs * (1 - c.locked) * (1 - c.reach) * c.win, win: c.win, self: SELF[c.k], big: !!BIG[c.k],
      events_all: c.base.events, events_acc: c.base.events * (1 - c.locked), locked: c.locked, reach: c.reach, open3: c.base.sam_orgs }));
  }
  function defaults() {
    return {
      pool_mult: 1, growth: 0, win_gain: 0.15, kochi_share: 0.58, expand_month: 13, cluster_month: 25, auto_expand: 1, cluster_cover: 0.6, big_y1: 0.5,
      reps1: 3, reps2: 3, reps3: 3, salary: 20000, statutory: 0, travel: 0, travel_x: 0, sign_rate: 3, sign_gain: 0.5, ramp: [0.5, 0.75], approach_conv: 0.25,
      activation: 0.8, churn: 0.035, new_months: 3, new_level: 0.5, tix_months: 6, tix_level: 0.75,
      epo_mult: 1, tpe_mult: 1, price_mult: 1, off: {},
      org_fee: 0.03, buyer_fee: 0.03, big_disc: 0,
      incentive: 1000, launch: 2000, referral: 5000, ref_share: 1 / 3,
      support: 0, admin: 3000, mkt_org: 5000, mkt_con: 0, setup: 25000, eng: 0,
      capital: null, months: 60,
    };
  }
  function scenarios() {
    const d = defaults();
    return {
      Conservative: { ...d, growth: 0, pool_mult: 0.8, win_gain: 0.05, sign_rate: 2.5, sign_gain: 0.25, activation: 0.65, churn: 0.05, epo_mult: 0.85, tpe_mult: 0.8, price_mult: 0.9, big_disc: 0.25 },
      Base: { ...d },
      Aggressive: { ...d, growth: 0.2, pool_mult: 1.2, win_gain: 0.25, sign_rate: 3.5, sign_gain: 0.75, activation: 0.9, churn: 0.025, epo_mult: 1.1, tpe_mult: 1.15, price_mult: 1.05, big_disc: 0 },
    };
  }
  function run(P, M) {
    const I = M.inputs.Base, SE = M.season, N = P.months || 60, C = cats(M).filter(c => !(P.off || {})[c.k]), lb = loss(P.buyer_fee);
    const U = C.map(c => { const pr = c.price * P.price_mult, of = P.org_fee * (c.big ? 1 - P.big_disc : 1), bf = P.buyer_fee;
      return { pr, of, bf, ct: tcost(pr, of, bf, I), tpe: c.tix * P.tpe_mult * (1 - lb), acc: accept(c.k, P.org_fee) }; });
    const act = C.map(() => []), pend = C.map(() => 0), st = C.map(() => 0), out = [];
    let cum = 0, e3 = P.expand_month, ec = P.cluster_month; const opened = [];
    for (let m = 1; m <= N; m++) {
      const yr = Math.ceil(m / 12), ramp = m <= P.ramp.length ? P.ramp[m - 1] : 1;
      const reps = [P.reps1, P.reps2, P.reps3][Math.min(2, yr - 1)], sign = (P.sign_rate + P.sign_gain * Math.min(2, yr - 1)) * ramp, cap = reps * sign, wg = 1 + P.win_gain * Math.min(2, yr - 1);
      const poolNow = C.map((c, i) => {
        const geo3 = m < e3 ? P.kochi_share : 1, outc = m >= ec ? P.cluster_cover : 0;
        return (c.pool3 * geo3 + c.out * outc) * (c.big && m < e3 ? P.big_y1 : 1) * P.pool_mult * Math.pow(1 + (P.growth || 0), (m - 1) / 12) * U[i].acc * Math.min(wg, 1 / Math.max(c.win, 0.01));
      });
      const room = C.map((c, i) => Math.max(0, poolNow[i] - st[i] - pend[i] * P.activation) / P.activation), R = room.reduce((a, v) => a + v, 0);
      const onb = room.map(r => R > 0 ? Math.min(r, cap * r / R) : 0), onbT = onb.reduce((a, v) => a + v, 0);
      let activated = 0, active = 0, events = 0, tickets = 0, gmv = 0, org_rev = 0, buy_rev = 0, ptc = 0, evNew = 0, churned = 0;
      const pc = [], s = SE[(m - 1) % 12];
      C.forEach((c, i) => {
        const a = pend[i] * P.activation; pend[i] = onb[i]; act[i].push(a);
        churned += st[i] * P.churn; st[i] = st[i] * (1 - P.churn) + a;
        let e = 0, t = 0, en = 0; const L = act[i].length;
        for (let g = 0; g < L; g++) { const age = L - 1 - g, surv = act[i][g] * Math.pow(1 - P.churn, age); if (surv <= 0) continue;
          const ev = surv * (age < P.new_months ? P.new_level : 1) * c.epo * P.epo_mult / 12 * s; e += ev; t += ev * U[i].tpe * (age < P.tix_months ? P.tix_level : 1); if (age < P.new_months) en += ev; }
        const g_ = t * U[i].pr;
        activated += a; active += st[i]; events += e; evNew += en; tickets += t; gmv += g_;
        org_rev += g_ * U[i].of; buy_rev += g_ * U[i].bf; ptc += t * U[i].ct;
        pc.push({ active: st[i], onb: onb[i], activated: a, events: e, tickets: t, gmv: g_, org_rev: g_ * U[i].of, buy_rev: g_ * U[i].bf, rev: g_ * (U[i].of + U[i].bf), ptc: t * U[i].ct });
      });
      // salespeople with no one left to sign move to the next cities the following month
      if (P.auto_expand && m > P.ramp.length && cap > 0 && onbT / cap < 0.5) { if (m < e3) e3 = m + 1; else if (m < ec && m >= e3) ec = m + 1; }
      const rev = org_rev + buy_rev, contrib = rev - ptc;
      const Lc = { salary: reps * P.salary, statutory: reps * P.statutory, travel: reps * (P.travel + (m >= e3 ? P.travel_x : 0)),
        inc: activated * P.incentive, launch: activated * P.launch, ref: activated * P.referral * P.ref_share,
        sup: P.support, admin: P.admin, mkt_org: P.mkt_org, mkt_con: P.mkt_con, eng: P.eng, setup: m === 1 ? P.setup : 0 };
      const opex = Object.values(Lc).reduce((a, v) => a + v, 0), op = contrib - opex;
      cum += op;
      const op_avg = contrib / s - (opex - Lc.setup); // the same month at average season, without one-off costs
      out.push({ m, reps, cap, used: cap ? onbT / cap : 0, approached: onbT / P.approach_conv, onb: onbT, activated, churned, active, evNew, evOld: events - evNew, events, tickets, gmv, org_rev, buy_rev, rev, gst: rev * GST, ptc, contrib, ...Lc, opex, op, cum, op_avg, pool: poolNow.reduce((a, v) => a + v, 0), pc });
    }
    const F = ['approached', 'onb', 'activated', 'churned', 'evNew', 'evOld', 'events', 'tickets', 'gmv', 'org_rev', 'buy_rev', 'rev', 'gst', 'ptc', 'contrib', 'salary', 'statutory', 'travel', 'inc', 'launch', 'ref', 'sup', 'admin', 'mkt_org', 'mkt_con', 'eng', 'setup', 'opex', 'op'];
    const years = [];
    for (let y = 0; y < Math.floor(N / 12); y++) {
      const seg = out.slice(y * 12, y * 12 + 12), o = {};
      F.forEach(f => o[f] = seg.reduce((a, x) => a + x[f], 0));
      o.reps = seg[11].reps; o.used = seg.reduce((a, x) => a + x.onb, 0) / Math.max(1e-9, seg.reduce((a, x) => a + x.cap, 0));
      o.active_start = y ? out[y * 12 - 1].active : 0; o.active_end = seg[11].active;
      o.retained = o.active_start * Math.pow(1 - P.churn, 12); // of those active at the start of the year, still active at its end
      o.active_avg = seg.reduce((a, x) => a + x.active, 0) / 12; o.cum_end = seg[11].cum; o.pool_end = seg[11].pool;
      o.tpe = o.events ? o.tickets / o.events : 0; o.price = o.tickets ? o.gmv / o.tickets : 0;
      o.cat = C.map((c, i) => { const r = { k: c.k, n: c.n }; ['onb', 'activated', 'events', 'tickets', 'gmv', 'org_rev', 'buy_rev', 'rev', 'ptc'].forEach(f => r[f] = seg.reduce((a, x) => a + x.pc[i][f], 0)); r.active_end = seg[11].pc[i].active; return r; });
      years.push(o);
    }
    const stages = { three: e3, cluster: ec };
    const minCum = Math.min(0, ...out.map(x => x.cum)), lowM = out.find(x => x.cum === minCum)?.m || 0;
    const need = -minCum, capital = P.capital == null ? Math.ceil(need / 1e5) * 1e5 : P.capital;
    const brk = out.find(x => x.cum < -capital - 1);
    const opBE = out.find(x => x.op_avg >= 0)?.m || null;
    let consistent = null;
    for (let i = 0; i < N - 2; i++) { let ok = true; for (let k = i; k < N - 2; k++) if (out[k].op + out[k + 1].op + out[k + 2].op < 0) { ok = false; break; } if (ok) { consistent = i + 1; break; } }
    let payback = null;
    for (let i = lowM; i < N; i++) if (out[i].cum >= 0) { payback = i + 1; break; }
    let paybackEst = payback;
    if (!payback) { const tail = out.slice(-12).reduce((a, x) => a + x.op, 0) / 12; if (tail > 0) paybackEst = N + Math.ceil(-out[N - 1].cum / tail); }
    const cohorts = [];
    for (let q = 0; q < 12; q++) {
      let a = 0; const tk = [0, 0, 0], alive = [0, 0, 0];
      for (let j = q * 3; j < q * 3 + 3; j++) {
        a += out[j].activated;
        C.forEach((c, i) => { const n0 = act[i][j]; if (!n0) return;
          for (let m = j; m < 36; m++) { const age = m - j, surv = n0 * Math.pow(1 - P.churn, age); tk[Math.floor(m / 12)] += surv * (age < P.new_months ? P.new_level : 1) * c.epo * P.epo_mult / 12 * SE[m % 12] * U[i].tpe * (age < P.tix_months ? P.tix_level : 1); }
          for (let y = 0; y < 3; y++) { const end = 12 * y + 11; if (end >= j) alive[y] += n0 * Math.pow(1 - P.churn, end - j); } });
      }
      cohorts.push({ q: q + 1, act: a, alive, tk });
    }
    return { P, C, U, months: out, years, cohorts, lossB: lb, stages, ms: { need, capital, lowM, runout: brk ? brk.m - 1 : null, opBE, consistent, payback, paybackEst, cash: [11, 23, 35, 47, 59].map(i => capital + out[i].cum) } };
  }
  // fee combinations to test, outcomes from the full model with everything else unchanged
  function grid(P, M, combos) {
    return combos.map(([o, b]) => { const r = run({ ...P, org_fee: o, buyer_fee: b, capital: null }, M), y = r.years.slice(0, 3), sum = f => y.reduce((a, v) => a + v[f], 0);
      return { o, b, r, t3: sum('tickets'), g3: sum('gmv'), rv3: sum('rev'), c3: sum('contrib'), rpt: sum('rev') / sum('tickets'), cpt: sum('contrib') / sum('tickets'),
        active3: y[2].active_end, rev3: y[2].rev, op3: y[2].op, cum3: sum('op'), need: r.ms.need, opBE: r.ms.opBE, payback: r.ms.payback, paybackEst: r.ms.paybackEst }; });
  }
  return { defaults, scenarios, run, grid, cats, tcost, accept, accSelf, accPlat, loss, SELF, BIG, GST };
})();
if (typeof module !== 'undefined') module.exports = ENGINE;
