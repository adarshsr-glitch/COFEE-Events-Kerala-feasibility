"""Rebuild the dashboard's bottom-up numbers (v6, format-based volume model).
Runs research2/model_v6.py (writes data/bottomup_v6.json), then injects that JSON and bu_sections.js
into dashboard.html between the BU_DATA / BU_CODE markers.
Run: python3 cofee-skill-events/build_dashboard.py"""
import os, re, subprocess, sys

H = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, 'model_v6.py'], cwd=os.path.join(H, '..', 'research2'),
               check=True, stdout=subprocess.DEVNULL)

page = os.path.join(H, 'dashboard.html')
s = open(page).read()

data = open(os.path.join(H, 'data', 'bottomup_v6.json')).read()
code = open(os.path.join(H, 'bu_sections.js')).read()

s = re.sub(r'/\*BU_DATA_START\*/.*?/\*BU_DATA_END\*/',
           lambda m: '/*BU_DATA_START*/const BU = ' + data + ';/*BU_DATA_END*/', s, flags=re.S)
s = re.sub(r'/\*BU_CODE_START\*/.*?/\*BU_CODE_END\*/',
           lambda m: '/*BU_CODE_START*/\n' + code + '\n/*BU_CODE_END*/', s, flags=re.S)

open(page, 'w').write(s)
print('dashboard.html updated', len(s), 'bytes')
