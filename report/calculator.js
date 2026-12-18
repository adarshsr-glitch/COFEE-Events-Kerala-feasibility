// COFEE Events calculator: JS port of model.py compute(). Parity-tested by test_parity.py.
(function (root) {
  const GST = 0.18;
  function compute(p) {
    const mix = [p.mix_upi, p.mix_credit, p.mix_debit, p.mix_nb, p.mix_other];
    const msum = mix.reduce((a, b) => a + b, 0) || 1;
    const w = mix.map(m => m / msum);
    const mdr = [p.mdr_upi, p.mdr_credit, p.mdr_debit, p.mdr_nb, p.mdr_other];
    let blended = 0;
    for (let i = 0; i < 5; i++) blended += w[i] * mdr[i];
    blended += w[0] * p.share_orders_over2000 / 100 * p.upi_mdr_over2000;
    const cardShare = w[1] + w[2];
    function perTicket(price) {
      const div = p.gst_inclusive ? 1 + GST : 1;
      const orgFee = (price * p.fee_pct / 100 + p.flat_fee) / div;
      const buyerFee = price * p.buyer_fee_pct / 100 / div;
      const feeRev = orgFee + buyerFee;
      const txn = price + buyerFee * (1 + GST);
      const proc = txn * blended / 100;
      const procCost = p.bearer === 'cofee' ? proc : 0;
      const pa = p.pa_cost_per_order / p.tickets_per_order;
      const refund = feeRev * p.refund_rate / 100;
      const cb = cardShare * p.cb_rate / 100 * p.cb_cost / p.tickets_per_order;
      const promo = price * p.promo_pct / 100;
      const support = p.support_per_ticket;
      const contrib = feeRev - procCost - pa - refund - cb - promo - support;
      const organiserCost = (price * p.fee_pct / 100 + p.flat_fee) * (p.gst_inclusive ? 1 : 1 + GST) + (p.bearer === 'organiser' ? proc * (1 + GST) : 0);
      const buyerExtra = buyerFee * (1 + GST) + (p.bearer === 'buyer' ? proc * (1 + GST) : 0);
      return { fee_rev: feeRev, proc, proc_cost: procCost, pa, refund, cb, promo, support, contrib, organiser_cost: organiserCost, buyer_extra: buyerExtra };
    }
    const t = perTicket(p.price);
    const tickets = p.tickets_per_event * p.events;
    const gtv = tickets * p.price;
    const gross = t.fee_rev * tickets;
    const netAfter = (t.fee_rev - t.proc_cost - t.pa) * tickets;
    const contribution = t.contrib * tickets;
    const mktOrg = p.organisers_acquired * p.organiser_cac;
    const consPerTicket = p.paid_buyer_share / 100 * p.consumer_cac / p.tickets_per_buyer;
    const mktCons = consPerTicket * tickets;
    const op = contribution - mktOrg - mktCons - p.fixed;
    const margin = (t.contrib - consPerTicket) / p.price;
    const beGtv = margin > 0 ? (p.fixed + mktOrg) / margin : null;
    const perOrg = p.organisers_active ? contribution / p.organisers_active : 0;
    const payback = perOrg > 0 ? p.organiser_cac / (perOrg / 12) : null;
    return {
      blended_mdr_pct: blended, tickets, gtv, gross_revenue: gross, net_revenue_after_processing: netAfter,
      contribution, marketing: mktOrg + mktCons, marketing_organiser: mktOrg, marketing_consumer: mktCons,
      fixed: p.fixed, operating_profit: op, net_take_pct: p.price ? t.contrib / p.price * 100 : 0,
      contribution_after_consumer_mkt_pct: margin * 100, breakeven_gtv: beGtv,
      breakeven_tickets: beGtv ? beGtv / p.price : null,
      breakeven_events: beGtv ? beGtv / p.price / p.tickets_per_event : null,
      payback_months: payback, per_ticket: t, waterfall_1000: perTicket(1000)
    };
  }
  const api = { compute };
  if (typeof module !== 'undefined') module.exports = api;
  root.CofeeCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
