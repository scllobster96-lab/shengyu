// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7b91ff9fc10e5d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CwP0t2eO.js":"a8d5d6cde32bad2ccd972079c0fa367c8a5c37ec2b48589fece71459b54fd330","assets/Catalog-DRUsFe25.js":"58edf91c2491ae590b1b346928d67d99775f369f9336bce91b55c32703fadff7","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-phIUkoYb.js":"0740a31da1924976e8c6a748700d16a33cfcafcfaab930cf3663da10099135e5","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-mJ1HIb2r.js":"83261e25628fc1c95a4392c20ab78b8e43c46acc276da818223b8c26e68d4cde","assets/FindRecording-BOnSi1Gg.js":"f06f31290ffe8416e457f91c89a556565548f573c74211e464ee71c9c0908cd7","assets/ImportDesk-CeueRyzh.js":"d282f1bbaf52c47962db50df7e5e6d5803cbdf43f1b4f956b2fda1ab4f7c0708","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-DkOU7lN9.js":"6f933db8eb0ba2b7061bd5e2021a9f82210a4701fec38815c5cdfef3b2ec49db","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-COMV-bDh.js":"982c41acf899ae3ebef5f22f05543314893db63924fd4cb3313bff4a8285cdc1","assets/Materials-BPDrTs8V.js":"609e640dd784f60cbf13028a4602bef89b729b20890cb7e10e8f5a78b911679f","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-DDAEDEVN.js":"83c7259bd7c04c799d5db330155dd1e99b9cc9d15e45c67e743fedd8ea31bb43","assets/ReadQueue-Ckg4Uluz.js":"9f48656b1df487d61800b049cf9187a7a2b008a0215f424a50ce0f4208d42458","assets/Room-BMT_Wbwb.js":"fe7e2ed6895852f654b8e5118a9ed6810fbf6f82440a4dcaf383ccd1fe74a97f","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DK5CKugb.js":"bf646085660481f7a833ae9e1a01f27028bc095223645c426a8d309fb4b6f089","assets/SelectRecording-Cijw4-oy.js":"ed357daebe15cb18d16d295399a2ed0d43ea13e78fd919e85caf2104f78c1e45","assets/SheetStudy-Cb9APJ2p.js":"2d704e295ffdac73a4dadeaaf673d3ccb2c8dad020760af3fc7200db5f7bcf9e","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DPE3da25.js":"1206e7284dc64a43dbeae99cb20637a1b679123854bbc751fe0bdfbb5a1b1601","assets/arrow-up-BxJVvs0a.js":"350adcea351235342063ab53da9d284cdee9f94cb6dc5cb4fce6e889910ab2eb","assets/audio-zWlJ8Q2r.js":"20100cdf8f5b8e362da7979d9274e408f03112a900fc292047c60a9594d91829","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-B5OfZ2Sp.js":"c0970fcc68a5d78bdf6db857b60fd547cab0442b9bfac0f7e0aa12001f612aff","assets/backup-DQQwcNYt.js":"ad05f72587324f1cb131b001bc75908bf5155cccfe52ee141cf2d389455b3a35","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DWdwMY5b.js":"c63532d325ee7732818aad321baeae5577ec002e7f89a81b863ef90f840b323f","assets/circle-check-CEG8baTG.js":"119c9c918ba8f5f29837c3bea7625f584bfaa6fca01629c24024dcc4afe5ec28","assets/copy-CwPfomfY.js":"93c16ab2f3cc2b559cdfa20bbcfee23d8a797e38bc4e2002b612ee1c52f062b2","assets/external-link-BlbFA8mj.js":"4023638275076e675f00b68d3be53b88b92f9e09da47911d5ecbd40fe5e296d8","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BVX-DLzj.js":"57755f0e19212e7eee8e0e7300d7e8c6d41c0100e778c89d77c16179143689b0","assets/finder-CGjRCrcc.js":"9039a46cf563d32fb89bc29d885a0408894728640ec0971c1d118676019353f2","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-Dk8Mb8QX.js":"100e18d8177ef7a61a2bcababb7912464766174935a4e62b61eae9ca644f9689","assets/index-BJCmNs_E.js":"8262223d1ad793e00d4f5ed375f8a25042b7ceb849698ffdd34e5689400519e2","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-Bm34sHhr.js":"69c69d9eb4759d59101f67a06d335adf02169769df42e9691627f5abca1655f4","assets/linkCandidates-VJ7l3nNI.js":"fe035fe45544ad71f0170a3c84a41c3dee719be8eabb02fe9112c893b365c55d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-uqlRURP4.js":"256c26681873f8e51605bbf3e77a7f5effc890ccc0ae4960895d7222fb78f1e0","assets/pairing-hfGYbaku.js":"83751b0e53fdb24efb0273c5a8aeb6d04673d0b6315e5e8c89c2e8353788173f","assets/pen-line-C9386tc4.js":"6883ed9534885e8dcde7a4e1f054fba5ee3426812f180516821ee8615c5d8948","assets/portable-C9sauj2k.js":"f7ef13d3d2676735ddb2b85aacea1cd1c8c91dbb43316d64dc770fe22481f12c","assets/printPage-DTvmluTD.js":"85b908e7b2cebab5dbc0af01c7e05172ab6b8d3878d86976222fa04c5418c1c3","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CwSCXm0m.js":"016a2c2ab216cdd3fd53706a085d3635e5e45712dcd8af367004bfc0b2c0d5c5","assets/redo-2-CkbrsAvp.js":"8a7e0e5dd86b17cee782d3cab3ed1f09f5b8a4a1431869157e9009a3cad19d38","assets/repeat-2-Co5PTWLh.js":"ae31d569794ff4b12c15709c59308b409d102f7004c08112f4cf3b117a21fc94","assets/scan-line-BOld6M1x.js":"740ca8552136e321c82299c36c8bc55c74590de42a8a27a26c18af56c697b1ae","assets/submissions-rPugotIR.js":"ca0ab982444acb800ef8461708cb0d841e39df2ba60bbc682cbad39f0c727323","assets/zoom-out-BYL0jueS.js":"94b5ab4bb6e8e54b1006c018eefc30e6dbce7e75632ff2edb53e2a2262278360","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"fe9f88a7470dd68813aa718be1610f21792d49beb3bfe6eeaef47b1eb2fa81c0","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
