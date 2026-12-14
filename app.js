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
 return '<article>'+(parts?'<strong>'+parts[2]+'</strong>'+parts[1].replace(/\bJ\. Lee\b/g,'<b>J. Lee</b>')+'<br><i>'+parts[3]+'</i>':esc(text))+(url?' &nbsp; '+link(url,'View record'):'')+'</article>'
}
function home(){
let [scholar,linkedin]=data.links
const cv=siteSettings.cv
return '<div class="hero"><div><small>Chemical Engineering</small><h1>Jaeheon Lee</h1><div class="role">Ph.D. Candidate at UC Berkeley<br>Graduate Student Researcher at Berkeley Lab</div><p>I study how oxygen, water and ions interact in solid-state batteries. I build instruments that track gases during cycling to understand which reactions store energy and which degrade the cell.</p><div class="links"><a class="primary" target="_blank" rel="noopener" href="'+cv+'">View CV</a>'+link(scholar,'Google Scholar')+link(linkedin,'LinkedIn')+'</div></div><div class="photo"><img src="portrait.jpg" alt="Jaeheon Lee"></div></div><section><div class="row"><h2>Research interests</h2><a href="#research">Explore research</a></div>'+cards()+'</section><section><div class="row"><h2>Selected publications</h2><a href="#accomplishment">All publications</a></div>'+data.publications.Journals.filter(x=>/202504050|5c12089|145301/.test(x.url)).map(paper).join('')+'</section>'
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
function render(){
let k=location.hash.slice(1)||document.body.dataset.page||'home'
nav.className='';menu.setAttribute('aria-expanded','false')
nav.innerHTML=Object.entries(pages).map(([id,label])=>'<a href="#'+id+'" class="'+(id===k?'active':'')+'">'+label+'</a>').join('')
document.title=(pages[k]?pages[k]+' | ':'')+'Jaeheon Lee'
main.innerHTML=pages[k]?'<div class="page"><small>Jaeheon Lee</small><h1>'+pages[k]+'</h1></div>':home()
let a=data[k]
if(k==='accomplishment')publications()
if(k==='career')main.innerHTML+=section('Experience',a.slice(1,3).map(entry).join(''))+section('Education',[4,8,12].map(i=>entry(a[i+1]+'\n'+(i===4?'Expected ':'')+a[i]+'\n'+a[i+2])).join(''))+section('Honors & awards',[7,11].map(i=>entry(a[i].replace('Scholarship & Award',i===7?'UC Berkeley':'POSTECH'))).join(''))
if(k==='research')main.innerHTML+=section(a[1],entry('Humidity and lithium–oxygen cathodes\nI monitor gas evolution and consumption under controlled humidity to study lithium hydroxide formation and oxidation on carbon and manganese dioxide cathodes.')+entry('Ion transport under nanoconfinement\nI study how metal–organic frameworks change the local environment of ions in confined electrolytes.')+fig('battery','Overview of battery electrochemistry research'))+section('Agency for Defense Development',[5,7,8].map(i=>entry(i===8?a[i]:a[i].replaceAll('\n',' '))).join('')+fig('adsorption','Adsorption materials and gas transport research'))+section('POSTECH',a.slice(10).map(entry).join(''))
if(k==='teaching')main.innerHTML+=section('UC Berkeley',a.slice(0,3).map(entry).join(''))+section('Earlier teaching',a.slice(3).map(entry).join(''))
if(k==='skills'||k==='otheractivities')for(let i=0;i<a.length-1;i+=2)main.innerHTML+=section(a[i],entry(a[i+1])+(i===6?link('https://ceramics.jaeheon-lee.com','Ceramics portfolio'):''))
window.scrollTo(0,0)
}
window.onhashchange=render;render()
