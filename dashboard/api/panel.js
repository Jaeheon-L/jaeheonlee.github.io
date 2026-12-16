import {randomBytes,createHash,createCipheriv,createDecipheriv} from 'node:crypto'
import {readFileSync} from 'node:fs'
const origin='https://admin.jaeheon-lee.com'
const callback=origin+'/api/panel'
const endpoint='https://analyticsdata.googleapis.com/v1beta/properties/'
const {GOOGLE_CLIENT_ID:client_id,GOOGLE_CLIENT_SECRET:client_secret,GA4_PROPERTY_ID:property='355199218'}=process.env
const isOwner=email=>typeof email==='string' && createHash('sha256').update(email.trim().toLowerCase()).digest('hex')==='970c7266cc934cbaa8061a571f9499f5bda70d2ea62e20b88e63f98b0ed3abc5'
const key=createHash('sha256').update('dashboard-v1:'+client_secret).digest()
function seal(value){
 const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv)
 return Buffer.concat([iv,c.update(JSON.stringify(value)),c.final(),c.getAuthTag()]).toString('base64url')
}
function read(value){
 try{
  const bytes=Buffer.from(value,'base64url'),c=createDecipheriv('aes-256-gcm',key,bytes.subarray(0,12))
  c.setAuthTag(bytes.subarray(-16))
  const d=JSON.parse(Buffer.concat([c.update(bytes.subarray(12,-16)),c.final()]).toString())
  if(d.until>Date.now())return d
 }catch{}
 return {}
}
const cookie=(name,data,seconds)=>'__Host-'+name+'='+(seconds?seal({...data,until:Date.now()+seconds*1000}):'')+'; HttpOnly; Secure; Path=/; SameSite=Lax; Max-Age='+seconds
async function request(url,opts){
 const r=await fetch(url,{...opts,signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('Upstream unavailable')
 return r.json()
}
async function report(token,days){
 const headers={Authorization:'Bearer '+token,'Content-Type':'application/json'}
 const query=(method,body)=>request(endpoint+property+':'+method,{method:'POST',headers,body:JSON.stringify(body)})
 const make=(dim,metrics,range=days,limit=20)=>({
  dateRanges:[{startDate:range===1?'today':(range-1)+'daysAgo',endDate:'today'}],
  dimensions:dim?[{name:dim}]:[],metrics:metrics.map(name=>({name})),limit:String(limit),
  ...(dim?{orderBys:[{metric:{metricName:metrics[0]},desc:true}]}:{})
 })
 const specs=[make('', ['totalUsers','sessions','screenPageViews']),make('',['totalUsers'],1),
 make('date',['totalUsers'],days,90),make('pagePath',['screenPageViews']),make('sessionSource',['sessions']),
 make('country',['totalUsers']),make('city',['totalUsers']),make('deviceCategory',['totalUsers']),
 make('eventName',['eventCount'],days,200),make('newVsReturning',['totalUsers'])]
 const batch=async requests=>(await query('batchRunReports',{requests})).reports
 const [a,b,live]=await Promise.all([batch(specs.slice(0,5)),batch(specs.slice(5)),query('runRealtimeReport',{metrics:[{name:'activeUsers'}]}).catch(()=>null)])
 return {days,live:live?Number(live.rows?.[0]?.metricValues[0].value||0):null,
 rows:[...a,...b].map(r=>(r.rows||[]).map(row=>[row.dimensionValues?.[0]?.value||'',...row.metricValues.map(v=>Number(v.value))]))}
}
export default async function panel(req,res){
 const nonce=randomBytes(18).toString('base64')
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Robots-Tag','noindex, nofollow')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'none'; frame-ancestors 'none'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; form-action 'self'")
 const stop=(status,msg)=>{res.statusCode=status;res.end(msg)}
 const go=url=>{res.statusCode=303;res.setHeader('Location',url);res.end()}
 if(!client_id||!client_secret||!/^\d+$/.test(property||'')||req.headers.host!==new URL(origin).host)return stop(403,'Private dashboard unavailable')
 const q=new URL(req.url,origin).searchParams
 const cookies=Object.fromEntries((req.headers.cookie||'').split(/; */).map(v=>v.split('=')))
 const user=read(cookies['__Host-session'])
 if(req.method==='POST'&&q.has('logout')&&req.headers.origin===origin){
  res.setHeader('Set-Cookie',cookie('session',{},0));return go('/?signedout')
 }
 if(req.method!=='GET')return stop(405,'Method not allowed')
 if(q.has('error'))return stop(403,'Google authorization declined.')
 try{
  if(q.has('code')){
   const flow=read(cookies['__Host-login'])
   if(!flow.state||flow.state!==q.get('state'))return stop(403,'Invalid login. Open the dashboard again.')
   const tokens=await request('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({code:q.get('code'),client_id,client_secret,redirect_uri:callback,grant_type:'authorization_code',code_verifier:flow.verifier})})
   const info=await request('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+tokens.access_token}})
   if(info.email_verified!==true||!isOwner(info.email))return stop(403,'Private dashboard')
   res.setHeader('Set-Cookie',[cookie('login',{},0),cookie('session',{email:info.email.toLowerCase(),token:tokens.access_token},Math.min(3300,tokens.expires_in-60))])
   return go('/')
  }
  if(q.has('signedout')){
   res.setHeader('Content-Type','text/html; charset=utf-8')
   return stop(200,'Signed out. <a href="/">Sign in with Google</a>')
  }
  if(!user.token||!isOwner(user.email)){
   if(q.has('days'))return stop(401,'Sign in again')
   const state=randomBytes(32).toString('base64url'),verifier=randomBytes(48).toString('base64url')
   res.setHeader('Set-Cookie',cookie('login',{state,verifier},600))
   return go('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id,redirect_uri:callback,response_type:'code',scope:'openid email https://www.googleapis.com/auth/analytics.readonly',state,prompt:'select_account',code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'}))
  }
  if(q.has('days')){
   const d=Number(q.get('days'))
   if(![1,7,30,90].includes(d))return stop(400,'Invalid range')
   const data=await report(user.token,d)
   res.setHeader('Content-Type','application/json')
   return stop(200,JSON.stringify(data))
  }
  res.setHeader('Content-Type','text/html; charset=utf-8')
  return stop(200,readFileSync(new URL('../lib/panel.html',import.meta.url),'utf8').replace('NONCE_HERE',nonce))
 }catch{return stop(502,'Google authorization or report request failed. Check access and try again.')}
}
