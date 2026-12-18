import sys
root,out=sys.argv[1:3]
h=open(f'{root}/report5/index.html').read(); s=open(f'{root}/report5/app.js').read(); D=open(f'{root}/report5/data/bundle.json').read()
a="B = await fetch('data/bundle.json').then(r => r.json());"
assert s.count(a)==1; s=s.replace(a,"B = window.__B;")
b='<script src="app.js"></script>'; assert h.count(b)==1
h=h.replace(b,"<script>window.__B="+D.replace('</','<\\/')+";</script>\n<script>\n"+s.replace('</script','<\\/script')+"\n</script>")
e=open(f'{root}/report5/engine.js').read(); c='<script src="engine.js"></script>'; assert h.count(c)==1
h=h.replace(c,'<script>\n'+e+'\n</script>')
open(out,'w').write(h)
