// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'e8d86b2cfc9e1d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CftpXzcu.js":"6a9328c8b2443d2cf413ba5003b11d6211e05e3f54c80032fea2f56499d62bd5","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CgzQi6Lv.js":"4b5e22bc1b0c53a2686b1ff190a214b28251d09fe77f1b6899ee6140ad6519f9","assets/EarCards-DQ5KxW9K.js":"a4008913d087fb4a0bcaf6b0fb1b4781eb120fa2813522a420a4262e417aeb33","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/Edit-jQ7HVAe8.js":"c02cb14d07b3b219ea16ee38e73c476efc115fe08bff530ffaeff6dbcb2f1963","assets/FindRecording-CUHNQwbm.js":"943283fd5aacedc593ad93957bca062d767f86d83fdafec014a31fa7ea4206b0","assets/Library-BaOviRFl.js":"fb21a200d1f64b0f669dfe53c8594be7e860c303878bd7fed75cc81433fe057c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-uPRvotuB.js":"2d45debc4fae6d4a383e7567131640f36eb9f2455ae67361d5be096c330314d6","assets/ReadQueue-KLqxhH-A.js":"79f918a2327080f6f363ad5f415d15e3f9126fd51ce01d9a3c747bea4a2597dc","assets/Room-Bx1I3qr8.js":"1344c7aee568196e7213626436931e0db5e33f1601cd5b5d8a9d34e2bf90083f","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-5v7p0B4S.js":"ebe9d718721d265ed756cd3d59712bfb571ca9a5b7dc4b852e44254c33024d12","assets/SheetStudy-D2cUKkO7.js":"36aeeb7fb0ae096b8886ac0c373447c63baafce21e23207e940846cfe8a0fbc7","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-ClAa6jE4.js":"8beffe78fab84342f765cd74569afdfee44612c9d28bcda28b9a24f48811e9e4","assets/arrow-up-CpZ5fnUG.js":"47e7805c1cb12804b0c4707dab5d3e5848186dbb2d9362530f2fc7e681959291","assets/audition-DPWv-jkg.js":"6ab8aa814c04dcadd99ebd8544a8b02ad62d71223b61b59419a45247606b3b88","assets/backup-CL5161yP.js":"ef0988c33045bcf41a9a6fcb5c315c8902392976905606025bbdb8d7fc07b643","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-CUPTmJwI.js":"9abad69320ccd172ceddd29016757d60607ee9ab4c68863e7f7d7df884a9f81c","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-D-aiC22b.js":"ed6a41426742bed67d39ff06885199a8f0f44d771a39ac7969f2e49ebbf4e2bb","assets/external-link-d51ecl6t.js":"f7f54ae880d7b38cefb1a6b0674691e7d6b81b661ed6c4125ed48bdca227428b","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DmnNw9GY.js":"43aecb9a8fa1dd3b912ec2d5b5354f1925821d69002b44741d4d02a95eba9611","assets/finder-tWFsPUMT.js":"5274b230c39b7d30c39b0ae57cb7ca0cffc8bd7fbbe9f5cbd270fa3cbdd798e4","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-QXKedsbi.js":"2acc72f1acdba237b0ec02d253c618c240b76b2de4559618dfc8778f09868c6e","assets/jsQR-CHPwZbm4.js":"280b72baf85cab3404f189204cbcf5969389f92c4cbcbf12ca2c09d5b05e7600","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-J9H8Ay2_.js":"9e32fcfbf188d12806584e9f5043a648aaa121de51c1faef4323c5cf66d1959b","assets/printPage-TmshChW_.js":"51cb5f06b730eb8df03032fbef2373f98487d682ddee86b8395eeae3d6696545","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CwtJ9w96.js":"9fbffc130147978a1451a5f95bee372254cc2fb99276d28e5b37868d15989b27","assets/redo-2-iDVLDWvp.js":"bc36c29befc1715c4694fbb2fc5ba0574b223ea75d6d341d762dcbbdfdd8e4fa","assets/repeat-2-DbEn-lWy.js":"352749f2024655d2a5ea17c095170e4dbcc3cedaab162078f7093355a75333f3","assets/zoom-out-BBoBHV25.js":"d92b1859cb38779d2b33cb8cc1a0b9cfc8926b571044d4fd68914cba355db9a9","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c416e2f4693671053c979441be1a233ac04d857cfe51d7df10814b21eb262d98","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
