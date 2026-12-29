// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b6a81a660bcfff'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CG-CkYy4.js":"c6ec8f499a376704cfaf0dbd7f4851c561fbd1d6aaf8af9c6a961e676bd5870c","assets/Catalog-BBUbDEU6.js":"b6e758bd19d207ae1199f70ab4e1784a6678bbc0ae66ed9842f316c821574687","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Bmn82tAb.js":"d4c432d65591ce9ec007f36eec475b8e6db0dd9744546ff1922b0ee3ef6e3913","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-alZjVQM-.js":"9407848cca905fd186c7e2f4e511911d0290caae7cf1c1cb62d837b83f77c101","assets/FindRecording-tfH6rycf.js":"afbb8c860e167b5aa7586088ea95cd3030a2c86612c6afb9591caf8175f2fac6","assets/ImportDesk-Bw6m4dGo.js":"f068f510be8f0dcd36c2939bb4cce5fa7a71d790bc9506ff1e9aa552ec8d6234","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-gLnGH8bd.js":"39d6825cbab79665e19fabd5273fecdeac7e0156a3ec0e7ed229b4977f454f20","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-CyaA-bg7.js":"5f34f8e7197f887b2844fe6be81d1c78862f908b07330405790d6ae6f7adeb7d","assets/Materials-5Pco_zyD.js":"c59e309570a39fcee799ebbaeb59bd8663a5962ef6c5385dcd40abd3f54ce2c5","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/ReadChecks-CaIKAvSo.js":"9a0fb84078d5138ef022ab4dfce77350ea6e2f0b95e557824b14211c82ccbc2a","assets/ReadQueue-W6ZBUCK8.js":"1a841c522787344d9dfde680127ab525ea182d8b0da5123af9d0c87bfb33d76f","assets/Room-8N-25a0G.js":"7f02fb1ab7339c8932bd5e6ceeddab5e01900d94c71a415070d1e3a10cec76b5","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-F35lXiJB.js":"2a6600e96277286999264cc80ebacc03a9a5099f00ef09b9b022130179b8fb37","assets/SelectRecording-B-alOf8k.js":"57775aa9138ccb1584358c690c4f2df116d769daf0eafff840dddad5364984e8","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-YS4rbVbA.js":"f9325e0f717f1ddfa32cca7e78dd25321fa66cd79c774ab253537046e4f26cc8","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CTkKOMJH.js":"c000f96944a771f8e1a3dd6f3c8f727743de10a11b9fc7e6a9d1a964d7eed71d","assets/arrow-up-D2ST67q4.js":"63244257773132ee49bcc4d34ec1f9329a394f8507229d49008b2a01e07b8850","assets/audio-BEb4aXFF.js":"b0cca6ccf8809978960105386a4d37a7cd6a620837cc53f8a2f4059167de608e","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Biif9DmY.js":"1a77a716db438f6ea44578cd44f611ac520f28fd07c3fc57af9137b28a291bf6","assets/available-D6eZgG9N.js":"9aafa7f83a819ce4e27a26c57e93baa4ca5e93842bca5a39f0b321cdb6abbd2e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CG4QTR2_.js":"15b1f88c511d0ccef8535020a11c20a132acd8b095a566d21ec1a176679bd441","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-BJOsO2T5.js":"999ebd8aed1f0da917bdb617f843b38963b732e80bd8f4b5a1411598fbe368a9","assets/copy-CIZqwuYG.js":"1a4ed8ba6d628da6f5d338aca90577a44d1250e1f1bd0fbd243e7f2281aae290","assets/external-link-B9WMA7yq.js":"4b60f2c4438a4990e425fdedfa2214aa34b43b8695f2898b7c1945fef80cade4","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B_DZ1hM3.js":"0a8a6052440cddd12575e0294a40fffaa1065b2eeca18f390370ed2560cb4121","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-D88-fMIX.js":"7b2036c7e2724ebb720b2b399d235fd72864defa20a3f0c4b87f40bf1640290f","assets/index-CyRq4x8b.css":"8cdcf73efed1422f200077dde96f27cbd6e83b6bac53e3709f5c9aec1e830cbd","assets/index-q6PZVBAO.js":"025fe971b410865a4ce1008568415d000120034ea8cc61a3665167c7fef6ea4a","assets/jsQR-Ca75yhDU.js":"fd300a138dbd08d01fdfed7f22045fa5563f1737f79d4a1d4e21015f66904fed","assets/linkCandidates-CRGoJCWQ.js":"52c1ad99aed0956842ddabae0a0a9cb1a2fb8ebb8ec8b39130cd4efd8d3be698","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Cqizunv2.js":"d0b9732a711f0a14b60afca41632d8311912dac53803a7e7dc903b3354ae81ea","assets/pairing-BzERSXSy.js":"7f976528140e25a0322f7b57e6a0dc25e26dfdb27ed2670cb98ef019bddb6f30","assets/pen-line-BFfPLUBg.js":"43e9d1af195c8f6166958ca0abff16d2c2fcc33222c40124b87f7e810d886e28","assets/portable-BG9-HEFc.js":"34caf8d576396da5b32e56445148eab6a4f44a49fdaeaa697a3f3b76666847e9","assets/printPage-CLOWZxZZ.js":"8bda151952f3e00f4c5067c5c953feaf1fc3316295ba14f861b782b5eeae706e","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CkjNBOqq.js":"52dbb3d68279b0ca67c7d1401037936c7c279967c2b859a95a06ca1f2278a659","assets/redo-2-Brd1DNmn.js":"061a4bb09a8d2fe73b1b211e28ffa7ba6454ba35fee47527bdf4e41239788bc2","assets/repeat-2-C1Ee-b0_.js":"cbffb0ad32adab57a889e3ef3e8ed081f88101295c38446888fa354cd1e69def","assets/scan-line-SwwLUjrG.js":"b3ec8585cb773174dd8c7c1bb646ec01e736b9d9bb4f148678c8ba79e6864f2e","assets/submissions-C6MXxt0A.js":"731d28b207df026085bdb1a264bb908f8e131d9954aeb27f51f015684f07b062","assets/zoom-out-cs-AuV04.js":"e50b6d3905ebe12ab9a171336c958c70207be9decd56492ae1fb215ddac3c420","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"4d81d4e2ab55cf0190a4d475dd15c3a3c36ae5caad4bf441fdbd2c06836f87a3","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
