// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'5bdb68c1f0c8d7'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D7oy8_di.js":"c8a5519491e4aa67ccd2559abf95dfbcb089356ae25af081bfdaaec296fcccf7","assets/Catalog-6qq8Q5U0.js":"d29eff757aca745990c7a01f78963b0819e773be9ccb5d5afe3833e9151e3ec2","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Dhza7FpJ.js":"f1f3021cb88ef9c777142be1331ab933c9e16d27e9ce4e775b948ee000d2e7fa","assets/EarCards-Di5CpQ_7.css":"6673d896521e6dc4a3b959c9ddcc731f9f728ad37ebc2404f8641e81985fc794","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CDCuLTZy.js":"db301e48fbc600ba3daac811bdb461c5305456a045f78e591deef0cff4612998","assets/FindRecording-3PBdG7ca.js":"61e81b25dd600161febc1ecc4dc943b9b9422315f66fd5ecc1e0846af18a0973","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-tRpkuNcw.js":"30cc59fe605053a933b67a2103474815890bd46222924bd7febbb41f8f093054","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-gq2G3h70.js":"9f4a1ae0f53e5efdf015888033fc6cb6d741a8f2c4b4e40d767e0cd43963266f","assets/ReadChecks--acejINp.js":"e473da844d54cc7aae834676fb49f463aff1c3e638d434ed56a2496b3f5a804d","assets/ReadQueue-o3ULyul7.js":"aad65cdbc60f5bef602ad938279cfcd929beeeab09217f92afd6daeea141257b","assets/Room-BamfLyxn.js":"aef6aaec9bd9ac689bbad529365899d66e5be466774b0bf4b8d3d19e3a41b539","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/SelectRecording-CdIcmCPf.js":"a8e6daf43855ee72b673a853356c5820bd969be489ca1b2306117ab969d1b94d","assets/SheetStudy-DJqgTDFw.js":"bff425071b0900c0d42c5b1829fd1e27b19e9dd5dd52eb14f6e599ce2b5c7897","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DIR_VRlA.js":"0ee5a9203b853a098ea1a9ba87915b13fa0d8f117aadfa5d7d3402bdb8d6a70e","assets/arrow-up-BbGy_BvW.js":"2554cbd3a87c75ebafa2828a91ab9143b20d5a4762b85cae6ec7b93a6076f279","assets/audio-Bj0bjkHV.js":"590948fed83eb759baee6af1de274ce3347329f93945a796cf7ccad005199e09","assets/audition-vHTorSMi.js":"b0afc2381c069d50fe3c7b2eb1846c243e56240a31f7973446fc4718b39aaabc","assets/backup-CGoS-jP8.js":"3976b8f84377b009ab185ccb1d372bfc6788b2dffa3a27afa14dc0e0e5f1da12","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-1l5LziRO.js":"1471b674728a2b9a1f6bebfa298f233a948f43b86c8f7086721ee5ede5a73bdd","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-C2AEe6dS.js":"828cf21fa03c9e40ca2c07c2ed98b2606f054547dc02023be4f4fb2322020b41","assets/copy-CtP_LfM4.js":"a2c793ec2c50fb472459c2acab0524c48491d7c0753218c074abc214e481ac04","assets/external-link-B22MW_lY.js":"199f8bd02174d1344d54a096831adff92ea69e4843ea34dc70c7a2ef8a8c035f","assets/file-music-DxHmateS.js":"5b050b7433304e4fb60ea05e0b3bfe85032dcef74bc4806314e7a6855a09dfd7","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-ChRtL8ta.js":"79bfbf760b4a4b1cee8042e47834500db7596c6dde85e5494933ae6635876f17","assets/finder-DehUKb2o.js":"21155f482813175f13575d4a8fa62a7df0e1dd2aac754c970bd9713e2740270e","assets/index-BL4uksZj.js":"2ab83d11e4efcf6280b779524410696ee3405062fe98f759b4f7b2eb6b3752e7","assets/index-BYTftqgl.css":"c477c698f58b5f5c478d1b7454edb04da85b07bb9f58b08a2b4fcfb166f15259","assets/jsQR-CZfEFS3r.js":"1c70e289624c6baf19cd1613fb2094bee6e35bfd4d626d7055734452d0c6dcf3","assets/linkCandidates-BLS5raes.js":"08404311c371c5f881aad5b47ac61ab86caf343daa5e09e5eaf6f58dda7cf4a6","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-7-V2Rs87.js":"75013027cc02d88ba5bf7c4f2b91d3a259d6fa2ed27628dcd5c6070b1fcf1262","assets/pen-line-C2xSYf0_.js":"5b3fefc20d81e3095c3637ae2e331618461c7369a907148004587aa1ca610da5","assets/printPage-BoIgTivt.js":"96f290ca51488908c5ba965128f0bcd55cbf41c30338588a8e53440e87d9d9d7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-C8yCi1-q.js":"be9ec9c7748aebbfd697614aa7f742c4197646471f7cd0f5966f22828f2d4383","assets/repeat-2-CwDgZVGr.js":"134c88eb0d788bd5476b88cb651f1e97847a7fbfe23723e555de1c61ef61108b","assets/scan-line-B0EBTo02.js":"cfa44e8b06085faf58c4b814f15317987cff0f609d7f74bbda872c4c6c590655","assets/zoom-out-DVWWih6g.js":"1a22b645087d8a0aafd18eb32765d72483759bde0e77df8434a310d36f5f4032","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"4ccc8288d425cf6021f2cd142c3a8ed20011ae3dd72b44a47bdcf4d820d1786f","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
const paths=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,SCOPE).href,hash]))
const cap=4*1024*1024
async function verified(url,response){
  if(!response||response.redirected||response.url!==url||response.status!==200||
      Number(response.headers.get('Content-Length'))>cap||!response.body)throw Error('static response')
  const clone=response.clone()
  const reader=clone.body.getReader()
  const chunks=[]
  let length=0
  try{
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      length+=value.byteLength
      if(length>cap){void reader.cancel().catch(()=>{});throw Error('static size')}
      chunks.push(value)
    }
  }finally{reader.releaseLock()}
  const data=new Uint8Array(length)
  let pos=0
  for(const chunk of chunks){data.set(chunk,pos);pos+=chunk.length}
  const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
  if(sum!==paths.get(url))throw Error('mixed or corrupt release')
  return response
}
async function checked(url){
  const response=await fetch(new Request(url,{cache:'reload',credentials:'omit',redirect:'error',mode:'same-origin'}))
  return verified(url,response)
}
async function eachAsset(work){
  const todo=[...paths.keys()]
  let failure
  await Promise.all(Array.from({length:4},async()=>{
    try{while(!failure&&todo.length)await work(todo.pop())}catch(e){failure=e}
  }))
  if(failure)throw failure
}
async function asset(cache,url){
  const cached=await cache.match(url)
  if(cached){
    try{return await verified(url,cached)}
    catch{await cache.delete(url)}
  }
  const response=await checked(url)
  await cache.put(url,response.clone())
  return response
}

