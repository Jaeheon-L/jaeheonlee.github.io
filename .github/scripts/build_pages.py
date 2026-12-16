"""Run at repository root after editing site content: python .github/scripts/build_pages.py
Requires Python Playwright and Chromium. Generates the public HTML and sitemap.
"""
import hashlib, json, html, shutil, os
from pathlib import Path
from playwright.sync_api import sync_playwright

root='https://jaeheon-lee.com'
pages={
 'home':('', 'Jaeheon Lee | Battery Electrochemistry at UC Berkeley', 'Meet Jaeheon Lee, a chemical engineering Ph.D. candidate at UC Berkeley studying metal–oxygen batteries, confined electrolytes and operando diagnostics.'),
 'career':('career','Career & Education | Jaeheon Lee','Explore Jaeheon Lee’s education at UC Berkeley and POSTECH, research appointments, scholarships, awards and leadership experience.'),
 'research':('research','Battery Research & Ion Transport | Jaeheon Lee','Explore Jaeheon Lee’s work on solid-state lithium–oxygen batteries, carbon-free cathodes, zinc-ion transport in MOFs and operando gas analysis.'),
 'teaching':('teaching','Teaching & Student Feedback | Jaeheon Lee','Courses taught by Jaeheon Lee at UC Berkeley, including battery science and transport processes, with student feedback and teaching awards.'),
 'accomplishment':('publications','Publications, Patents & Conferences | Jaeheon Lee','Browse Jaeheon Lee’s journal articles, patents, software and conference presentations on electrochemistry, batteries and materials, with DOI links and citation counts.'),
 'skills':('skills','Experimental & Computational Skills | Jaeheon Lee','Explore Jaeheon Lee’s experience in electrochemistry, materials characterization, instrument design, automation, programming and simulation.'),
 'otheractivities':('beyond-research','Beyond Research | Jaeheon Lee','Explore Jaeheon Lee’s mentoring and outreach, engineering and art projects with ARSIO, orchestral performances and ceramics.')
}
data=json.loads(Path('content.js').read_text().split('=',1)[1].strip().rstrip(';'))
def export_citations(records):
 import re
 directory=Path('citations')
 directory.mkdir(exist_ok=True)
 for rec in records:
  doi='10.'+rec['url'].split('10.',1)[1].lower()
  slug=re.sub('[^a-z0-9]+','-',doi)
  parsed=re.fullmatch(r'(.+?) \((\d{4})\)\. (.+?)\. (.+?), (\d+)(?:\(([^)]+)\))?, ([\w–-]+)\.(?: .*?)?',rec['text'])
  if not parsed:
   print('Check citation format',doi)
   continue
  authors,year,title,journal,volume,issue,pages=parsed.groups()
  if journal=='Nature Communication':journal='Nature Communications'
  names=[]
  for author in authors.split(', '):
   author=re.sub(r'[*¹†]','',author).removeprefix('and ').strip()
   initials,family=author.rsplit(' ',1)
   names.append(family+', '+initials.replace('‑','-'))
  def latex(v):
   return v.replace('&',r'\&').replace('‑','-').replace('–','--').replace('₂','2').replace('₃','3').replace('₄','4')
  page=pages.replace('–','-').split('-')
  bib=dict(title='{'+title+'}',author=' and '.join(names),journal=journal,year=year,volume=volume,number=issue,pages='--'.join(page),doi=doi,url=rec['url'])
  (directory/(slug+'.bib')).write_text('@article{lee-'+slug+',\n'+',\n'.join('  '+k+' = {' +latex(v)+'}' for k,v in bib.items() if v)+'\n}\n')
  ris=[('TY','JOUR'),('TI',title)]+[('AU',name) for name in names]+[('JO',journal),('PY',year),('VL',volume),('IS',issue),('SP',page[0]),('EP',page[1] if len(page)>1 else None),('DO',doi),('UR',rec['url'])]
  (directory/(slug+'.ris')).write_text(''.join(k+'  - '+v+'\r\n' for k,v in ris if v)+'ER  - \r\n')
export_citations(data['publications']['Journals'])

def asset(path):
 return '/'+path+'?v='+hashlib.sha256(Path(path).read_bytes()).hexdigest()[:10]
def write(slug,doc):
 folder=Path(slug)
 folder.mkdir(exist_ok=True)
 (folder/'index.html').write_text(doc+'\n',encoding='utf8')
