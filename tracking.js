/* Public GA4 measurement ID inserted by the Pages workflow. */
(()=>{
 const id='GA4_MEASUREMENT_ID'
 if(!/^G-[A-Z0-9]{6,20}$/.test(id)||location.hostname!=='jaeheon-lee.com'||navigator.globalPrivacyControl)return
 const storage='jl.analytics.v1'
 let active=false
 function choose(value){
  try{localStorage.setItem(storage,value)}catch{}
  notice.close()
  if(value==='yes') start()
  else if(active){
   window['ga-disable-'+id]=true
   for(const item of document.cookie.split(';')){
    const key=item.split('=')[0].trim()
    if(/^_ga($|_)/.test(key)) document.cookie=key+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'
   }
   location.reload()
  }
 }
 function start(){
  if(active)return
  active=true
  window.dataLayer=window.dataLayer||[]
  function tag(){window.dataLayer.push(arguments)}
  tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
  tag('js',new Date())
  let ref=''
  try{ref=new URL(document.referrer).origin}catch{}
  tag('config',id,{cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:ref})
  const script=document.createElement('script')
  script.async=true
  script.src='https://www.googletagmanager.com/gtag/js?id='+id
  document.head.append(script)
  document.addEventListener('click',e=>{
   const el=e.target.closest('a, .copy-ref')
   if(!el||!active)return
   const href=el.getAttribute('href')||''
   let event
   if(href==='/CV.pdf') event='cv_click'
   else if(el.matches('.topic')) event='research_'+el.hash.slice(1).replaceAll('-','_')
   else if(el.matches('.export')) event=href.endsWith('.bib')?'citation_bibtex':'citation_ris'
   else if(el.matches('.copy-ref')) event='citation_copy_click'
   else if(el.matches('.cite-pill'))event='citation_list'
   else if(href.includes('scholar.google.com'))event='scholar_click'
   else if(el.closest('.paper-actions')||href.includes('doi.org/')){
    const doi=href.toLowerCase().split('10.').slice(1).join('10.')
    if(doi)event='paper_'+doi.replace(/[^a-z0-9]+/g,'_').slice(0,34)
   }
   if(event)tag('event',event)
  },true)
 }
 const notice=document.createElement('dialog')
 notice.setAttribute('aria-labelledby','privacy-heading')
 notice.className='analytics-choice'
 notice.innerHTML='<strong id="privacy-heading">Optional analytics</strong><p>With your permission, Google Analytics uses cookies to measure visits, approximate location, device type and clicks on CV, research and publication links. You can change your choice in the footer. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data ↗</a></p><button type="button">Decline</button> <button type="button">Allow analytics</button>'
 document.body.append(notice)
 const [decline,allow]=notice.querySelectorAll('button')
 decline.onclick=()=>choose('no')
 allow.onclick=()=>choose('yes')
 const settings=document.createElement('button')
 settings.textContent='Analytics preferences'
 settings.className='analytics-settings'
 settings.onclick=()=>{if(!notice.open)notice.showModal()}
 document.querySelector('body>footer .wrap').append(settings)
 let pref
 try{pref=localStorage.getItem(storage)}catch{}
 if(pref==='yes')start()
 else if(pref!=='no')notice.setAttribute('open','')
})()