self.addEventListener('install',event=>event.waitUntil((async()=>{
  // Do not activate a shell with missing or mixed files. Let all of the
  // concurrent writes settle before dropping a failed candidate.
  const cache=await caches.open(CACHE)
  try{await eachAsset(async url=>cache.put(url,await checked(url)))}
  catch(e){await caches.delete(CACHE);throw e}
})()))
async function status(main,repair){
  const cache=await caches.open(CACHE)
  const match=typeof main==='string'&&paths.has(main)
  try{
    if(repair)await eachAsset(url=>asset(cache,url))
    const keys=new Set((await cache.keys()).map(r=>r.url))
    return {match,complete:[...paths.keys()].every(url=>keys.has(url)),version:CACHE.slice(PREFIX.length)}
  }catch{return {match,complete:false}}
}
self.addEventListener('message',e=>{
  if(!e.source?.url?.startsWith(SCOPE.href))return
  if(e.data==='APPLY_UPDATE')e.waitUntil(self.skipWaiting())
  if(e.data?.type==='SHELL_STATUS'&&e.ports[0]){
    const reply=e.ports[0]
    e.waitUntil(status(e.data.main,e.data.repair===true).then(result=>reply.postMessage(result)))
  }
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>(k.startsWith(PREFIX)||/^shengyu-shell-[a-f0-9]{14}$/.test(k))&&k!==CACHE).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==SCOPE.origin||!url.href.startsWith(SCOPE.href)||req.headers.has('authorization')||req.headers.has('X-Studio-Token'))return
  const home=url.pathname===SCOPE.pathname||url.pathname===new URL('index.html',SCOPE).pathname
  const path=home?new URL('index.html',SCOPE).href:url.origin+url.pathname
  if(!paths.has(path))return
  event.respondWith(caches.open(CACHE).then(cache=>asset(cache,path)))
})