esc=html.escape
urls=[]
def metadata(key,slug,title,description):
 url=root+'/'+(slug+'/' if slug else '')
 urls.append(url)
 portrait=root+'/media/preview/portrait-480.webp'
 image=root+'/media/Picture_1.png' if key=='research' else portrait
 person={'@type':'Person','@id':root+'/#person','name':'Jaeheon Lee','url':root+'/','image':portrait,'sameAs':data['links'][:2],'affiliation':[{'@type':'Organization','name':org} for org in ['University of California, Berkeley','Lawrence Berkeley National Laboratory']]}
 page={'@type':'ProfilePage' if key=='home' else 'WebPage','@id':url+'#page','url':url,'name':title,'description':description,'inLanguage':'en','mainEntity' if key=='home' else 'about':{'@id':person['@id']}}
 graph=[page,person]
 if key=='accomplishment':
  papers=[]
  for paper in data['publications']['Journals']:
   authors,body=paper['text'].split('). ',1)
   name,journal=body.split('. ',1)
   doi='10.'+paper['url'].split('10.',1)[1]
   journal_name=journal.split(',')[0]
   if journal_name=='Nature Communication':
    journal_name='Nature Communications'
   papers.append({'@type':'ListItem','position':len(papers)+1,'item':{'@type':'ScholarlyArticle','name':name,'url':paper['url'],'identifier':doi,'datePublished':authors[-4:],'isPartOf':{'@type':'Periodical','name':journal_name}}})
  page['mainEntity']={'@type':'ItemList','itemListElement':papers}
 tags={'og:type':'profile' if key=='home' else 'website','og:title':title,'og:description':description,'og:url':url,'og:image':image,'og:site_name':'Jaeheon Lee'}
 social=''.join(f'<meta property="{k}" content="{esc(v)}">' for k,v in tags.items())
 ld=json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False).replace('<',r'\u003c')
 return f"""<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">
<link rel="canonical" href="{url}">
{social}<meta name="twitter:card" content="{'summary_large_image' if key=='research' else 'summary'}">
<script type="application/ld+json">{ld}</script>"""
def serve(route):
 path=route.request.url.split('?')[0].removeprefix(root+'/')
 if path in ['app.js','content.js','style.css','citations.json']:
  route.fulfill(path=path)
 else:route.abort()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN') or shutil.which('chromium') or shutil.which('google-chrome'))
 tab=browser.new_page()
 tab.route('**/*',serve)
 errors=[]
 tab.on('pageerror',lambda e: errors.append(str(e)))
 for key,(slug,title,description) in pages.items():
  head=f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{metadata(key,slug,title,description)}
<link rel="stylesheet" href="{asset('style.css')}">
<noscript><style>header .bar,header nav{{display:flex;flex-wrap:wrap}}header #site-nav{{position:static;visibility:visible;opacity:1;transform:none;width:100%;max-height:none;box-shadow:none;pointer-events:auto}}header #menu,.copy-ref,.jump,.pub-controls,.page input,.read{{display:none!important}}body>header{{position:static}}</style></noscript></head>"""
  header=f'<body data-page="{key}"><header><div class="wrap bar"><a href="/" class="logo">Jaeheon Lee<span>.</span></a><button id="menu" aria-expanded="false" aria-controls="site-nav">Menu<span aria-hidden="true"></span></button><nav id="site-nav" aria-label="Main">'
  middle='</nav></div></header>'
  end=f'<footer><noscript>jaeheon_lee[at]berkeley.edu · © Jaeheon Lee · All rights reserved</noscript></footer><script src="{asset("content.js")}"></script><script src="{asset("app.js")}"></script><script defer src="{asset("tracking.js")}"></script></body></html>'
  url=root+'/'+(slug+'/' if slug else '')
  template=head+header+middle+'<main class="wrap"></main>'+end
  tab.route(url,lambda route:route.fulfill(body=template,content_type='text/html'),times=1)
  tab.goto(url)
  if key in ('home','accomplishment'):
   tab.wait_for_load_state('networkidle')
  assert not errors,errors
  assert tab.locator('main h1').count()==1
  nav=tab.locator('nav').inner_html()
  main=tab.locator('main').evaluate('e=>e.outerHTML')
  if key=='accomplishment':
   extra=''
   for label in ['Patents','Software','Conferences']:
    tab.locator('.tabs button').filter(has_text=label).click()
    extra+='<section><h2>'+label+'</h2>'+tab.locator('#list').inner_html()+'</section>'
   main=main.replace('</main>','<noscript>'+extra+'</noscript></main>')
  write(slug,head+header+nav+middle+main+end)
 browser.close()
for old,new in [('accomplishment','publications'),('otheractivities','beyond-research'),('other-activities','beyond-research')]:
 write(old,f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Jaeheon Lee</title><link rel="canonical" href="{root}/{new}/"><meta http-equiv="refresh" content="0;url=/{new}/"><script>location.replace('/{new}/'+location.search+location.hash)</script></head><body><a href="/{new}/">Continue to {new}</a></body></html>""")
Path('robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {root}/sitemap.xml\n')
Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls)+'</urlset>\n')
