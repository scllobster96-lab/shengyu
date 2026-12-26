// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f9a12517b5c8f1'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-4HmHZ8e7.js":"4bb05f79d5047410238ee249a9f2bf4d196cad1d702732b3a744c96649ac6f65","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-aw4IgWKJ.js":"ea203f20048047391f195e36337ede99ec0de5b7bc480b035c69d988a45c2e3c","assets/EarCards-CNVREemQ.js":"2a9271857085a4b0e71258f10861b424fc177ee710d8fcbff107ed3721a43c08","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-CegJ3dPU.js":"6a866f9af9437b38033658f173e9eb13ac868594ad5af218184f839497bb6792","assets/FindRecording-DmEBLw58.js":"a3823c146e9eec24f7b9317d2f3479ff04727ab0b5acda82bc2e06845575f9e3","assets/Library-Bv8f4AbV.js":"8f024f22ecbd4a1e6379b671a5a71abe37ef757f72b60f2eeb69a33fd07314ac","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CkamwzNW.js":"ce36c33563e84215f8681bae9378604f4de146f0c88ca6ed163afee86f16f7c9","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-C-ackjvG.js":"d3e652b5e270efcb032f801ba4b77f2a7b8091608f5bc3a659b71282c44e5d2a","assets/Room-D63QZU8t.js":"32020afa8f86ced95e8888b167ec1c4916b541d04e08628bf7c97c0c464206ae","assets/SelectRecording-C6h0uktK.js":"987bd905ae68f8013e9342db7bf78650980c7fac06498a26bd47bf9b73f25e0b","assets/SheetStudy-D0yIvBps.js":"7d4100fd4cbf9bf2d3ec6d95d6f8b2f2c1ba505ed5fdc477daa322d6ad3c532f","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-DIu2QAHq.js":"eb880e2b83391040d0ecb0837e218de75f2f38ef871f9b75813a9c015049c0ed","assets/Storage-CCVVqQjJ.js":"0676e90428d70b76fad0dd8f86c355edc8d8a18179392a64d70ca210f110510b","assets/arrow-up-DnhVP-8C.js":"53bbd77ce2b0adf754c378468935c08d59b204805cf5a62bffcd0280e373d17a","assets/audition-CiI8DZ3v.js":"eb5af20971f62ed0da7e48abcbc20baecfa856920d0068123439977b51ab41e3","assets/backup-CcIQbxSc.js":"1130a554f35765cdada2fdec956fb9c5c0ef8ad7b4c3124acd1f7713fae454b3","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/finder-jSTVD9cR.js":"4a64db3f7ee7f2cd2e600688284f17a642c897a58934efe05235cb1ab7f5145f","assets/index-CavvH-c0.css":"2519e60f1363499bdba090f8e8432f4e6b7e429d34ad2f1b999689389dfe1cfa","assets/index-Cv6bjigs.js":"291f99039c87129136815a2aa172de0247c58f5cf4b076591109293bb18f0574","assets/jsQR-DlH_ZghS.js":"643fdf1f151f921a692b9c398f7be7cf8275150809d40b39ddf755b9b19fcca3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CrYJy6zn.js":"d6ad6859998e77091b439fecc3181e1630601f3d22b0cb17368c63ea6155b102","assets/printPage-DUWdqwfk.js":"4f3d2a501d4e58e63f13b447ca128f363792fb6d7c2ef65175000a376360a0ae","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-C4b8EUGI.js":"82f877a1b1c2737dd57962349f95a01483e17c9d105491f10ab1cfe575681506","assets/redo-2-D24daGld.js":"a500f8bfecb0aef111b6c11ecf51904f4dcbda0d24a6eb06977525177f1c0a6a","assets/repeat-2-DJRvj4Vn.js":"de6dc0a5e8f5d1822c4b947629fb7aa1652c867e90ce0fe8c654bc70e349e3b7","assets/zoom-out-X7SEfqZy.js":"f9de0c6dfde88238c80f5804d84256a17682dc76440a6dc6d16491a10707cc05","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"92b1dfd9094c21198bae92372be82df21e594ae6dd690f7e7993b029d8118592","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
