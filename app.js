// Shared settings for every page. To update the CV, replace CV.pdf in the repository root.
const siteSettings = {
  cv: '/CV.pdf',
  footer: 'Jaeheon Lee | University of California, Berkeley & Berkeley Lab',
  copyright: year => `Copyright © ${year} All rights reserved`
}

function renderFooter() {
  const footer = document.querySelector('body > footer')
  const block = document.createElement('div')
  block.className = 'wrap'
  block.style.cssText = 'padding:24px 0;text-align:center;line-height:1.7;overflow-wrap:anywhere'
  const copyright = document.createElement('div')
  copyright.style.cssText = 'font-weight:400;color:#435565;font-size:13px'
  let timer
  function syncYear() {
    clearTimeout(timer)
    const now = new Date()
    const year = now.getFullYear()
    copyright.textContent = siteSettings.copyright(year)
    // Browser timers cannot exceed roughly 24.8 days.
    const nextYear = new Date(year + 1, 0, 1)
    timer = setTimeout(syncYear, Math.min(nextYear - now, 2147483647))
  }
  syncYear()
  window.addEventListener('pageshow', syncYear)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncYear()
  })
  const contact=document.createElement('div')
  contact.textContent=['jaeheon_lee','berkeley.edu'].join('[at]')
  block.append(siteSettings.footer,contact,copyright)
  footer.replaceChildren(block)
}
renderFooter()

