// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'9c06f001da7316'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BnyUR0GG.js":"d11a08db433df4357759feb6b53baf0e44448afb39168b94292357a52a71c4ab","assets/Catalog-BjpFvqTA.js":"a70475c6dcb2e0fa7b301a4df1e117ab8be8d4c2533c5c34a4ffd54a81273013","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DdYPCL4k.js":"4a71c65e344f7f5a50ee9bb15492f99fe8525a5a2c2c2394cb87ddab4740213a","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-D1NBsU8A.js":"f77983493b2377fd2314af55b19d410e097a403bb779688ce205802214288b70","assets/FindRecording-LBOIilJX.js":"2d40375562f326ffc4fca85eba4b2f6f71ffe3fc899f443bf30f4b6a4c531693","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DjozMX5X.js":"d2685a08100697de3321bc55a24c1509d48a63ba50ca005d1da3652432f4d20b","assets/Library-DhqqtX4e.js":"4f028552cd2a9143760fe01623e6cf42698453a826734dfc5f7f64778d0f9e54","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B3fhWEAG.js":"645500e3e46496cb1c6bc1bc59073e4279964057df0a6caa28a5a6fe7505e006","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-CUNi3PLZ.js":"d4f73579a17b53b402a5a9988fe6c284c481f049267637a0a1911a809c7009c7","assets/ReadChecks-DZWYMfIG.js":"dd142950c6b5f50b6992b1aeed85cc7e2a776dee522a214c01ba56ff82be1487","assets/ReadQueue-D459ipFD.js":"131c4b40d1c2cc978e2dde0379f71df1891b193043316ca96b9c03210c8fbc49","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-DfyAVZoP.js":"c67a221e586fcd23c7e9585039d676b6862d6e8b15f1ee7d789384bf38f33519","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-NrpPiQzB.js":"a4118e6a0743366c2bad9e75f7ba4754f420591ace8ba03cd6d38d26d4925e51","assets/SelectRecording-CQKiyiP1.js":"95c461ac08ffa75fdada19004c0e5c130ae7ad845c15f09fc45c958d5bf9daf0","assets/SheetStudy-Co7mTMjU.js":"682b0a1eac68275442e60a2fecf0043c781c536087e466dfcac47600ee7ddf45","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-q6FNRutD.js":"fef592944eb8e4ea3d04422d66b87569e5305d1923132aaf70ae3d8694e6094b","assets/arrow-up-CrEZRXga.js":"2f4a67d4614a32c330d9da06e782498f8bc237732ebe065e7da9a0bd4dc4e02f","assets/audio-DNa4v11M.js":"04631e706f1ec8fd95969475f0371ec333e9870e5f404beb64d9468d5168bf40","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-eLnGtLBB.js":"5cc59c1d479ed26364d0139adab1cc985aa7a51032ad394dc08a5f2befc2bb3f","assets/available-BwWyC-Z7.js":"0933e665304b45961d86bcbbac0d35527ce0f509ff7b5944786956c03b49fb6e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-B29oxGOa.js":"f6771993a1f66e8fe1daacaec12d122baf5f5db6d7a371dce147364f00231b53","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-Cd31jdzm.js":"9b601aee78871e09f3b9833232005e3443902b059d41f71aaca5558238a48ccc","assets/copy-BHjlz2WN.js":"f0169fdc8047654a0ddcd36ad44777d929c0624d6f9d6611c7250fe8de8fa2aa","assets/external-link-1kVAfAB1.js":"d0775956be01ccb9b03b6baef456c76b92e132e7e1d50f71b8b6086000319553","assets/finder-2PFeSGpn.js":"356467709da35761b86d3f26d39129a6a34d15e2280a0faea95b0a0cd401789b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/harmonyPlan-C_8AKWqq.js":"e02625052123e017c47f68263e005de8d9dbd33be939dd6ce273fa8c308d46fd","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-CyRq4x8b.css":"8cdcf73efed1422f200077dde96f27cbd6e83b6bac53e3709f5c9aec1e830cbd","assets/index-xYn0vEky.js":"ecaed32d82a92009718ea0b853bf3865c88c85e8af155416192e8cbf539fad1a","assets/jsQR-BoIpodPa.js":"80612dac779c0965f0d09d583c9b8bf5c9cd856c08b1cc1a006e7ef8572d8438","assets/linkCandidates-Bd3ejRpE.js":"8cd89d4ab1b62d7bb5941769ec6662842c2101783de5cd4aa295254e19695be0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-JNRbwD6j.js":"6d5da9dbd6dee0b14f581fa380c38fb3cc700e0cef8701361d433cac7347a7c6","assets/pairing-DUYi-PD-.js":"0b8066a361fe42a7dee5f83b5eb209b3706e96b438e5e1810a20eac2c1295324","assets/pen-line-BDAWXI34.js":"fc314ca71308b222ad0ed39e33f21f38ffa902e3060a80fd894dc176508efce4","assets/portable-6y-gLqry.js":"a3596162da4b3d935b4e58c670edb0f5c2d29b92a59416c3bd401f951b8037e2","assets/printPage-CENq8iEq.js":"3b1031db4084a9abbed7fb80bf5a8eb3e09ed119049ec3477fe0dd6673eee4f6","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DMKMpjbK.js":"1b8f09d9db8d1f404b33a6d4648e0b881b8fddeef656697ed0e3b50683c0fa47","assets/redo-2-BtytcmyG.js":"fe477a7c94dd5ef065e11c652d60fad0901df80b2e8e49d1b3975af040b49991","assets/repeat-2-BCpo5Jcb.js":"0d6cd395f1a5c168151ccfaba4d77c9831a3e172872b6388af2514cfab9f2f23","assets/scan-line-WemdcFua.js":"cc4ef5f68af161a744f4b913643d8423fb702a50aefc5c77c3a94ee07ed580d5","assets/submissions-BaUg6s-g.js":"d5ce428ad65d4f1bdbb194e5c23c9f0862ab240b0a9bd857df14a2e9411dd186","assets/zoom-out-Dfgsg2bK.js":"be0bae88229a61509bb5bd3abc508bd4163c098c055b1aba11be95301b0bb5c5","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"77515c305d4a06158b740c66b664a3ac9323996bc504fb121bfe200bb7a4a979","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
