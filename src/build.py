"""Builds the app from src/app.html:
  dist/claude.html   single-file version (Claude artifact)
  server/public/*    hosted version (index.html, app.css, app.js, assets.js)
Run from anywhere: python3 src/build.py
"""
import json, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SV=os.path.join(ROOT,'brand','svg')+'/'
P=os.path.join(ROOT,'server','public')+'/'
m={'logo':'logo','arm':'armchair_s'}
for n in ['cookie','cup','roll','brownie','croissant','cone','sundae']: m[n]='i_'+n
assets='window.WIMG={\n'+',\n'.join(f"{k}:'"+open(SV+v+'.svg').read()+"'" for k,v in m.items())+'\n};\n'
src=open(os.path.join(ROOT,'src','app.html')).read()
tag='<script src="/assets.js"></script>'
assert tag in src
open(os.path.join(ROOT,'dist','claude.html'),'w').write(src.replace('{{mode}}','claude').replace(tag,'<script>\n'+assets.replace('</','<\\/')+'</script>'))
open(P+'index.html','w').write(src.replace('{{mode}}','api'))
open(P+'assets.js','w').write(assets)
print(len(src),len(assets))
# Vercel split files
import re
api=src.replace('{{mode}}','api')
css=api[api.index('<style>\n')+8:api.index('</style>')]
mo=api[api.index('<script>new MutationObserver')+8:api.index('</script>\n</head>')]
js=api[api.index('<script>\n{\n')+8:api.rindex('\n</script>')]
open(P+'app.css','w').write(re.sub(r'\n[ \t]+','\n',css))
open(P+'app.js','w').write(mo+'\n'+re.sub(r'\n[ \t]+','\n',js)+'\n')
open(P+'assets2.js','w').write('')
sk=open(P+'index.html').read()
open(P+'index.html','w').write('''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Winnies Kitchen Costing</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Mali:wght@500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/app.css">
</head>
<body>
<div id="shell">
<header>
<div class="wrap top">
<a class="brand" href="#recipes" aria-label="Winnies kitchen costing home"><img id="hdrLogo" alt="Winnies"><span>kitchen costing</span></a>
<nav aria-label="Sections" id="nav">
<a href="#recipes" data-v="recipes">Recipes</a>
<a href="#ingredients" data-v="ingredients">Ingredients</a>
<a href="#settings" data-v="settings">Cost settings</a>
<a href="#team" data-v="team" id="teamLink" hidden>Team</a>
</nav>
<div class="who"><button class="btn white" id="newBtn" type="button">+ New recipe</button><span id="whoBox"></span></div>
</div>
</header>
<main class="wrap"><div id="note"></div><div id="app"><p class="muted">Warming up the oven…</p></div></main>
</div>
<div id="loginBox" hidden></div>
<dialog id="dlg"><form method="dialog" id="dlgForm"></form></dialog>
<div id="toast" role="status" aria-live="polite"><span id="tmsg"></span><button id="tundo" type="button" hidden>Undo</button></div>
<script src="/assets.js"></script>
<script src="/assets2.js"></script>
<script src="/app.js"></script>
</body>
</html>
''')
print('vercel split ok', len(js))
# new CSS rules not in the deployed app.css: inject from app.js
extra=css[css.index('dialog.wide{'):css.index('dialog .acts{')]+css[css.index('.tiers{'):].strip()
js2=open(P+'app.js').read()
open(P+'app.js','w').write("document.head.insertAdjacentHTML('beforeend','<style>'+"+json.dumps(re.sub(r'\n[ \t]*','',extra))+"+'</style>');\n"+js2)
