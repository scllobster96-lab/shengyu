// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b64867edc043ba'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cv7sqhNe.js":"daf18d867bee42e1711cca0b033cbebfdb281ffaa34ac0d1489750e5ac890abf","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CX1aYEj1.js":"55ee72d94b2b1c9b3fce80bdfe1804f6d88683408535ff26213481af46eaacfd","assets/EarCards-CaYT2qfj.js":"c36fe28b6ac24a4e25389fe3b4fd919d59ae1a5c0571d62ab291f6c5828913ae","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-BbnnpAld.js":"5fbc465ead9dc487b6d3f774655292e6122f1075b8dfb89f084845963c1dccc8","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-BDvTjh4D.js":"44409b12d5e2e98d7c13261868f3cbc48eee3fde1c918890c2c799027129f9e4","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-StQbRYsk.js":"1cc41707fad035e7ad44e3ec091336e269f516221b7dac6d6a64ad2d8946eb6e","assets/Manager-BOTpissd.js":"0318ae70eda96a07d52da4f1624c726293caebc1242172b273208f61ba16f9c2","assets/Manager-C9eTDhqe.css":"f1b6dba7d818fe35767cfb157e8f5df53b7a6ff4b20f23b324910c37c339d243","assets/ReadChecks-G9PevvFz.js":"9f3880c09c561382f57976ec28201c36362040aa292242c2b257f36f2f4b1423","assets/ReadQueue-DMKT4Gdm.js":"91bf798a4f40a94046eb13937a52a2ce0625c925d5e0652e052ed0036a891675","assets/Room-Be-O0_zf.css":"477a519607deb1ad295dc600ecebc60dc192d5f3781532833d3950f976847734","assets/Room-BuYMQum1.js":"6cacc639345f891fc9d5b083d85f1871fff7378795924c236890a4db6149a182","assets/SelectRecording-BGI-Vdfy.js":"503971e43422d1602a7a36668b9ef2f00ce10e0720b5a883b5d71364210949da","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-JS0I0jSD.js":"f7642684448c8cf285070bc67b64b2e4c1f840e55e746d76cbb8b75b22ef36d9","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DMZMgKeM.js":"db2389a03dd088b724bbe612944f84a5267c66b7d135e93d41c48f9fe0da2050","assets/arrow-up-BXXPfkuh.js":"00b72dffb715b0af0ebde27e75d3d4c8302a6e2c7d4a069e321a38d6858ef4d0","assets/audio-Difvd6wc.js":"719a78889753e1e4d1c5762cac7a8eded1ece9d0de964040af1293379f647045","assets/audition-BfQYVn3x.js":"a6ae5eb002f7096356916fcfdb430ee6329d9e98c524cf34c82832bf373ad119","assets/backup-CMXfeY4O.js":"2de5ccc8c8bb6a26656d3fdf4248568c6837d3e8b66e3d4a179a855c8a164d53","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-WOUSbtOA.js":"1afc397af8c828511d902ce6821dd7705bbeac645b1a2eacca569374d11638ba","assets/circle-check-DD4FrIIv.js":"23b39053b052e5ca17529678f5098afa5fd6e1bd3df7e073ca59ca99648826fe","assets/copy-CoRuzTUW.js":"dfc0e2d3ce17eabc54147fd4c9b3b9d5cf6b2e4420c34e8c3c0f8a70b8fd46be","assets/external-link-x2VZJ_wx.js":"c857d4e036c3a5d0790cee7b0ac486ea6dd76cd5bd4d7e22e1481014be18ca05","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-Bcm0sXry.js":"47e9b5502c8133091f27a24d74c215156146fca7f42d526a26c4cd8e39ff41df","assets/finder-ClM-aNWc.js":"02f5616c4077e4d9b1edf14209c2ef47b7a43b9d9ea22ec7530aea55afc74c91","assets/index-D_bePjtF.js":"48fa032e9137c510d8e5eedbc5d80b4f7d0fbb61699d92d9871799e92503fe74","assets/index-h0jVsMtZ.css":"4a20407302b6f5ae44d7cd741a5395366b366ac08c94bf210374ff59948fcdd5","assets/jsQR-Cvx877eT.js":"3e4bbb53f436ea19bdd59507f6e104850b176935d5e46b9bb817aee6148732a7","assets/linkCandidates-Db8uyWxa.js":"0c15f368696038f0a601c66e6d2634d1ea8a0ea851df05087fbd8722596277de","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CzdPCBmP.js":"e161135fb51796c91b39b18d07246a69276634dbe70c9796c9cc878716a7dd68","assets/pen-line-CFONj-cn.js":"82bdf19bc6efe632aea537b0d9b69283caf55b279b4aa5b28f89697342b40b85","assets/printPage-B6pAW9oq.js":"2a7a477d0a31702d9171c0ce708572fd4c6dbaa6fe0bd165ec5941fe22ad3241","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DhTNY_xC.js":"30643534c87ed3c1be11ef6b851e5a1066f0bfd357b66dad88d887de2febe04e","assets/repeat-2-CznmN7_u.js":"b119065211109c7046a47763b0d1ca6d28ce0d5e28983e9aef0c59074b0a6be6","assets/scan-line-byYw5RPq.js":"a4b1566506a6e7fc9805be1d6165e0e0360588c17f85e2c48c76563d06fb7bc3","assets/zoom-out-Du7jnNUM.js":"f73396f97db0411d2dcf7d79e428398e61faa6788532375af214dd6557c27a02","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"eb7a935de8b66c4a8436ae2e7a7ecb8831189c98ee8d986213f90860ee1ae8b0","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
