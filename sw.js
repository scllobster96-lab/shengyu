// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'78e976b8e1a194'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cibu6G50.js":"65dcf73c93176224f342112ccee6e91c5a85c3bf27f3aca7c3cba2833e7ce453","assets/Catalog-CwWquGJM.css":"be9974e275b0705bd2a60a60f4c5e5e852fe729f22a6856f03258b786a639e33","assets/Catalog-ZX8N8Oz2.js":"bfbd0be87843cc5d10cfc4808f29bbce8f86f891eb0ba17b1cef0ff411fef93c","assets/EarCards-DrI1gwAj.js":"d7c1772113b7f4a868b6e52c9f2381958a0d9777b1d2a316b83d6a85a1bca84d","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-dBm9QmO-.js":"2703ed335329ff8435485dde94e656dcea46684d6813aa01a1e406bf8fd8b3a1","assets/FindRecording-CdyEA1xk.js":"d7f03714c05874158f41b2aa47371f8d99fcbfd33282e7b52d1ad17460e39b7a","assets/Library-Di_6Ho_u.js":"e3765d54cb135c1f0ec851d0545ec588c45adf60aedbe69cd2ee04309292c1ac","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CySqNmYn.js":"df948a665167b6f70e9d479c35e678b5ea153e0c35b75b8fc65e07cc37533e55","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-CktwzHy9.js":"e32576b4ac3b37b1790d403e3aa8ec8dc35c78c9f2ecd7f3db0f0e1973cd2a4b","assets/Room-BjqAmntq.js":"03906f8d8dc3664fc4ef7326b5a5994b89247fe4d4c316e0396fe7428c0c3faa","assets/SelectRecording-BgNvHIBj.js":"e0857c75ba15181ba3b91fc013ee44e499a99bf717493a3ed090e1f6d096d93a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DtSiKlwM.js":"4a0b28c38f368dcc67126d6857289b92c4b52fde4baf9e0d625f6e6591f3038c","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-Cb_CMr2b.css":"320eae8baa4d73507d4b0bb017652ee5fc474f3f2fb41c624086a8cfd5684280","assets/SourcePicture-oY2_5JlX.js":"6f763b108f55657545c727ccab8509171c02e0f6c2c614935e04d75afc618014","assets/Storage-DXI12Ulg.js":"fd22e6661af5a859993a5643b7674815d5c9433f1cfc28f4b6ee6f9003a387ec","assets/arrow-up-DD-rPwAs.js":"7a5939d1f8461f87d421f3668c6465d9ce5bf351b623ffd5faa077d54355b3ee","assets/audition-CjQ1vGFX.js":"39b3fc1f9da526796b04fc766cbc9a6b558ce18071df7089e2e674d72c6083a9","assets/backup-vk1MM6EC.js":"de77ea21acc462106a656bc5114eb4e3356c7c6a9ff4a2df9d81ef60b14f42a6","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-BDkfLObQ.js":"10d71236542ad67558ba374d6243782b6f48a24dda17a0d2cec45f10916b7066","assets/external-link-CaW7vzYI.js":"2a70aa44db12aa746705f3faba4593e18da548f41ce6d5ea39f0bcd235c10819","assets/finder--n_F-9RA.js":"6a457643c5034c942f2f0575419df234fc6d6b161fae952ae44d48de5d816a2f","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BZ0iSlpu.js":"96ed4f3c80ece19ad840b18a4c9038e969643e54b30b608164494488ec698c54","assets/index-B-rzD5gd.js":"244653f50343724fd426f00c0f57c6421e858e7b5eaf212b35cdc0de6da12d39","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-CxZl-2M2.js":"2f6e9882ff890f87696daa1ed1660a8cf944e1fd5afb5747247f05351c176a93","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-B1dmOSo-.js":"32108879ffa25c03e3500021c15655f188a78469fb8b1586ead7068e125ea055","assets/printPage-DkgQNlgv.js":"8e17332aad039ec4fdd075e67145d633df69a90344e068ada4d9b9fd71ce6a84","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-1WZZFAYI.js":"3e197896e13946c1aca5a81baa8a7fc849e9129cc689176e224bed6464d292ea","assets/redo-2-BzaGVyTo.js":"7987304f1250b7d79fab374e853707bef4a1233c024464c243d745dadd43fdbe","assets/repeat-2-BEpaOijo.js":"8dc004831d9867abe42debe4a7032cd41d19b59a4a451bd9d73f3e93cf669a97","assets/zoom-out-C4GNruTt.js":"7125b626fe415bd825e489ea205e35942f3669f2480ebd1e222e34bd2a69f73d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"f762d0c27ddf3fae7c44f67444eae1c5feae7ca7cfd479e69f86dbaec32fdf3e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
