# usage: python3 build.py <moddir> <pdfname> <title> ; moddir has body.html, slides.json, script.txt
import sys,json,subprocess,os
d,pdfname,title=sys.argv[1:4]
style=open('/home/claude/course/tools/pdf-style.html').read()
html=f'<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>{title}</title>{style}</head><body>'+open(f'{d}/body.html').read()+'</body></html>'
open(f'{d}/page.html','w').write(html)
S=json.load(open(f'{d}/slides.json'))
tpl=open('/home/claude/course/module-0/slides/tpl.html').read()
os.makedirs(f'{d}/slides',exist_ok=True)
for i,(k,t,b) in enumerate(S):
    lis=''.join(f'<li>{x}</li>' for x in b)
    open(f'{d}/slides/s{i}.html','w').write(tpl.replace('{K}',k).replace('{T}',t).replace('{B}',lis).replace('{N}',f'{i+1}/{len(S)}'))
js=f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();let p=await b.newPage();await p.goto('file://{d}/page.html');await p.pdf({{path:{json.dumps(pdfname)},format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<div></div>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#999">{title} · <span class="pageNumber"></span>/<span class="totalPages"></span></div>'}});p=await b.newPage({{viewport:{{width:1920,height:1080}}}});for(let i=0;i<{len(S)};i++){{await p.goto(`file://{d}/slides/s${{i}}.html`);await p.screenshot({{path:`{d}/slides/s${{i}}.png`}});}}await b.close()}})();"""
open('/tmp/b.js','w').write(js)
subprocess.run(['node','/tmp/b.js'],cwd='/tmp',check=True)
print('ok',len(S))
