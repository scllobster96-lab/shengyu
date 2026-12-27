// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'4fcc1dfa9cadb8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-SixMO7k0.js":"0f935bea5af833d6c77921c9cc373d23fde89acc2f7a37a68b18f1bb55dc7b18","assets/Catalog-CVkVIvn9.js":"44d8a6c682bb3914637be08a13c011317962ba5bf1a1979cf2465d6ca698723f","assets/Catalog-CwWquGJM.css":"be9974e275b0705bd2a60a60f4c5e5e852fe729f22a6856f03258b786a639e33","assets/EarCards-DvRS1Evq.js":"bb4c7407f46806a798365d1cacd914583b25a8c308add6b75e8c80197a02f436","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-DzPlglLX.js":"6c743d727f165c9319d57dabe3c4fb5fb811a4e7d263501c0616b8ddb563d07c","assets/FindRecording-zNyvTnGZ.js":"9b575bdb1ae5cc52099de1b10682afd50a6dc232a8324655e5ac975044b13d44","assets/Library-DZhAf9bM.js":"9656a217003771450216132a5218b8ae5ddced45fc6147045e1a03862369eb50","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-ClnfoAC2.js":"450189802d02eb13e47b6d5aec51ecf042205bd8975157571a78ccd23148ba6e","assets/ReadQueue-CHvcwm9_.js":"8a8e94e26385fd70b838226540c7957aaf063c6b1e3f6b29f7db25e4f407315b","assets/Room-f1mnlIx4.js":"8205ae835dbc60df55c96e1a164312582a499801506251563a462428a2e1dd68","assets/SelectRecording-DaaTHv7K.js":"320eaf8e17d3d2d8628ce62574368b7782d49a58dd5405383364b667e6721322","assets/SheetStudy-69-60BF3.js":"9c1e2ae9ca72c97431ba60748568511d421b0e2469c9b0a6d50b554795a735b1","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C26vnDWl.js":"70a5aa89fab971131f2df70859c4210d092a8d7ffb95c33ca0f551a6f2d726c5","assets/arrow-up-Cl9otuQp.js":"ac0ff32495379b85b5a53dbe16cee9ddcf508ef36142ed2b03ca64feb02a2845","assets/audition-BRfzSRuS.js":"4285e1b08ea42919af6cbaa165750e7faa8d1a44687f4e676b079ad06195dcdc","assets/backup-D5IZ45_h.js":"2f563a59a72a7dea3e9c809aeb83f12cf5dc10cd84dbdaae0807e9fb6faff688","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DZdOXEJS.js":"1af0c1b4c88150cc2a604ac638036706f6063ce5e29f5f75eedfd300d8371397","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-B5qO93d0.js":"decb3125620d11165c8d77f6195de4d36720fe890ea04ef3bd646030538b2e91","assets/external-link-JPBkrS_m.js":"468c82e95bcf12cc87e0a9489fa0e58a59dece291a259740407f40a02c0352b4","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-C_w8KwnG.js":"d972b5532a9c0ee8b74fa482f1c8c4d6d940fc0f89b023d89908da839fc1a08e","assets/finder-DJoSMh9f.js":"5236417c4250854a245df0f1729f333c311624f90b2452fc732ef75e7fb3e345","assets/index-YetQ7oM0.js":"dfc07d4556d06f898a423bbe0b3ad0739ec047059690fe6f3d746e42c93e7758","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-DAlXnuZ2.js":"ffdfd3c294a7aa51b3e25352bb3364839bcf168225dfd3e42764529b39dd57c9","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-ChSKmh0w.js":"a983c9a6fe7835d39934dc7b2058a0dc42bb9b47678446bdc60df04d89553c59","assets/printPage-CBKVhpi4.js":"97b51a9c51003a4cd83a96dc32fbb6d2d56c6548c65a69f5da30f7ed9f0d1455","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-uyhtgxq-.js":"3f0ba88f98b8d4aa7b124e59ac5489f0710e1683b591f9ba0736a231288b261b","assets/redo-2-BPzJRL0_.js":"d89eb06dd03d82d0feda02935cdf02c2fb190e866824a655f183e18a16a81cd1","assets/repeat-2-dTqD869d.js":"824f9b4512561861c126c0832664076019678b76069f5fceb2b0401e0dd909f2","assets/zoom-out-CKA0NSDt.js":"1bc4b703c1bae11a7ca2a958fb09f4c4be3b892f653b8ee75d50f5fa63b76473","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"3bdb4f2115ca39b47020a77780f1281f88a1af1186dc7212a9dd90adcccf1447","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
