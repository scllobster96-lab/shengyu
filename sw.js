// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'22eb8919131472'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BotaOnTe.js":"0c744f96190eb3db1471a2e0bb90e5b05416648dadf2f9b186a2c1b97633b570","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-C4bmfAPV.js":"9e81764e663a5477166149c376edcfb3281a488c9d18b8079f95178c7a51211b","assets/EarCards-0ooK6uVf.js":"80544d0d5d923c409660b5da42b8d39a98c2cb8f5bdc99f49c668f99d9f7d908","assets/EarCards-BYZ-LfKr.css":"3e83db56f5e8734061381b512d76290eff98dcc533184577790e968329d384b7","assets/Edit-CViK7Iu4.js":"66cd162edbb560e92174b71ca3b2301197b4f7e15384ae74d3f9ba8b7e8ee619","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-geTJBvq2.js":"251eba260ed1fa1de8adb19ffa2ee042187bc06ac9b73e2fd4465fda5baafa31","assets/Library-C5cN0yAI.js":"86096cad7ebcc6e1bb852ea5d6a14ea727026d660d9e7ce3919e3c00c87662df","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CIb7nhA7.js":"9c98753f518213eb86061ce51913509090ba3ccec2eac85266fa3295c32847e9","assets/ReadQueue-CpVj1RcK.js":"fd9a430e09572a28680e662d7e459d1c018a8e23b80708a93d72b37f13f97ee1","assets/Room-CBUXhHzj.js":"d64427b23f3c4adf912453a248f824a9edfbf6cf18116a987d3df41372129068","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-D2ro-Qvw.js":"2e4166de848eed74587c23f35c87c7086af77ab8b61764471f71bbc102104303","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-XbWGrbNp.js":"ddcf8fbae0ee727c6bafb3a4fd5e4344ebef585187ee7c29fed774f1efa2f697","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-B2qOTZ0W.js":"c79fa6a56b0f94dc59391bb85273442a7f260178844cf23e0d95cf70965d4beb","assets/arrow-up-CCEqba7M.js":"f12bcfe9be2147d9a67712f6a5cf1d9d8e314a7181ea7af54e5d2985f1e22028","assets/audition-ChkUiZUV.js":"6e868cdcf4cf91a5c902eafc2075967efafe44c92137b975574423fcfa0e5d02","assets/backup-DiKA6hpA.js":"2f9f30f1b3f98c837aeef0a6b125ca0c1cc691b7fcbaaf8f54802e85984a2749","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-BlyjJQuV.js":"976384f666b066cbc67a8c58d4bbee4c7e35206df51f63c576aa1447f077763e","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-DUqjITKA.js":"eec48f1b7d48f2e9c6f1277adce4936f03e1028c877fbcf28651e4fbedb74482","assets/external-link-LgaldKI7.js":"2bb5628da7d35d0369cad0576cc8d26f2bb942d5a22051df0b30e4212b21901d","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CCD7lmbe.js":"e645c530af5a7d09534790986f3c3db094f72c8597149f366130dc3297961400","assets/finder-xepO3pXi.js":"b70c3350a098514e46ed597b9c098cab5eefa6c065078d01ffbf0aae37ef674f","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-DlLLoWxh.js":"30912f0ad9dae04cce1fd34aa86593d3f61e055a01d093458fe67780e5007d1f","assets/jsQR-Bmn8P178.js":"35853ea876dfb41f74fb6ec858663f7c4f3769d99c69711106876ad6b5f539c1","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-LGYWApuy.js":"72cf8c5ad64e6846522e8f3a76a6a9c3e1eeaa6053a5e1643d8a784d76507aec","assets/printPage-Bqgh7CUm.js":"34b19323c4fa29f9a59ccd8261bf1fea67043201523f7bcee5fde4fed6ad03e7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-DNeC0UOP.js":"08babf444f92cb509fbc7b5cd78fb921fd7d36ebcdc2a8c66deec25a6e59f4f5","assets/redo-2-COqoZdk6.js":"2167979f7d8bd2dc9e09366b6a6d8c7630c9d5827fe172a20f06303fd58c82c7","assets/repeat-2-B3xKcFAR.js":"45fa776be845904d5cf45788980298299948b24902726fa99a8371f86b01eb7c","assets/zoom-out-Dm8MjfLZ.js":"20e69cd183655c53e0ff10d1111e6f6c4809eab0198af51c2fb6be98d8627174","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c8ad1d835b750f3fe8adab5259e51d6de09405d8e59cc29ca6bd32486095d017","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
