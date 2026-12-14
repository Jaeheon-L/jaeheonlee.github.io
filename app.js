// Shared settings for every page. To update the CV, replace CV.pdf in the repository root.
const siteSettings = {
  cv: 'CV.pdf',
  footer: 'Jaeheon Lee | University of California, Berkeley & Berkeley Lab',
  copyright: 'Copyright © ' + new Date().getFullYear() + ' All rights reserved'
}

function renderFooter() {
  const footer = document.querySelector('footer')
  const block = document.createElement('div')
  block.className = 'wrap'
  block.style.cssText = 'padding:24px 0;text-align:center;line-height:1.7;overflow-wrap:anywhere'
  const copyright = document.createElement('div')
  copyright.style.cssText = 'font-weight:400;color:#435565;font-size:13px'
  copyright.textContent = siteSettings.copyright
  block.append(siteSettings.footer, copyright)
  footer.replaceChildren(block)
}
renderFooter()

const pages={career:'Career & Education',research:'Research',teaching:'Teaching',accomplishment:'Publications',skills:'Skills',otheractivities:'Other Activities'}
const main=document.querySelector('main'),nav=document.querySelector('nav'),menu=document.querySelector('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link=(url,label)=>'<a class="external" href="'+url+'">'+label+'</a>'
const topics=[
['Metal–oxygen batteries','How does humidity change the reactions at a solid-state lithium–oxygen cathode?','<rect x="7" y="14" width="64" height="34" rx="4"/><path d="M71 25h5v12h-5M18 31h10m-5-5v10m25-5h10M37 15v32"/>'],
['Confined electrolytes','How do nanoscale pores influence ion transport in solid electrolytes?','<path d="M5 28 18 6h25l13 22-13 22H18ZM43 6h25l13 22-13 22H43"/><circle cx="30" cy="28" r="6"/><circle cx="67" cy="28" r="4"/>'],
['Operando diagnostics','What can gases released during cycling tell us about competing battery reactions?','<path d="M2 44h15l6-16 6 16h9L47 6l7 38h8l6-22 5 22h10"/>']]
function cards(){return '<div class="grid">'+topics.map(([title,desc,icon])=>'<a class="topic" href="#research"><svg aria-hidden="true" viewBox="0 0 85 56" fill="none" stroke="#126580" stroke-width="2.2">'+icon+'</svg><h3>'+title+'</h3><p>'+desc+'</p></a>').join('')+'</div>'}
const section=(title,body)=>'<section class="detail"><h2>'+title+'</h2><div>'+body+'</div></section>'
function entry(s){let [t,...r]=esc(s).split('\n');return '<article><strong>'+t+'</strong>'+r.join('\n')+'</article>'}
function paper({text,url}){
 let parts=esc(text).match(/^(.+?\(\d{4}\)\.)\s*(.+?)\. (.+)$/s)
 return '<article>'+(parts?'<strong>'+parts[2]+'</strong>'+parts[1].replace(/\bJ\. Lee\b/g,'<b>J. Lee</b>')+'<br><i>'+parts[3]+'</i>':esc(text))+(url?' &nbsp; '+link(url,data.publications.Patents.some(p=>p.url===url)?'View patent':'View publication'):'')+'</article>'
}
function home(){
let [scholar,linkedin]=data.links
const cv=siteSettings.cv
return '<div class="hero" style="padding-block:44px 24px"><div><h1>Jaeheon Lee</h1><div class="role">Ph.D. Candidate in Chemical Engineering at UC Berkeley</div><p style="font-size:16px">Jaeheon is a Ph.D. Candidate in Chemical Engineering at <a class="external" href="https://www.berkeley.edu/">UC Berkeley</a>, and a Graduate Student Research Assistant at <a class="external" href="https://www.lbl.gov/">Lawrence Berkeley National Laboratory</a>. His research interests span sustainable energy and environmental solutions, bridging fundamental science with practical applications. He is currently focusing on the Fundamental Electrochemistry of Metal-Oxygen Cathodes and Nano-confined Electrolytes in Solid-State Batteries, with specific interests in:</p><ol style="padding-left:1.4em;color:#40546a"><li>Electrochemistry of Solid-state Metal-oxygen Batteries.</li><li>Solid-state Battery Electrochemistry &amp; Nano-confined Ion Transport.</li><li>Operando Battery Diagnostic System Development.</li></ol><div class="links"><a class="primary" target="_blank" rel="noopener" href="'+cv+'">View CV</a>'+link(scholar,'Google Scholar')+link(linkedin,'LinkedIn')+'</div></div><div class="photo"><img src="portrait.jpg" alt="Jaeheon Lee"></div></div><p style="margin:10px 0 38px">Jaeheon received his B.S. in Mechanical Engineering and B.S. in Chemical Engineering (Double Major) at <a class="external" href="https://postech.ac.kr/eng/index.do">POSTECH</a> in 2019. Following graduation, he served as a Research Officers for National Defense (<a class="external" href="http://new.rond.or.kr/">ROND</a>, Army First Lieutenant) and a researcher in the Chem-Bio technology center at the <a class="external" href="https://add.re.kr/eps">Agency for Defense Development</a> (ADD) for 3 years. His work at ADD focused on developing porous materials and membranes for the adsorption and decomposition of hazardous substances, and optimizing gas flow structures through numerical modeling &amp; computational analysis.</p><section><div class="row"><h2>Research interests</h2><a href="#research">Explore research</a></div>'+cards()+'</section><section><div class="row"><h2>Selected publications</h2><a href="#accomplishment">All publications</a></div>'+data.publications.Journals.filter(x=>/202504050|5c12089|145301/.test(x.url)).map(paper).join('')+'</section>'
}
function publications(){
 let group='Journals',pub=data.publications
 main.insertAdjacentHTML('beforeend','<input type="search" placeholder="Search by title, author or year" aria-label="Search current category"><div class="tabs"></div><div id="list" aria-live="polite"></div>')
 let input=main.querySelector('input'),tabs=main.querySelector('.tabs')
 function show(){
 for(let b of tabs.children){b.classList.toggle('active',b.value===group);b.setAttribute('aria-pressed',b.value===group)}
 let norm=s=>s.toLowerCase().replace(/[‑–−]/g,'-')
 document.querySelector('#list').innerHTML=pub[group].filter(x=>norm(x.text+' '+x.url).includes(norm(input.value.trim()))).map(paper).join('')||'<p>No matches in this category.</p>'
 }
 for(let k in pub){let b=document.createElement('button');b.value=k;b.textContent=k+' · '+pub[k].length;b.onclick=()=>{group=k;show()};tabs.append(b)}
 input.oninput=show;show()
}
const fig=(src,alt)=>'<img class="figure" src="'+src+'.webp" alt="'+alt+'">'
// Shared layouts for the four portfolio pages
const lines = s => s.split('\n').filter(Boolean)
const list = (items, cls='') => '<ul class="'+cls+'">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'
const group = (title,body) => '<section class="folio">'+(title?'<h2>'+title+'</h2>':'')+body+'</section>'
const pair = (...items) => '<div class="pair">'+items.join('')+'</div>'
const block = (title,body,tag='') => '<article class="stack">'+(tag?'<p class="tag">'+esc(tag)+'</p>':'')+'<h3>'+esc(title)+'</h3>'+body+'</article>'
function visual(name,alt){
 const path='media/'+name+'.webp'
 return '<a class="visual" href="'+path+'" target="_blank" rel="noopener" title="Open full image"><img src="'+path+'" alt="'+esc(alt)+'"></a>'
}
function careerPage(a){
 const [awards,certificates,activities]=a[7].split(/\n(?:Certificate|Activities)\n/)
 const [undergrad,clubs]=a[11].split('\nActivities\n')
 const lab=link('https://www.mccloskeylab.com/','The McCloskey Lab')
 const roles=lines(a[1]), add=lines(a[2])
 const links=['https://kgsa.net/','https://electrochemistry.berkeley.edu/ecs-student-chapter','https://www.cbe-gsac.com/home']
 const service=list(lines(activities)).replace(/Korean Graduate Students Association|University of California-Berkeley ECS Student Chapter|CBE Graduate Student Advisory Committee/g,t=>link(links.shift(),t))
 return group('','<div class="split"><div>'+block('Chemical engineering at UC Berkeley','<p>My work combines electrochemistry, transport and instrument design. Before Berkeley, I studied mechanical and chemical engineering at POSTECH and spent three years at the Agency for Defense Development.</p>'+link(siteSettings.cv,'View CV'),'Ph.D. candidate')+'</div>'+visual('career','Education and appointments at POSTECH, ADD, UC Berkeley and Berkeley Lab')+'</div>')+
 group('Experience',pair(block('UC Berkeley & Berkeley Lab','<h4>'+esc(roles[2])+' · '+lab+'</h4>'+list(roles.slice(4,6))+'<h4>'+esc(roles[6])+'</h4>'+list(roles.slice(7))),block(add[0],list(add.slice(1)))))+
 group('Education',[4,8,12].map(i=>block(a[i+1].replace('\n',' · '),list(lines(a[i+2])).replace('The McCloskey Lab',lab),(i===4?'Expected ':'')+a[i])).join(''))+
 group('Scholarships & awards',pair(block('UC Berkeley',list(lines(awards).slice(1))),block('POSTECH',list(lines(undergrad).slice(1)))))+
 group('Certificates',list(lines(certificates)))+
 group('Leadership & activities',pair(block('UC Berkeley',service),block('POSTECH',list(lines(clubs).filter(x=>!x.includes('| Summer'))))))+
 group('Summer study',list(lines(clubs).filter(x=>x.includes('| Summer'))))
}
function researchPage(a){
 function row(img,title,body){
  return '<article class="research-row">'+visual(img,title)+'<div><h3>'+esc(title)+'</h3>'+body+'</div></article>'
 }
 function project(i,img,url){
  const parts=lines(a[i]),title=i===8?parts.splice(0,2).join(' '):i<8?parts.splice(0).join(' '):parts.shift()
  const info={5:'I studied porous adsorbents and membranes for removing hazardous gases from air.',7:'I used computational fluid dynamics to study how the internal geometry of a purifier affects airflow and breathing resistance.'}
  if(info[i])parts.push(info[i])
  return row(img,title,parts.map(t=>'<p>'+esc(t)+'</p>').join('')+(url?link(url,'Watch project video'):''))
 }
 return group(a[0],row('overview','Sustainable energy and environmental solutions','<p>I combine electrochemical measurements, materials characterization and numerical modeling to study how gases and ions move and react in batteries and porous materials.</p>'))+
 group(a[1],row('battery',lines(a[3]).join(' '),'<p>I track gas consumption and evolution under controlled humidity to study lithium hydroxide formation and oxidation on carbon and manganese dioxide cathodes.</p><h3>'+esc(a[2])+'</h3><p>I study how confinement in metal–organic frameworks affects the local environment and transport of ions.</p>'))+
 group('Agency for Defense Development',project(5,'materials')+project(7,'flow')+project(8,'ar'))+
 group(a[9],project(10,'janggi','https://youtu.be/u_xDlR5_NGM')+project(11,'piano','https://www.youtube.com/watch?v=v7P4J5dMQQM')+project(12,'seebeck'))
}
function teachingPage(a){
 const [,battery,transport]=lines(a[0]),[school,role,...courses]=lines(a[3])
 return group('UC Berkeley','<p class="tag">Graduate Student Instructor</p>'+pair(block(battery.split(' (')[0],'<p>Summer 2026</p>','CHMENG 189/289'),block(transport.split(' (')[0],list(transport.split('150A, ')[1].slice(0,-1).split(', ')),'CHMENG 150A')))+group('Student feedback','<div class="feedback">'+visual('teaching','Eight student comments about teaching at UC Berkeley. Open the image to enlarge.')+'</div>')+
 group('Recognition & training',pair(...a.slice(1,3).map(s=>block(lines(s)[0],list(lines(s).slice(1))))))+
 group('Earlier teaching',pair(block(school,list(courses),role),block('Hansung Science High School',list(lines(a[4]).slice(1)),lines(a[4])[0])))
}

function render(){
let k=location.hash.slice(1)||document.body.dataset.page||'home'
nav.className='';menu.setAttribute('aria-expanded','false')
nav.innerHTML=Object.entries(pages).map(([id,label])=>'<a href="#'+id+'" class="'+(id===k?'active':'')+'">'+label+'</a>').join('')
document.title=(pages[k]?pages[k]+' | ':'')+'Jaeheon Lee'
main.innerHTML=pages[k]?'<div class="page"><h1>'+pages[k]+'</h1></div>':home()
let a=data[k]
if(k==='accomplishment')publications()
if(k==='career')main.innerHTML+=careerPage(a)
if(k==='research')main.innerHTML+=researchPage(a)
if(k==='teaching')main.innerHTML+=teachingPage(a)
if(k==='skills')for(let i=0;i<a.length;i+=2)main.innerHTML+=section(a[i],list(lines(a[i+1]),'skillset'))
if(k==='otheractivities')for(let i=0;i<a.length-1;i+=2)main.innerHTML+=section(a[i],entry(a[i+1])+(i===6?link('https://ceramics.jaeheon-lee.com','Ceramics portfolio'):''))
window.scrollTo(0,0)
}
window.onhashchange=render;render()
