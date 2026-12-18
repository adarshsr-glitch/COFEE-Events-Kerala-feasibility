"""Run model.compute and calculator.js compute on the presets and assert equality to the rupee."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from model import compute, with_

presets = json.load(open(os.path.join(HERE, "presets.json")))
cases = dict(presets)
cases["reprice"] = dict(presets["base"], buyer_fee_pct=3.0)
cases["card_only_gst_incl"] = dict(presets["base"], mix_upi=0, mix_credit=100, mix_debit=0, mix_nb=0, mix_other=0, gst_inclusive=True)
cases["organiser_bears"] = dict(presets["base"], bearer="organiser", upi_mdr_over2000=0.4)
js = subprocess.run(["node", "-e", f"""
const c=require({json.dumps(os.path.join(HERE, 'calculator.js'))});
const cases={json.dumps(cases)};
const out={{}}; for (const k in cases) out[k]=c.compute(cases[k]);
console.log(JSON.stringify(out));"""], capture_output=True, text=True, check=True)
jo = json.loads(js.stdout)
keys = ["gtv", "gross_revenue", "net_revenue_after_processing", "contribution", "marketing", "operating_profit", "breakeven_gtv", "payback_months"]
bad = 0
for k, inp in cases.items():
    py = compute(with_(**inp))
    for f in keys:
        a, b = py[f], jo[k][f]
        if (a is None) != (b is None) or (a is not None and abs(a - b) > 1.0):
            bad += 1; print("MISMATCH", k, f, a, b)
    for f in ("fee_rev", "contrib", "organiser_cost", "buyer_extra"):
        if abs(py["waterfall_1000"][f] - jo[k]["waterfall_1000"][f]) > 0.01:
            bad += 1; print("MISMATCH wf", k, f)
print(f"parity: {len(cases)} cases x {len(keys)+4} fields, mismatches={bad}")
sys.exit(1 if bad else 0)
