// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'1d1d4e7c4bd77d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-nWe7Dh6N.js":"e14ed6714b3ab51bacefd6f14c0e026769b37c7731c006ca1b057b0eb734abd5","assets/Catalog-CwWquGJM.css":"be9974e275b0705bd2a60a60f4c5e5e852fe729f22a6856f03258b786a639e33","assets/Catalog-zcMtJIyc.js":"82cf021a0d7a4a3e09c02216dba68b2cbae36af2d0650fde0d1f096e2d921f62","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-XYTT8wwH.js":"094dffcdf94cab68780009bcd19e255f439975a0cfbff6f3ce5a91a3454dfcd6","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-ClCjnhcn.js":"16df54ef57c2c63e1ea4a6622310e3ef3ffa1ed20455e21024239a37eded7950","assets/FindRecording-CDzM6DB_.js":"d7b13a388e18b8c551f77abf4a5d76f268b292acb25044c1e7efd8691e32ba7b","assets/Library-C0dDYwNZ.js":"2100c6c2a2592a241aabfd549b38f36ae37d7fb61d26b057e8f04a277f279cbd","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CgfDbfyN.js":"0ee6ca7d5d3125a4ea356989b02746080809ee833247d73c385df71307bbb838","assets/ReadQueue-EX34ot40.js":"aba0d16c1e85bc4966b75ea812b1998dc42ba3a3fdd74acb853d7af795187bff","assets/Room-Bg4nQBXa.js":"6389c7ca3d2d332706edc3e945b992d49edb58198a0018d53623790b18453f49","assets/SelectRecording-BE__pm2C.js":"a45c5d88cbbc8909183e2d9d1a4b215804add9735c58439448e83e7d91d652a2","assets/SheetStudy-BTSfqcmE.js":"16c275c03dce53898f9393aa9e2710450c5e15a6f7941f3db588e1d085937d65","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DReCiFpj.js":"04823c08f9886024423390d7f46469830e5c757a4f70f28b07b2972d1b846ebd","assets/arrow-up-UBIYenrP.js":"653b664a3a75335b3f4620f63caf046285d5622a43f1c06d6a02bc50c5629a6e","assets/audition-BVpZs22I.js":"3dfc224275907e1e417ad1566872e67346d7990184359fc40bc9fb0452c0d200","assets/backup-kC72yjeW.js":"941d98ddd14db1cb921e2a676f8d4c1ea0c2bea24c2345eccc6f0be6f1a4f59b","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/checks-iGq78QlR.js":"cec6d384ef7c30449de3b924645af1e99d0c90f59b1a04bd4336646c4f018e81","assets/copy-DMq4FyLK.js":"7cd123a99fb5d5bd7c1e8f8e75c1406203f1423ed4619b3f4e59f5554f845229","assets/external-link-DOPLXEEc.js":"3a03b909914a9e021332dc94ce66d04ecbab0d4f7988505aacd71eff84a159ea","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-ClEun9uA.js":"a3be37460ef46be79e0d1a49fafd5778555e63dc49e9799d0e44c1818cbe5a51","assets/finder-Cwt8RpIw.js":"55935d4092969ffd189842621bcfe3001896302c0fa2cda1c9c653c780eb85c0","assets/index-DOAtGzJz.js":"fa10a0036832343db0acfa211c92757d0b258361168140abf798fbe2d3810aa7","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-d2t_p4V2.js":"01a77a7768d5570059e03122a2e339a3a01e3cac6a7ff79bf2b54d23c1815ad2","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D1uv2AHj.js":"40678c2d648f811b751716b17f9e09999cf22ef7044cc5b498399c8a1f8a5a79","assets/printPage-UCzxqLLu.js":"f413aa694850ca63338585762c4274ba78a130dd91674bbb22b568e396fb2b0b","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-Br3bmlKR.js":"29c8d2f8a7b1484f5d98e867488bd10d47318dea5fe5dd713915ec259ff8eed0","assets/redo-2-CR22MsQI.js":"ce1fd8d1bae16454be7d9ef9fb45e6d7722c16620aa5df112b5c38f1ecd3afd5","assets/repeat-2-BDEu4SsZ.js":"31f29ff39fd3b7c8b20f5a3659b431a4b0ff2addc0cb691ea5763bba0907ad74","assets/zoom-out-DtcE4sus.js":"19e71814bcbb81d17a3cb30fe5ce24fbe90b5d1bcc2f8c78992599bd86847fda","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"948005938c1fbb306e86792e792feed0d70fef735fe1bb7255d06d59f5c655d1","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