const pages={career:'Career & Education',research:'Research',teaching:'Teaching',accomplishment:'Publications',skills:'Skills',otheractivities:'Beyond Research'}
const main=document.querySelector('main'),nav=document.querySelector('nav'),menu=document.querySelector('#menu')
const header=menu.closest('header')
function setMenu(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'))
nav.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false)})
document.addEventListener('pointerdown',event=>{
 if(!header.contains(event.target))setMenu(false)
})
header.addEventListener('focusout',event=>{
 if(event.relatedTarget&&!header.contains(event.relatedTarget))setMenu(false)
})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('open')){
  setMenu(false)
  menu.focus()
 }
})
window.addEventListener('pageshow',()=>setMenu(false))
window.addEventListener('resize',()=>{
 if(nav.classList.contains('open')&&!menu.offsetWidth)setMenu(false)
})

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link=(url,label)=>'<a class="external" target="_blank" rel="noopener" href="'+url+'">'+label+'</a>'
const topics=[
['operando-diagnostics','Autonomous Battery Diagnostics','How can a closed-loop system diagnose battery behavior in real time and autonomously choose the next measurement?','<rect x="5" y="19" width="26" height="18" rx="3" fill="#fff" stroke="#153a50"/><path d="M31 25h3v6h-3M9 28h5" fill="none" stroke="#153a50" stroke-width="2"/><path d="M19.5 28h7m-3.5-3.5v7" fill="none" stroke="#176e79" stroke-width="2"/><path d="M55 12v4M55 41v4M45 22h4M75 22h4M62 12v4M62 41v4M45 29h4M75 29h4M69 12v4M69 41v4M45 36h4M75 36h4" fill="none" stroke="#153a50" stroke-width="2"/><rect x="49" y="16" width="26" height="25" rx="3" fill="#e4f5f2" stroke="#153a50"/><path d="M52 30h4l3-8 4 13 3-8 2 3h4" fill="none" stroke="#176e79" stroke-width="2.3"/><path d="M18 19V6H62V12M62 45v6H18V38" fill="none" stroke="#176e79" stroke-width="2.45"/><path d="M42 6L52 6" fill="none" stroke="#176e79" stroke-width="2.9"/><path transform="translate(52 6) rotate(0.0)" d="M-5 -4L0 0 -5 4" stroke="#176e79" stroke-width="2.9"/><path d="M40 51L30 51" fill="none" stroke="#176e79" stroke-width="2.9"/><path transform="translate(30 51) rotate(180.0)" d="M-5 -4L0 0 -5 4" stroke="#176e79" stroke-width="2.9"/><circle cx="39.5" cy="28" r="2.6" fill="#d16b2b" stroke="none"/>'],
['metal-oxygen-batteries','Metal–oxygen batteries','How does humidity change the reactions at a solid-state lithium–oxygen cathode?','<rect x="5" y="8" width="15" height="40" rx="3" fill="#b6e6df" stroke="#153a50"/><rect x="22" y="8" width="9" height="40" rx="3" fill="#e4f5f2" stroke="#176e79"/><rect x="33" y="8" width="16" height="40" rx="3" fill="#176e79" stroke="#176e79"/><path d="M9 28h7" fill="none" stroke="#153a50" stroke-width="2.45"/><path d="M37.5 28h7m-3.5-3.5v7" fill="none" stroke="#fff" stroke-width="2"/><circle cx="38" cy="13" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="43" cy="17" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="38" cy="21" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="38" cy="35" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="43" cy="39" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="38" cy="43" r="1.45" fill="#e4f5f2" stroke="none"/><circle cx="68" cy="15" r="5" fill="#ffdfc2" stroke="#d16b2b"/><circle cx="76" cy="11" r="5" fill="#ffdfc2" stroke="#d16b2b"/><path d="M72 23v5H59" fill="none" stroke="#d16b2b" stroke-width="2.9"/><path d="M62 28L50 28" fill="none" stroke="#d16b2b" stroke-width="2.9"/><path transform="translate(50 28) rotate(180.0)" d="M-5 -4L0 0 -5 4" stroke="#d16b2b" stroke-width="2.9"/><path d="M66 34q-6 8-6 11a6 6 0 0 0 12 0q0-3-6-11Z" fill="#5ab8b3" stroke="none" stroke-width="2.45"/>'],
['confined-electrolytes','Confined electrolytes','How does nanoconfinement of salts affect multivalent ion transport?','<path d="M6 16 23 7 42 16 61 7 78 16M6 39 23 48 42 39 61 48 78 39M6 16V39M78 16v23M23 7l-7 14M61 48l7-14" fill="none" stroke="#153a50" stroke-width="2"/><circle cx="6" cy="16" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="23" cy="7" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="42" cy="16" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="61" cy="7" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="78" cy="16" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="6" cy="39" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="23" cy="48" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="42" cy="39" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="61" cy="48" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="78" cy="39" r="3.2" fill="#b6e6df" stroke="#153a50"/><circle cx="20" cy="31" r="7" fill="#d16b2b" stroke="none"/><path d="M17.4 31h5.2M20 28.4v5.2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M30 30q10-11 19-4" fill="none" stroke="#d16b2b" stroke-width="2.8"/><path d="M49 26L62 28" fill="none" stroke="#d16b2b" stroke-width="2.9"/><path transform="translate(62 28) rotate(8.74616226255521)" d="M-5 -4L0 0 -5 4" stroke="#d16b2b" stroke-width="2.9"/>']]
function cards(){return '<div class="grid">'+topics.map(([slug,title,desc,icon])=>'<a class="topic" href="/research/#'+slug+'"><svg aria-hidden="true" viewBox="0 0 84 56" fill="none" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg><h3>'+title+'</h3><p>'+desc+'</p></a>').join('')+'</div>'}
const section=(title,body)=>'<section class="detail"><h2>'+title+'</h2><div>'+body+'</div></section>'
function entry(s){let [t,...r]=esc(s).split('\n');return '<article><strong>'+t+'</strong>'+r.join('\n')+'</article>'}
function conference({text,url}){
 const [title,meeting]=text.split(/\s*\[(?:Presentation|Poster)\]\.\s+/)
 const type=text.includes('[Poster]')?'Poster Presentation':text.includes('[Presentation]')?'Oral Presentation':''
 const year=meeting?.match(/\b(?:19|20)\d{2}\b/)?.[0]
 const meta=(type?'<span>'+type+'</span>':'')+(url?link(url,'View Abstract'):'')
 return '<article'+(year?' data-year="'+year+'"':'')+'><strong>'+esc(title)+'</strong> '+esc(meeting||'')+(meta?'<div class="conference-meta">'+meta+'</div>':'')+'</article>'
}
// Publication year, journal impact factor, selected JCR category rank and size.
// Prefer the publication year, then the most recent verified year for this journal.
const journalMetrics={
 '2025 Nature Energy':[70.1,1,191,'Energy & Fuels'],
 '2025 Energy & Environmental Science':[30.5,4,191,'Energy & Fuels'],
 '2025 Advanced Energy Materials':[25.5,5,191,'Energy & Fuels'],
 '2025 Journal of the American Chemical Society':[16.6,19,250,'Chemistry, Multidisciplinary'],
 '2024 Journal of Hazardous Materials':[11.3,19,376,'Environmental Sciences'],
 '2023 Nature Communications':[14.7,8,134,'Multidisciplinary Sciences'],
 '2023 Chemical Engineering Journal':[13.4,3,81,'Engineering, Environmental'],
 '2023 Chemical Engineering Research and Design':[3.7,58,170,'Engineering, Chemical'],
 '2022 ACS Applied Materials & Interfaces':[9.5,55,344,'Materials Science, Multidisciplinary'],
 '2022 Advanced Energy Materials':[27.8,9,344,'Materials Science, Multidisciplinary'],
 '2021 Molecules':[4.927,65,179,'Chemistry, Multidisciplinary'],
 '2021 Materials Letters':[3.574,57,161,'Physics, Applied'],
 '2021 Analytical Letters':[2.267,62,87,'Chemistry, Analytical']
}
function journalLine(reference,year,url){
 if(!url||!journalIds.has(doi(url)))return '<i>'+reference+'</i>'
 const comma=reference.indexOf(',')
 const name=reference.slice(0,comma).replace(/^Nature Communication$/,'Nature Communications')
 const rest=reference.slice(comma)
 const journal=name.replaceAll('&amp;','&')
 const latest=Object.keys(journalMetrics).filter(k=>k.slice(5)===journal).sort().pop()
 const metricYear=journalMetrics[year+' '+journal]?year:latest?.slice(0,4)
 const metric=journalMetrics[metricYear+' '+journal]
 const fallback=metricYear!==year
 if(!metric||main.dataset.view!=='accomplishment')return '<i>'+name+rest+'</i>'
 const [jif,rank,size,field]=metric
 const pct=((size-rank+0.5)*100/size).toFixed(1)
 const id='metric-'+encodeURIComponent(doi(url))
 return '<i>'+name+'</i> <button class="jcr-info" popovertarget="'+id+'" title="Show '+metricYear+' category and rank">(IF '+jif+' · Top '+(100-Number(pct)).toFixed(1)+'%'+(fallback?' · JCR '+metricYear:'')+')</button><i>'+rest+'</i>'+
 '<div class="jcr-detail" id="'+id+'" popover><button popovertarget="'+id+'" popovertargetaction="hide" aria-label="Close">×</button>'+
 '<strong>'+name+'</strong>'+metricYear+' Journal Impact Factor · '+jif+'<br>'+field+' · Rank '+rank+' of '+size+
 '<br>JIF percentile · '+pct+'%<p>'+(fallback?'Latest verified metrics for this journal. Publication year '+year+'. ':'')+'Percentile based on the '+metricYear+' category rank.</p></div>'
}
function highlights(){
 const items=[
 ['Nov 2026','Presented two talks and a poster at the AIChE Annual Meeting in Minneapolis, covering nanoconfined electrolytes and solid-state lithium–oxygen batteries.','/publications/#conferences','Presentations'],
 ['Oct 2026','Selected to represent a science thrust with a poster on zinc-ion transport in metal–organic frameworks at the ESRA Science and Management Review.','/research/#confined-electrolytes','Project'],
 ['Oct 2026','Co-authored a paper in <i>Energy &amp; Environmental Science</i> on how pH and ion insertion affect oxygen electrocatalysis on MnO₂.','https://doi.org/10.1039/d6ee04309g','Paper'],
 ['Sep 2026','Granted U.S. Patent No. 12,723,966 as a co-inventor of a dynamic swatch testing device and method.','https://patents.google.com/patent/US12723966B2/en','Patent'],
 ['Summer 2026','Received a student rating of 7.00 out of 7 as a graduate student instructor for Battery Science and Engineering at UC Berkeley.','/teaching/#courses','Course']]
 return '<section class="news"><h2>News &amp; Highlights</h2>'+items.map(([date,copy,url,label])=>'<div class="event"><span>'+date+'</span><div>'+copy+' '+(url.startsWith('/')?'<a href="'+url+'">'+label+' →</a>':link(url,label+' ↗'))+'</div></div>').join('')+'</section>'
}
function professionalService(){
 const journals=['Nature Communications','Advanced Functional Materials','Chemistry of Materials','ACS Sustainable Chemistry & Engineering','Microporous and Mesoporous Materials','Journal of Hazardous Materials','Journal of Hazardous Materials Advances','Journal of Energy Storage']
 return group('Professional service',pair(
 block('Journal peer review',list(journals)+'<p>ACS Reviewer Lab · September 2025</p>'),
 block('Judging',list(['2026 · AIChE Annual Student Conference, Undergraduate Student Poster Competition','2026 · Contra Costa County Regional Science Fair','2025 & 2026 · West Contra Costa Unified School District Science & Engineering Fair']))))
}
function feedback(){
 const quotes=[
 'His explanations made everything seem so intuitive and easy.',
 'He always cares about the overall understanding of students and goes out of his way to provide help for us.',
 'I gained a lot out of his OH, and I think he was the best at explaining the harder math concepts that the class encounters.',
 'He always thinks before answering questions, which is always a great sign that he truly cares about the students.',
 'The best part about Jaeheon is that he\'s got all these different perspectives on the material.',
 'Overall he was an incredible resource and his discussion sections and Friday morning office hours were invaluable for my success in this class.',
 'He goes over the concepts on a much more relatable basis and goes above and beyond during office hours.',
 'I would not have been able to succeed in this class at all without him.']
 const grid=arr=>'<div class="quotes">'+arr.map(q=>'<blockquote>“'+esc(q)+'”</blockquote>').join('')+'</div>'
 return group('Student feedback','<div class="feedback"><p class="tag">UC Berkeley · Excerpts from student evaluations</p>'+grid(quotes.slice(0,4))+expand('Four more comments',grid(quotes.slice(4)))+link('/media/teaching.webp','Read the original evaluations ↗')+'</div>')
}
const projectInfo={
 battery:['metal-oxygen-batteries',null,'Li–O₂|Humidity|HiDEMS'],
 zinc:['confined-electrolytes','Ongoing','Zn²⁺ transport|MOFs|Nanoconfinement'],
 overview:['operando-diagnostics'],
 materials:['membranes',null,'Materials|Membranes'],
 flow:['gas-transport',null,'Gas transport|Modeling'],
 ar:['augmented-reality',null,'Computer vision|Python'],
 janggi:['smart-janggi',null,'Robotics|Mechatronics'],
 piano:['cocktail-piano',null,'Machine learning|Music'],
 seebeck:['thermoelectrics',null,'LabVIEW|Instrumentation']
}
function projectLabels(state,tags){
 if(!tags)return ''
 const badge=state==='Ongoing'?'<span class="state ongoing">Ongoing</span>':'' 
 return '<div class="project-tags">'+badge+tags.split('|').map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'
}
function anchors(){
 const hash=location.hash.slice(1)
 if(hash==='conferences'&&main.dataset.view==='accomplishment'){
  main.querySelector('.tabs button[value="Conferences"]')?.click()
 }
 const dest=document.getElementById(hash)
 if(dest&&hash)requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}))
}
const paperTopics={
 'd6ee04309g':'Electrocatalysis|MnO₂',
 's41560-026-01988-w':'Batteries|Cathodes',
 'aenm.202504050':'Batteries|Li–O₂|Operando',
 'jacs.5c12089':'Electrolytes|Reactive oxygen',
 'jacs.5c07551':'MOFs|CO₂ capture',
 'j.jhazmat.2024.134311':'Modeling|Gas transport',
 's41467-023-43808-9':'Batteries|Operando',
 'j.cej.2023.145301':'Modeling|Adsorption',
 'j.cherd.2023.06.020':'Modeling|Gas transport',
 'acsami.2c06940':'Materials|Membranes',
 'kscfe.2022.27.2.046':'Modeling|Fluid dynamics',
 'aenm.202201001':'Energy harvesting|Sensors',
 'molecules26133837':'MOFs|Adsorption',
 'j.matlet.2020.129105':'MOFs|Materials',
 '00032719.2020.1768399':'MOFs|Spectroscopy'
}
const tagsFor=x=>paperTopics[doi(x.url)?.split('/').pop()]||''
const isFirst=x=>/^J\. Lee(?:[¹*]+)?\s*,/.test(x.text.trim())
function journalPaper(item,parts){
 const {text,url}=item
 const year=parts[1].match(/\((\d{4})\)\.$/)[1]
 const names=parts[1].replace(/ \(\d{4}\)\.$/,'').split(', ')
 // The third author of this Analytical Letters paper shares the same initials.
 const authorIndex=doi(url)==='10.1080/00032719.2020.1768399'?names.lastIndexOf('J. Lee'):names.indexOf('J. Lee')
 const authors=names.map((name,i)=>i===authorIndex?'<b>'+name+'</b>':name).join(', ')
 const full=main.dataset.view==='accomplishment'
 const key=doi(url).replace(/[^a-z0-9]+/g,'-')
 const tags=tagsFor(item)
 const downloads=full?['bib','ris'].map(ext=>'<a class="export" download href="/citations/'+key+'.'+ext+'">'+(ext==='bib'?'BibTeX':'RIS')+'</a>').join(''):''
 const topics=full?'<div class="paper-top"><time>'+year+'</time><div class="keywords">'+tags.split('|').map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></div>':''
 const menu=full?'<details class="cite-menu"><summary>Cite</summary><div>'+downloads+'<button type="button" class="copy-ref" aria-live="polite">Copy citation</button></div></details>':''
 return '<article class="journal-entry" data-year="'+year+'">'+topics+'<strong>'+parts[2]+'</strong><div class="byline">'+authors+'</div><div class="source-line">'+journalLine(parts[3],year,url)+(full?'':' · '+year)+'</div>'+
 '<div class="paper-actions">'+link(url,full?'View<span class="action-name"> publication</span> ↗':'View publication ↗')+menu+(full?citationBadge(url):'')+'</div></article>'
}
document.addEventListener('click',async e=>{
 for(const menu of document.querySelectorAll('.cite-menu[open]')){
  if(!menu.contains(e.target)||e.target.closest('a.export'))menu.open=false
 }
 const button=e.target.closest('.copy-ref')
 if(!button)return
 const menu=button.closest('details')
 const url=menu.parentElement.querySelector('a.external').href
 const record=data.publications.Journals.find(x=>doi(x.url)===doi(url))
 const citation=record.text.replace('Nature Communication,','Nature Communications,')+' https://doi.org/'+doi(url)
 try{
  await navigator.clipboard.writeText(citation)
  button.textContent='Copied!'
  setTimeout(()=>{if(button.textContent==='Copied!'){menu.open=false;button.textContent='Copy citation'}},1400)
 }catch{
  window.prompt('Copy this citation',citation)
 }
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const menu=document.querySelector('.cite-menu[open]')
 if(menu){menu.open=false;menu.querySelector('summary').focus()}
})
function paper({text,url}){
 let parts=esc(text).match(/^(.+?\(\d{4}\)\.)\s*(.+?)\. (.+)$/s)
 if(parts&&journalIds.has(doi(url)))return journalPaper({text,url},parts)
 return '<article>'+(parts?'<strong>'+parts[2]+'</strong>'+parts[1].replace(/\bJ\. Lee\b/g,'<b>J. Lee</b>')+'<br>'+journalLine(parts[3],parts[1].match(/\((\d{4})\)\.$/)[1],url):esc(text))+(url?' &nbsp; '+link(url,data.publications.Patents.some(p=>p.url===url)?'View patent':'View publication')+citationBadge(url):'')+'</article>'
}
function selectedJournals(){return data.publications.Journals.filter(({text})=>/^J\. Lee(?:[¹*]+)?\s*,/.test(text.trim())).slice(0,4)}
function home(){
let [scholar,linkedin]=data.links
const cv=siteSettings.cv
const selected=selectedJournals()
const intro='<div class="intro"><div><div class="label">Battery electrochemistry</div><h1>Jaeheon Lee</h1><div class="role">Ph.D. Candidate in Chemical Engineering at UC Berkeley</div><p class="mission">Investigating interfacial reactions and ion transport in solid-state electrochemical energy systems through operando diagnostics.</p><div class="links"><a class="primary" target="_blank" rel="noopener" href="'+cv+'">View CV</a>'+link(scholar,'Google Scholar')+link(linkedin,'LinkedIn')+'</div></div><div class="photo"><img src="/media/preview/portrait-480.webp" srcset="/media/preview/portrait-240.webp 240w, /media/preview/portrait-480.webp 480w" sizes="(max-width:760px) 148px, 300px" width="480" height="480" style="height:auto" fetchpriority="high" alt="Jaeheon Lee"></div></div>'
const research='<section><div class="row"><h2>Research interests</h2><a href="/research/">Explore research</a></div>'+cards()+'</section>'
const about='<section class="about"><h2>About me</h2><p style="font-size:16px">Jaeheon is a Ph.D. Candidate in Chemical Engineering at <a class="external" target="_blank" rel="noopener" href="https://www.berkeley.edu/">UC Berkeley</a>, and a Graduate Student Research Assistant at <a class="external" target="_blank" rel="noopener" href="https://www.lbl.gov/">Lawrence Berkeley National Laboratory</a>. His research interests span sustainable energy and environmental solutions, bridging fundamental science with practical applications. He is currently focusing on the Fundamental Electrochemistry of Metal-Oxygen Cathodes and Nano-confined Electrolytes in Solid-State Batteries, with specific interests in:</p><ol style="padding-left:1.4em;color:#40546a"><li>Electrochemistry of Solid-state Metal-oxygen Batteries.</li><li>Solid-state Battery Electrochemistry &amp; Nano-confined Ion Transport.</li><li>Operando Battery Diagnostic System Development.</li></ol><p>Jaeheon received his B.S. in Mechanical Engineering and B.S. in Chemical Engineering (Double Major) at <a class="external" target="_blank" rel="noopener" href="https://postech.ac.kr/eng/index.do">POSTECH</a> in 2019. Following graduation, he served as a Research Officers for National Defense (<a class="external" target="_blank" rel="noopener" href="https://www.rond.or.kr/">ROND</a>, Army First Lieutenant) and a researcher in the Chem-Bio technology center at the <a class="external" target="_blank" rel="noopener" href="https://add.re.kr/eps">Agency for Defense Development</a> (ADD) for 3 years. His work at ADD focused on developing porous materials and membranes for the adsorption and decomposition of hazardous substances, and optimizing gas flow structures through numerical modeling &amp; computational analysis.</p></section>'
const publications='<section><div class="row"><h2>Selected publications</h2><a href="/publications/">All publications</a></div><div class="selected-papers">'+selected.map(paper).join('')+'</div></section>'
return intro+research+highlights()+about+publications
}
// Verified DOI snapshot. Keep a readable graph even when the API is offline.
const savedCitations={"10.1039/d6ee04309g":[2,{"2026":2}],"10.1038/s41560-026-01988-w":[29,{"2026":29}],"10.1002/aenm.202504050":[5,{"2026":5}],"10.1021/jacs.5c12089":[9,{"2026":9}],"10.1021/jacs.5c07551":[10,{"2025":2,"2026":8}],"10.1016/j.jhazmat.2024.134311":[7,{"2024":2,"2025":1,"2026":4}],"10.1038/s41467-023-43808-9":[26,{"2024":5,"2025":8,"2026":13}],"10.1016/j.cej.2023.145301":[8,{"2024":3,"2025":2,"2026":3}],"10.1016/j.cherd.2023.06.020":[5,{"2023":1,"2026":4}],"10.1021/acsami.2c06940":[14,{"2023":3,"2024":3,"2025":3,"2026":5}],"10.6112/kscfe.2022.27.2.046":[0,{}],"10.1002/aenm.202201001":[33,{"2022":3,"2023":8,"2024":11,"2025":6,"2026":5}],"10.3390/molecules26133837":[20,{"2022":4,"2023":4,"2024":4,"2025":5,"2026":3}],"10.1016/j.matlet.2020.129105":[18,{"2021":2,"2022":5,"2023":3,"2024":2,"2025":1,"2026":5}],"10.1080/00032719.2020.1768399":[8,{"2020":1,"2021":2,"2022":1,"2023":4}]}
const doi=url=>String(url).toLowerCase().match(/10\.\d{4,9}\/[^?#\s]+/)?.[0]
let scholar=null, citationStats=savedCitations, citationDate='2026-12-14', workIds={}, refreshJournal
const journalIds=new Set(data.publications.Journals.map(x=>doi(x.url)).filter(Boolean))
const countFor=x=>citationStats[doi(x.url)]?.[0]??0
const citingUrl=id=>'https://openalex.org/works?filter=cites:'+id
function citationBadge(url){
 const key=doi(url), n=citationStats[key]?.[0]
 if(!journalIds.has(key)||!n)return ''
 if(scholar){
  const target=scholar.cites[key]
  const href=target?'https://scholar.google.com/scholar?hl=en&cites='+encodeURIComponent(target):data.links[0]+'&view_op=view_citation&citation_for_view='+encodeURIComponent(scholar.ids[key])
  return '<a class="cite-pill" target="_blank" rel="noopener" title="View citations on Google Scholar" href="'+href+'">Cited by '+n+'</a>'
 }
 const id=workIds[key]
 const href=id?citingUrl(id):'https://openalex.org/works?filter=doi:'+encodeURIComponent(key)
 return '<a class="cite-pill" target="_blank" rel="noopener" title="View citations on OpenAlex" data-doi="'+encodeURIComponent(key)+'" href="'+href+'">Cited by '+n+'</a>'
}
async function loadCitations(){
 if(location.protocol==='file:')return
 try{
  const response=await fetch(new URL('/citations.json',document.baseURI),{cache:'no-cache'})
  if(!response.ok)return
  const {stats,date,workIds:ids={},scholar:profile}=await response.json()
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<citationDate)return
  if(profile){
   const valid=n=>Number.isInteger(n)&&n>=0
   if(![profile.citations,profile.h_index,profile.i10_index].every(valid)||!profile.years||!Object.values(profile.years).every(valid)||!profile.ids||!profile.cites)return
   if(!Object.keys(profile.ids).length||!Object.keys(profile.ids).every(k=>valid(stats[k]?.[0])))return
   scholar=profile
   citationStats=stats
   citationDate=date
   refreshJournal?.()
   return
  }
  if(![...journalIds].every(key=>{
   const [n,years]=stats[key]||[]
   return Number.isInteger(n)&&n>=0&&years&&Object.values(years).every(x=>Number.isInteger(x)&&x>=0)
  }))return
  citationStats=stats
  citationDate=date
  for(const key of journalIds)if(/^W\d+$/.test(ids[key]))workIds[key]=ids[key]
  refreshJournal?.()
  // Older snapshots predate work IDs. Resolve them in one public request.
  const missing=[...journalIds].filter(key=>!workIds[key]&&stats[key][0])
  if(!missing.length)return
  const params=new URLSearchParams({filter:'doi:'+missing.join('|'),select:'id,doi',per_page:100})
  const lookup=await fetch('https://api.openalex.org/works?'+params)
  if(!lookup.ok)return
  for(const w of (await lookup.json()).results){
   const key=doi(w.doi),id=w.id.split('/').pop()
   if(journalIds.has(key)&&/^W\d+$/.test(id))workIds[key]=id
  }
  main.querySelectorAll('.cite-pill').forEach(a=>{
   const id=workIds[decodeURIComponent(a.dataset.doi)]
   if(id)a.href=citingUrl(id)
  })
 }catch{ /* Keep the bundled snapshot when offline. */ }
}
function citationPanel(){
 const panel=document.createElement('aside')
 panel.className='impact'
 panel.setAttribute('aria-label','Journal citation metrics')
 main.append(panel)
 const ids=[...new Set(data.publications.Journals.map(x=>doi(x.url)).filter(Boolean))]
 function draw(stats,date){
  const rows=ids.map(id=>stats[id]).filter(Boolean)
  const counts=rows.map(r=>r[0]).sort((a,b)=>b-a)
  const years=scholar?.years||{}
  if(!scholar)for(const [,y] of rows)for(const [year,n] of Object.entries(y))years[year]=(years[year]||0)+n
  const max=Math.max(1,...Object.values(years))
  const last=Number(date.slice(0,4))
  const start=Math.max(last-9,Math.min(last,...Object.keys(years).map(Number)))
  let bars=''
  for(let year=start;year<=last;year++){
   const n=years[year]||0
   bars+='<div title="'+year+' · '+n+' citations"><b>'+n+'</b><span style="height:'+110*n/max+'px"></span>'+year+'</div>'
  }
  const metric=(name,n)=>'<div><span>'+name+'</span><b>'+n+'</b></div>'
  panel.innerHTML=`<style>
  .impact{display:grid;grid-template-columns:1fr 1.8fr;gap:24px 6%;background:#f3f7fa;padding:26px 30px;margin:0 0 32px;border-radius:8px}
  .impact h2{font-size:20px;margin-bottom:14px}.impact .numbers>div,.impact footer{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .impact .numbers>div{padding:5px 0;border-bottom:1px solid #d5e1e9;font-size:15px}.numbers b{font-size:21px;font-weight:620}
  .impact .bars{display:flex;gap:4px;align-items:end;min-height:155px;text-align:center;font-size:12px;font-variant-numeric:tabular-nums}
  .impact .bars div{flex:1;display:grid;justify-items:center;gap:4px}.impact .bars span{width:62%;max-width:44px;background:#216582;border-radius:3px 3px 0 0}.impact .bars div:last-child span{background:#d99d23}.impact .bars div:hover span{background:#103654}
  .impact footer{grid-column:1/-1;background:transparent;padding-top:14px;font-size:13px;font-weight:450;color:#465e72}.impact footer a{font-weight:600}
  @media(max-width:740px){.impact{grid-template-columns:1fr;padding:18px 12px;gap:18px}.impact .bars{font-size:clamp(9px,2.6vw,12px);gap:1px}}
  </style><div class="numbers"><h2>Citation overview</h2>${metric('Citations',scholar?.citations??counts.reduce((a,b)=>a+b,0))}${metric('h-index',scholar?.h_index??counts.filter((n,i)=>n>=i+1).length)}${metric('i10-index',scholar?.i10_index??counts.filter(n=>n>=10).length)}</div><div><h2>Citations by year</h2><div class="bars">${bars}</div></div><footer><span>Last update: ${date}</span>${link(data.links[0],'Google Scholar ↗')}</footer>`
 }
 const redraw=()=>draw(citationStats,citationDate)
 redraw()
 return redraw
}
function publications(){
 const redraw=citationPanel()
 let group='Journals',pub=data.publications
 main.insertAdjacentHTML('beforeend','<input type="search" placeholder="Search titles, authors, keywords or years" aria-label="Search current category"><div id="conferences" class="pub-controls"><div class="tabs"></div><label class="first-check"><input type="checkbox">First author only</label><label class="sort-label">Sort by <select aria-label="Sort journals"><option value="new">Newest first</option><option value="most">Most cited</option><option value="least">Least cited</option><option value="old">Oldest first</option></select></label></div><div id="list" aria-live="polite"></div>')
 let input=main.querySelector('input'),tabs=main.querySelector('.tabs')
 const sort=main.querySelector('.sort-label select')
 const yearOf=x=>Number(x.text.match(/\((\d{4})\)/)?.[1]||0)
 function show(){
 first.parentElement.hidden=sort.parentElement.hidden=group!=='Journals'
 for(let b of tabs.children){b.classList.toggle('active',b.value===group);b.setAttribute('aria-pressed',b.value===group)}
 let norm=s=>s.toLowerCase().replace(/(\d)[,-](?=\d)/g,'$1').replace(/[‑–−]/g,'-')
 const matches=pub[group].filter(x=>(group!=='Journals'||!first.checked||isFirst(x))&&norm(x.text+' '+x.url+' '+tagsFor(x)).includes(norm(input.value.trim())))
 if(group==='Journals'){
  matches.sort((a,b)=>{
   const diff=countFor(b)-countFor(a)
   if(diff&&sort.value==='most')return diff
   if(diff&&sort.value==='least')return -diff
   return sort.value==='old'?yearOf(a)-yearOf(b):yearOf(b)-yearOf(a)
  })
 }
 main.querySelector('#list').innerHTML=matches.map(group==='Conferences'?conference:paper).join('')||'<p>No matches in this category.</p>'
 for(const item of main.querySelectorAll('#list article')){
 const year=item.textContent.match(/\b(?:19|20)\d{2}\b/)
 if(year&&!item.dataset.year)item.dataset.year=year[0]
 }
 }
 for(let k in pub){let b=document.createElement('button');b.value=k;b.textContent=k+' · '+pub[k].length;b.onclick=()=>{group=k;show()};tabs.append(b)}
 refreshJournal=()=>{redraw();if(group==='Journals')show()}
 const first=main.querySelector('.first-check input')
 first.onchange=show
 sort.onchange=show
 input.oninput=show;show()
 main.querySelector('.page').append(input)
}
const fig=(src,alt)=>'<img class="figure" src="'+src+'.webp" alt="'+alt+'">'
// Shared layouts for the four portfolio pages
const lines = s => s.split('\n').filter(Boolean)
const list = (items, cls='') => '<ul class="'+cls+'">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'
const group = (title,body) => '<section class="folio">'+(title?'<h2>'+title+'</h2>':'')+body+'</section>'
const pair = (...items) => '<div class="pair">'+items.join('')+'</div>'
const block = (title,body,tag='') => '<article class="stack">'+(tag?'<p class="tag">'+esc(tag)+'</p>':'')+'<h3>'+esc(title)+'</h3>'+body+'</article>'
function visual(name,alt){
 const figures={battery:'Picture_1.png',zinc:'Picture_2.png'}
 const path='/media/'+(figures[name]||name+'.webp')
 const key=path.split('/').pop().split('.')[0]
 const wide=name==='teaching'||name==='career'
 const low=wide?800:520
 const high=wide?(name==='teaching'?1440:1296):960
 const height=({teaching:527,career:942,zinc:564,overview:447,janggi:555,piano:521,seebeck:521})[name]||563
 const sizes=wide?'(max-width:1200px) 92vw, 1120px':'(max-width:850px) 92vw, (max-width:1220px) 39vw, 470px'
 const base='/media/preview/'+key+'-'
 const priority=name==='battery'?'fetchpriority="high"':'loading="lazy"'
 return `<a class="visual" href="${path}" target="_blank" rel="noopener" title="Open full image"><img src="${base}${high}.webp" srcset="${base}${low}.webp ${low}w, ${base}${high}.webp ${high}w" sizes="${sizes}" width="${high}" height="${height}" decoding="async" ${priority} alt="${esc(alt).replaceAll('"','&quot;')}"></a>`
}
function careerPage(a){
 const [awards,certificates,activities]=a[7].split(/\n(?:Certificate|Activities)\n/)
 const [undergrad,clubs]=a[11].split('\nActivities\n')
 const lab=link('https://www.mccloskeylab.com/','The McCloskey Lab')
 const roles=lines(a[1]), add=lines(a[2])
 const links=['https://kgsa.net/','https://electrochemistry.berkeley.edu/ecs-student-chapter','https://www.cbe-gsac.com/home']
 const service=list(lines(activities)).replace('ECS Student Chapter (2025, 2024: Vice President)','ECS Student Chapter (2024–2026: Vice President)').replace(/Korean Graduate Students Association|University of California-Berkeley ECS Student Chapter|CBE Graduate Student Advisory Committee/g,t=>link(links.shift(),t))
 const thesis='Understanding the Electrochemistry of Metal-Oxygen Cathodes and Nanoconfined Electrolytes in Solid-State Batteries'
 const summer=lines(clubs).filter(x=>x.includes('| Summer')).map(x=>x.split(' | ').reverse().join(' · '))
 const educationDetail=i=>{
  const info=lines(a[i+2]).map(esc).join('<br>').replace('The McCloskey Lab',lab)
  if(i===4)return info+'<div style="margin-top:10px"><b>Ph.D. thesis</b><br><i>'+esc(thesis)+'</i></div>'
  if(i===8)return info+'<div style="margin-top:10px"><b>Summer study</b><br>'+summer.map(esc).join('<br>')+'</div>'
  return info
 }
 const job=(name,role,line)=>cvRow(line.split(' (').pop().slice(0,-1),name,role+' · '+esc(line.split(' (')[0]))
 return jump(['Experience','Education','Awards','Certificates','Leadership','Service'])+
 group('',job(roles[1],roles[2],roles[5])+job(roles[0],roles[2]+' · '+lab,roles[4])+cvRow('Summer 2026 · Spring 2025 · Spring 2024',roles[0],roles[6]+' · '+roles[7].split(' (')[0])+
 job(add[0],add[1],add[2])+expand('Career overview','<p>My work combines electrochemistry, transport and instrument design. Before Berkeley, I studied mechanical and chemical engineering at POSTECH and spent three years at the Agency for Defense Development.</p>'+visual('career','Education and appointments')))+
 group('Education',[4,8,12].map(i=>cvRow((i===4?'Expected ':'')+a[i],a[i+1].replace('\n',' · '),educationDetail(i))).join(''))+
 group('Scholarships & awards',pair(block('UC Berkeley',list(lines(awards).slice(1))),block('POSTECH',list(lines(undergrad).slice(1)))))+
 group('Certificates',list(lines(certificates)))+
 group('Leadership & activities',pair(block('UC Berkeley',service),block('POSTECH',list(lines(clubs).filter(x=>!x.includes('| Summer'))))))+
 professionalService()
}
function researchPage(a){
 const cite=(doi,label)=>link('https://doi.org/'+doi,label)
 const heading=t=>'<h3>'+esc(t)+'</h3>'
 const text=t=>'<p>'+esc(t)+'</p>'
 const source=s=>'<p style="font-size:14px;margin:10px 0 0">'+s+'</p>'
 const row=(img,title,body)=>'<article class="research-row" id="'+projectInfo[img][0]+'">'+visual(img,title)+'<div>'+heading(title)+projectLabels(...projectInfo[img].slice(1))+body+'</div></article>'
 const video=url=>link(url,'Watch project video')
 return group(a[0],row('overview','Operando diagnostics and gas transport',
 text('How much of the current during charging reverses the discharge reaction, and how much drives side reactions? A custom cell tracks gas uptake and release under controlled humidity during cycling. Pairing these measurements with current and voltage helps distinguish competing reaction pathways. A related question in gas filtration is how molecular transport and adsorption determine when a gas passes through a porous filter.')))+
 group(a[1],row('battery','Oxygen recovery in solid-state lithium–oxygen batteries',
 text('Does charging return the oxygen consumed during discharge? HiDEMS tracks gas uptake and release under controlled humidity. In cells with porous carbon cathodes, the main discharge product shifted from Li₂O₂ to LiOH over successive cycles. Charging cells containing LiOH released little O₂ and produced more CO₂ through carbon corrosion.')+
 source(cite('10.1002/aenm.202504050','J. Lee et al., 2026, Advanced Energy Materials, 16(1), e04050'))+
 heading('Carbon-free MnO₂ cathodes for solid-state lithium–oxygen batteries')+projectLabels('Ongoing','MnO₂|Carbon-free cathodes')+
 text('Carbon corrosion complicates measurements of oxygen evolution during charging. Comparing carbon-free MnO₂ cathodes with different crystal structures helps isolate how each structure influences oxygen release during LiOH oxidation under humid conditions.')+
 source('GRC 2026 · AIChE 2026')+
 source('J. Lee et al., 2027, in preparation'))+
 row('zinc','Zinc-ion transport in nanoconfined electrolytes',
 text('Can nanoscale pores restrict anion motion while still allowing zinc ions to move? This project examines how confining zinc salts within zirconium-based metal–organic frameworks affects the mobility of each ion.')+
 source('ESRA Science and Management Review · AIChE 2026 (280e)')+
 source('J. Lee et al., 2027, in preparation')))+
 group('Agency for Defense Development',
 row('materials','Breathable membranes for gas and aerosol filtration',
 text('Protective membranes must capture particles and gases while allowing air and water vapor to pass. In a thin electrospun membrane, the fiber network filtered aerosols while embedded adsorbent particles captured gases.')+
 source(cite('10.8080/1020210039096','J. Lee et al., 2021, KR Patent, 10-2293323'))+
 source(cite('10.3390/molecules26133837','J. Lee et al., 2021, Molecules, 26(13), 3837'))+
 source(cite('10.1021/acsami.2c06940','J. Lee et al., 2022, ACS Applied Materials & Interfaces, 14(28), 32522–32532')))+
 row('flow','Gas purification and adsorption modeling',
 text('How long can a porous filter capture a gas before it begins to pass through? Breakthrough curves trace the rise in gas concentration at the filter outlet. Fitting a transport model to these curves with a genetic algorithm helped characterize gas adsorption over time.')+
 source(cite('10.8080/1020210039814','J. Lee et al., 2021, KR Patent, 10-2319167'))+
 source(cite('10.8080/1020220122649','J. Lee et al., 2023, KR Patent, 10-2529422'))+
 source(link('https://patents.google.com/patent/US12589267B2/en','H. Jung et al., 2026, U.S. Patent No. 12,589,267 B2'))+
 source(cite('10.1016/j.cej.2023.145301','J. Lee et al., 2023, Chemical Engineering Journal, 473, 145301')))+
 row('ar','Mobile augmented reality for image classification',
 text('How can a portable device display image classifications alongside a live camera feed? A Raspberry Pi 3 Model B+ integrated the camera, a Python classification model and the display in a single system.')+
 source('Poster · Korea Institute of Military Science and Technology Conference (2020)'))) +
 group(a[9],
 row('janggi','Smart Janggi',
 text('Playing Janggi on a physical board requires a robot to recognize the position of each piece and translate a chosen move into motion. The capstone prototype combined Python software, a Raspberry Pi and an Arduino to read the board, select a move and reposition the piece with a 3D-printed mechanism.')+
 source('Mechanical engineering capstone · '+video('https://youtu.be/u_xDlR5_NGM')))+
 row('piano','CocktailPiano',
 text('Could the mood of a piano performance guide the choice of a cocktail? A Python model interpreted the music, and an automated dispenser mixed a matching drink. The prototype combined a LattePanda Alpha with an Arduino Mega.')+
 source('POSTECH UGRP Grand Prize (2019) · '+video('https://www.youtube.com/watch?v=v7P4J5dMQQM')))+
 row('seebeck','Rapid screening of thermoelectric materials',
 text('Screening thermoelectric materials requires a quick way to compare the voltage each sample generates for a given temperature difference. A LabVIEW interface controlled Keithley instruments to measure the Seebeck coefficient of different materials at room temperature.')+
 source('Research internship · Thermal & Energy Lab')))
}
const cvRow=(date,title,info)=>'<div class="cvrow"><small>'+esc(date)+'</small><div><h3>'+esc(title)+'</h3>'+info+'</div></div>'
const expand=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>'
const jump=labels=>'<div class="jump">'+labels.map((x,i)=>'<button class="'+(i?'':'chosen')+'">'+x+'</button>').join('')+'</div>'
function organizeResearch(){
 const [overview,...groups]=main.querySelectorAll('.folio')
 overview.insertAdjacentHTML('afterend',jump(['All projects','UC Berkeley & Berkeley Lab','ADD','POSTECH']))
 for(const g of groups){
  const label=g.querySelector('h2')
  label.hidden=true
  for(const box of g.querySelectorAll('.research-row > div')){
   box.insertAdjacentHTML('afterbegin','<small>'+label.textContent+'</small>')
  }
 }
 const buttons=main.querySelectorAll('.jump button')
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.classList.toggle('chosen',x===b))
  groups.forEach((g,j)=>g.hidden=i!==0&&j!==i-1)
 })
}
function earlierCourse(course,role,institution){
 const match=course.match(/^(.+) \((.+), ((?:Spring|Summer|Fall|Winter) \d{4})\)$/)
 if(!match)return cvRow('',course,esc([role,institution].filter(Boolean).join(' · ')))
 const [,title,codeOrSchool,term]=match
 return cvRow(term,title,esc([institution&&codeOrSchool,role,institution||codeOrSchool].filter(Boolean).join(' · ')))
}
function teachingPage(a){
 const [,battery,transport]=lines(a[0]),[school,role,...courses]=lines(a[3])
 const scores=[battery,transport].flatMap(course=>{
  const code=course.split('(')[1].split(',')[0]
  return [...course.matchAll(/(Summer|Spring|Fall|Winter) (\d+) \[Overall rate: ([\d.]+)\/7\.00\]/g)].map(([,term,year,n])=>({code,term:term+' '+year,n,title:course.split(' (')[0]}))
 })
 return '<div class="award"><small>UC Berkeley · August 2024</small><h2>Outstanding Graduate Student Instructor Award</h2><a href="#feedback">Read student feedback ↓</a></div>'+
 group('Courses','<p class="tag">Graduate Student Instructor · UC Berkeley</p><table class="ratings"><thead><tr><th>Course</th><th>Term</th><th>Rating</th></tr></thead><tbody>'+scores.map(({term,title,code,n})=>'<tr><th scope="row">'+esc(title)+'<small>'+esc(code)+'</small></th><td>'+term+'</td><td><b>'+n+'</b> / 7.00</td></tr>').join('')+'</tbody></table>').replace('<section','<section id="courses"')+
 feedback().replace('<section','<section id="feedback"')+
 group('Certificates',list(lines(a[2]).slice(1)))+
 group('Earlier teaching',courses.map(course=>earlierCourse(course,role,school)).join('')+
 lines(a[4]).slice(1).map(course=>earlierCourse(course,lines(a[4])[0])).join(''))
}
const iconPaths=["M4 13h32v23H4z M13 13V7h14v6M4 20l16 5 16-5M20 21v7", "M3 17 20 8l17 9-17 9zM10 22v9q10 6 20 0v-9M36 18v12", "M14 4h12M17 4v13L6 34q-1 2 3 2h22q4 0 3-2L23 17V4M12 25h16", "M3 22h7l4-12 6 23 6-27 5 16h6", "M13 10 3 20l10 10M27 10l10 10-10 10M23 6l-6 28", "M16 29V10l18-4v20M16 29a6 4 0 1 1-12 0 6 4 0 1 1 12 0M34 26a6 4 0 1 1-12 0 6 4 0 1 1 12 0M16 15l18-4", "M12 6h16M15 6q1 6-5 12Q4 27 14 35h12Q36 27 30 18q-6-6-5-12M9 21h22M10 28h20", "M5 8h30v20H5zM14 35h12M20 28v7M10 21l6-6 6 5 7-7", "M20 5l14 7v16l-14 7-14-7V12zM6 12l14 8 14-8M20 20v15"]
const symbolFor=i=>'<svg aria-hidden="true" width="36" height="36" viewBox="0 0 40 40"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="'+iconPaths[i]+'"/></svg>'
function skillCards(a){
 const fields=[
 [7,'Custom Instrument Development','Humidity-controlled cells|Gas analysis|LabVIEW|Arduino'],
 [3,'Electrochemical Characterization','DEMS|Cell cycling|Voltammetry'],
 [2,'Materials Characterization','Physisorption|SEM–EDS|FTIR|TGA|DVS|Raman|XRD'],
 [8,'Mechanical Design & Fabrication','SolidWorks|CATIA|3D printing'],
 [4,'Programming & Automation','Python|MATLAB|C|C++|Device control'],
 [0,'Numerical Modeling & Simulation','COMSOL|CFD|Deep learning']]
 return '<div class="award"><small>Instrument development</small><h2>Measuring gases during battery cycling</h2><p>A humidity-controlled electrochemical cell and LabVIEW automation connect gas measurements with battery performance.</p><a href="/research/#operando-diagnostics">See operando diagnostics →</a></div><div class="tiles">'+fields.map(([i,t,tags])=>'<div class="tile">'+symbolFor(i)+'<h3>'+t+'</h3>'+list(tags.split('|'),'pills')+'</div>').join('')+'</div><div class="wash lang"><h3>Languages</h3>'+lines(a[1]).reverse().map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+expand('Skills by proficiency',pair(...[2,4].map(i=>block(a[i],list(lines(a[i+1]))))))
}
function activitiesPage(a){
 const cards=[
 [1,'Community','Mentoring & outreach','Career conversations in Korea and at Berkeley with students from elementary school through university.',5],
 [6,'Studio practice','Ceramics','A personal collection of ceramic work.',0]]
 const works=[
 ['cocktail-piano','Cocktail Piano','2019','POSTECH, Pohang','An upright piano with a row of illuminated bottles and automated dispensers above the keys',506],
 ['dynamic-consensus','Dynamic Consensus','2022','Asia Culture Center, Gwangju','A circular table of multicolored lights in front of a projection of glowing forms',676],
 ['geomungo','ㄱㅓㅁㅜㄴㄱㅗ','2022','Sejong Center, Seoul','A spotlit geomungo between two transparent panels marked with colorful lines',675]]
 const art='<div class="artworks">'+works.map(([id,title,year,place,alt,width])=>'<figure><img width="'+width+'" height="675" src="/images/arsio/'+id+'.webp" alt="'+alt+'"><figcaption>'+title+'<span>'+year+' · '+place+'</span></figcaption></figure>').join('')+'</div>'
 const concerts=[
 [2,'right','11th Annual Concert','Sep 7, 2018'],
 [3,'left','University of Stuttgart & POSTECH','Sep 20, 2018'],
 [3,'right','12th Annual Concert','Feb 22, 2019']]
 const poster='<div class="concerts">'+concerts.map(([n,side,title,date])=>'<figure><span class="poster-frame poster-'+side+'"><img loading="lazy" src="/images/orchestra/poster'+n+'.jpg" alt="'+esc(title)+' poster"></span><figcaption>'+esc(title)+'<span>'+date+'</span></figcaption></figure>').join('')+'</div>'
 const panel=(label,title,description,gallery,details)=>'<section class="activity-panel"><small>'+label+'</small><h2>'+title+'</h2><p>'+description+'</p>'+gallery+details+'</section>'
 return panel('Engineering &amp; art','ARSIO','Chief Engineer for installations and performances that combine art and technology.',art,expand('View projects and exhibitions',link('https://www.youtube.com/watch?v=v7P4J5dMQQM','Watch Cocktail Piano ↗')+list(lines(a[3]))))+
 '<div class="tiles activity-grid">'+cards.map(([i,label,title,desc,j])=>'<div class="tile">'+symbolFor(i)+'<div><small>'+label+'</small><h3>'+title+'</h3>'+(j===5?'<img class="activity-photo" loading="lazy" width="1536" height="1536" src="/images/outreach/mentoring-talk.webp" alt="Jaeheon Lee giving a mentoring talk in a lecture hall">':'<img class="activity-photo" loading="lazy" width="1904" height="989" src="/images/ceramics/collection.webp" alt="Ceramic bowls, flower vases, cups and a white teapot with a curved handle">')+'<p>'+desc+'</p>'+(j?expand('View details',list(lines(a[j].replace('Outreach03','Outreach\n03')))):link('https://ceramics.jaeheon-lee.com',a[8]+' · Portfolio ↗'))+'</div></div>').join('')+'</div>'+
 '<section class="activity-panel service"><div><small>Republic of Korea Army · Apr 2019 – May 2022</small><h2>Military Service</h2><strong>First Lieutenant</strong><p>'+link('https://www.rond.or.kr/','Research Officers for National Defense (ROND)')+'</p>'+expand('Cohort details','<p>'+esc(lines(a[1])[3])+'</p>')+'</div><dl>'+
 '<dt>Jun 2019</dt><dd>Commissioned as Second Lieutenant</dd>'+
 '<dt>Jun 2019 – May 2022</dt><dd>Researcher, Chem-Bio Technology Center<br>Agency for Defense Development</dd>'+
 '<dt>Jun 2021 – May 2022</dt><dd>ROND representative</dd>'+
 '<dt>May 2022</dt><dd>Discharged as First Lieutenant</dd></dl></section>'+
 panel('Music · Violin','POSTECH Orchestra','Concertmaster for all three performances. Also served as president of the POSTECH Orchestra.',poster,expand('View orchestra activities',list(lines(a[7]))))
}
const pageURL=id=>({home:'/',accomplishment:'/publications/',otheractivities:'/beyond-research/','other-activities':'/beyond-research/'})[id]||'/'+id+'/'
function legacyLink(){
 const id=location.hash.slice(1)
 if(id==='home'||Object.hasOwn(pages,id)||id==='publications'||id==='other-activities'||id==='beyond-research'){
  location.replace(pageURL(id)+location.search)
  return true
 }
 return false
}
function render(){
const k=document.body.dataset.page||'home'
setMenu(false)
nav.innerHTML=Object.entries(pages).map(([id,label])=>'<a href="'+pageURL(id)+'" class="'+(id===k?'active':'')+'">'+label+'</a>').join('')

nav.querySelector('a.active')?.setAttribute('aria-current','page')
main.innerHTML=pages[k]?'<div class="page"><h1>'+pages[k]+'</h1></div>':home()
if(pages[k]){
 main.dataset.view=k
 const action={career:link(siteSettings.cv,'View CV ↗'),research:'<a href="/publications/">View publications →</a>',otheractivities:link('https://ceramics.jaeheon-lee.com','Ceramics portfolio ↗')}
 main.querySelector('.page').insertAdjacentHTML('beforeend',action[k]||'')
}else delete main.dataset.view
let a=data[k]
if(k==='accomplishment')publications()
if(k==='career')main.innerHTML+=careerPage(a)
if(k==='research')main.innerHTML+=researchPage(a)
if(k==='teaching')main.innerHTML+=teachingPage(a)
if(k==='skills')main.innerHTML+=skillCards(a)
if(k==='otheractivities')main.innerHTML+=activitiesPage(a)
if(k==='research')organizeResearch()
if(k==='career')main.querySelectorAll('.jump button').forEach((b,i)=>b.onclick=()=>{
 main.querySelectorAll('.folio')[i].scrollIntoView()
 main.querySelectorAll('.jump button').forEach(x=>x.classList.toggle('chosen',x===b))
})
if(!location.hash)window.scrollTo(0,0)
}
const journalStyle=document.createElement('style')
journalStyle.textContent=`
#list button.jcr-info{padding:0;background:transparent;border:0;border-radius:0;color:var(--accent);font:inherit;font-weight:550;font-size:.9em;white-space:nowrap;cursor:pointer}
#list button.jcr-info:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:3px}
#list .jcr-detail{margin:auto;box-sizing:border-box;width:min(420px,90vw);padding:24px;background:white;color:var(--body);border:1px solid var(--border);border-radius:14px;font-size:15px;line-height:1.7;box-shadow:0 12px 48px #12364520}
#list .jcr-detail::backdrop{background:#12364533}
#list .jcr-detail button{float:right;margin:-6px -6px 4px 8px;background:var(--mist);color:var(--accent);font-size:22px;padding:2px 10px;cursor:pointer;border:0}
#list .jcr-detail p{font-size:13px;margin:14px 0 0}

main article a.cite-pill{display:inline-block;white-space:nowrap;font:600 12px/1.65 Inter,sans-serif;color:#11616a;background:#e5f5f4;border-radius:20px;padding:2px 10px;margin:4px 0 0 10px;text-decoration:none;vertical-align:baseline}
main article a.cite-pill:hover,main article a.cite-pill:focus-visible{background:#146a73;color:white}
.pub-controls{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px 20px;border-bottom:var(--line);margin-bottom:4px}
.activity-grid{align-items:stretch}
.activity-panel.service{display:grid;grid-template-columns:4fr 5fr;gap:30px;align-items:center}
.service strong{font-size:20px;color:var(--accent)}
.service p{margin:6px 0 14px}
.service dl{display:grid;grid-template-columns:max-content 1fr;gap:15px 22px;margin:0;border-left:2px solid #98c6c7;padding-left:26px;font-size:15px;line-height:1.45}
.service dt{font-weight:600;color:var(--accent);font-size:14px}
.service dd{margin:0}
@media(max-width:960px){.activity-panel.service{grid-template-columns:1fr;gap:20px}}
@media(max-width:600px){.service dl{grid-template-columns:1fr;gap:3px;padding-left:16px}.service dd:not(:last-child){margin-bottom:10px}}
.activity-grid .tile>div{min-width:0}
main .activity-panel{background:#f1f7f8;border:1px solid #dce9eb;border-radius:16px;padding:clamp(18px,3vw,34px);margin:0 0 24px}
main .activity-panel h2{margin:5px 0 8px}
.activity-panel figure{margin:0;min-width:0}
.activity-panel figcaption{font-size:clamp(16px,1.5vw,20px);font-weight:600;line-height:1.35;color:var(--ink);margin-top:12px}
.activity-panel figcaption span{display:block;font-size:14px;color:var(--body);font-weight:400;margin-top:5px}
.activity-panel details{border-top:1px solid #d3e3e6;padding-top:14px;margin:0}
.artworks,.concerts{display:grid;gap:clamp(14px,2vw,26px);margin:22px 0}
.artworks{grid-template-columns:506fr 676fr 675fr}
.concerts{grid-template-columns:repeat(3,minmax(0,1fr))}
.activity-panel img{display:block;width:100%;height:auto;border-radius:10px}
.concerts .poster-frame{display:block;aspect-ratio:640/903;overflow:hidden;border-radius:10px;background:white}
.concerts .poster-frame img{display:block;width:200%;max-width:none;height:100%;object-fit:contain;border-radius:0}
.concerts .poster-right img{transform:translateX(-50%)}
.activity-photo{display:block;margin:14px 0 16px;width:100%;height:auto;aspect-ratio:1904/989;object-fit:cover;object-position:50% 44%;border-radius:10px}
@media(max-width:700px){.concerts,.artworks{grid-template-columns:1fr;gap:24px}.activity-panel figure{width:100%;max-width:410px;margin:auto}}
@media(max-width:550px){main[data-view=otheractivities] .activity-grid .tile{grid-template-columns:1fr}.activity-grid .tile>svg{display:none}}
main[data-view] .pub-controls .tabs{border:0}
.sort-label{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--body);padding:6px 0}
.sort-label select{cursor:pointer;border:var(--line);color:var(--accent);font:inherit;font-weight:600;padding:7px 10px;background:white;border-radius:7px}
@media(max-width:760px){.pub-controls{gap:4px}.sort-label{width:100%;justify-content:flex-end;padding-bottom:12px}}
`
document.head.append(journalStyle)
window.addEventListener('hashchange',()=>{if(!legacyLink())anchors()})
if(!legacyLink()){
 render()
 anchors()
 if(main.dataset.view==='accomplishment')loadCitations()
}



