import csv
SEAS={'Kochi':[1.18,1.14,.94,.95,1.03,.91,.85,.87,.94,1.01,1.10,1.10],'Bengaluru':[1.15,1.12,.92,.91,.97,.97,.92,.94,.97,.99,1.07,1.05]}
# case: (low, mid, high)
A={
 'orgs':{'Kochi':(55,110,220),'Bengaluru':(100,190,350)},   # active paid organisers
 'events_yr':(12,18,24),'seats':(10,15,20),'price':{'Kochi':1300,'Bengaluru':1500},
 'sam':(0.40,0.55,0.70),     # not dependent on a platform's buyers
 'reach':(0.30,0.50,0.70),   # reached by ads/referral per year (same pace in year 2)
 'lead':(0.10,0.20,0.35),    # reached -> lead
 'act':(0.15,0.30,0.45),     # lead -> first paid event
 'churn':(0.08,0.05,0.03),'cpl':(1500,600,250),'buyer_drop':(0.14,0.07,0.0),
}
PAY=0.0195; OPS=10000
def run(case,fee_org=0.03,fee_buy=0.03,months=24):
  i={'low':0,'mid':1,'high':2}[case]; rows=[]
  cities=['Kochi','Bengaluru']; act={c:0.0 for c in cities}; cum=0
  for m in range(months):
    mo=m%12; rev=0; gmv=0; spend=OPS; new=0
    for c in cities:
      N=A['orgs'][c][i]; sam=N*A['sam'][i]; reached=sam*A['reach'][i]
      leads_m=reached*A['lead'][i]/12
      n=leads_m*A['act'][i]; new+=n; spend+=leads_m*A['cpl'][i]
      act[c]=act[c]*(1-A['churn'][i])+n
      g=act[c]*A['events_yr'][i]/12*A['seats'][i]*A['price'][c]*SEAS[c][mo]*(1-A['buyer_drop'][i]*(fee_buy>0))
      gmv+=g; rev+=g*(fee_org+fee_buy)-g*(1+fee_buy)*PAY
    cum+=rev-spend
    rows.append(dict(month=m+1,cal=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][mo]+(' 27' if m<12 else ' 28'),new=round(new,1),active=round(sum(act.values()),1),gmv=round(gmv),net_rev=round(rev),spend=round(spend),profit=round(rev-spend),cum=round(cum)))
  return rows
out=[]
for case in ['low','mid','high']:
  for name,fo,fb in [('3%+3%',.03,.03),('2.5% all-in',.025,0)]:
    r=run(case,fo,fb)
    for x in r: out.append(dict(case=case,pricing=name,**x))
    y1=r[:12];y2=r[12:]
    be=next((x['month'] for x in r if x['profit']>0),None)
    print(f"{case:5}{name:12} orgs live m12 {r[11]['active']:5} m24 {r[23]['active']:5} | GMV y1 {sum(x['gmv'] for x in y1)/1e5:6.1f}L y2 {sum(x['gmv'] for x in y2)/1e5:6.1f}L | net y1 {sum(x['net_rev'] for x in y1)/1e5:5.2f}L y2 {sum(x['net_rev'] for x in y2)/1e5:5.2f}L | spend y1 {sum(x['spend'] for x in y1)/1e5:5.2f}L | first profit month {be} | cum m24 {r[23]['cum']/1e5:6.02f}L")
csv.DictWriter(open('projection_v2.csv','w'),fieldnames=out[0].keys()).writerows([dict(zip(out[0].keys(),out[0].keys()))]+out)

# TAM/SAM
for c in ['Kochi','Bengaluru']:
  for i,k in enumerate(['low','mid','high']):
    N=A['orgs'][c][i]; tam=N*A['events_yr'][i]*A['seats'][i]*A['price'][c]
    print(c,k,'TAM',round(tam/1e7,2),'cr SAM',round(tam*A['sam'][i]/1e7,2),'cr')

# LTV analysis
print('\n--- LTV / CAC analysis (3%+3% pricing) ---')
for i,k in enumerate(['low','mid','high']):
  churn=A['churn'][i]; cpl=A['cpl'][i]; act_rate=A['act'][i]
  cac=cpl/act_rate
  lifetime=1/churn
  avg_price=sum(A['price'][c] for c in ['Kochi','Bengaluru'])/2
  monthly_rev=A['events_yr'][i]/12*A['seats'][i]*avg_price*0.06-A['events_yr'][i]/12*A['seats'][i]*avg_price*1.03*PAY
  ltv=monthly_rev*lifetime
  payback=cac/monthly_rev if monthly_rev>0 else float('inf')
  # implied ad spend (shows the market-size constraint)
  total_sam=sum(A['orgs'][c][i]*A['sam'][i] for c in ['Kochi','Bengaluru'])
  leads_yr=total_sam*A['reach'][i]*A['lead'][i]
  ad_spend_yr=leads_yr*cpl
  print(f"  {k:5} CAC ₹{cac:,.0f} | lifetime {lifetime:.1f}mo | monthly rev/org ₹{monthly_rev:,.0f} | LTV ₹{ltv:,.0f} | LTV:CAC {ltv/cac:.1f}x | payback {payback:.1f}mo | annual ad spend ₹{ad_spend_yr:,.0f} (₹{ad_spend_yr/12:,.0f}/mo)")
