// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'c98219de32a1cf'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-3RDWt_81.js":"2c7bc6e35bbe13651ee8ba4e9b653e7460c141c2ebb82745dd289e6dae45fbb5","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-D_L42BIP.js":"50ff18206964dc0ba81916e8b778d14af67b070de6cf04fc7b5d620da2862d0b","assets/EarCards-BdwVg9Eg.js":"67116752f57291727958e8bab9fa68da6b9ae9b12ec16f12566901e6cdd52d55","assets/EarCards-Ca3MFG19.css":"8e41fe5cd741735d6b4409012d85e59cac8d8138bbaf4a665f464d5b2208e82c","assets/Edit-BWAGQfq7.js":"cb3508bef23dd7e30ccfbfb3a7bf4e24f5995f1617ab7c37b59d8654475c94bb","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-D4mQyV17.js":"d43cd27c3264db1952de81e9d25c3952ea34d548b6b241762a3e7e3ccb67aa6b","assets/Library-DFmsZcz-.js":"dc408efc4458678011273830cb421e8255d439106833fc148e0b0240bb231704","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DKzICR-L.js":"d408a4e48ebaed354501e150e78e64e0f4ca71fab2a4d0953b6c64f863c078a4","assets/ReadQueue-Cw9az3aJ.js":"6f6a4802236006ac9ee01824ddf1b62ab47f048f15225d0d7e8af099c0132ffe","assets/Room-B8f54cyJ.js":"299935bd2699d96aed2fa071e82284bc0d58520968904cb0f2a45ce0ec57e7b9","assets/Room-BTZb5Yr-.css":"4345d43563dc682b7afc26ea885dbd47efd62166b6882138fd7e7b80cfa929a0","assets/SelectRecording-RzYPC_X_.js":"51a70e351cce1a4ce06fab7d87a4e71f1e6f3c08ef2285c8c2fe05d93267bd80","assets/SheetStudy-Br4sY9rn.js":"9a459fd362c868e2610df82841c6af34652417ebd31ce107b4ae505bad16be69","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-B1ARtrU0.js":"bf63e7bab5e8e047919d3729f965e394284e7acd6f3b1cfa99021c2a159d17b1","assets/arrow-up-CFNGQq63.js":"2f6c195343b8ef26254e1cb900c06c44f1586ad802d784e8ecb1fb9265d43c9c","assets/audition-D4XdmXPk.js":"843ba93aec5325a634c0d5f2712cfa45645fa67369211312ac6ce5008c9634b8","assets/backup-CybLwVMa.js":"5d71a8128913fca53bb7583c999a7fc6495eec1cbf11bc918c24010ca1ec73db","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DtSOOmhX.js":"f008f1c4855f5d32f7ecf69f3cb3e6c8b2b714b3dd6f1636bb1d82f845e18988","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-B97y6ajA.js":"551ee00c561ee7b961bdf6abcf91d0be0f284540c4023be9810410597b25e1b8","assets/external-link-CJaGAP0L.js":"bca6e3e8ded5d58c12bb581a936e8f03d54a35288e5d6d072e28b6cf009ff6a2","assets/finder-BRhqA0QQ.js":"4d99bf36d2ec9202ea2ac272e872e36f390bf21f7931065ade723897ecb067ad","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-Cb8moPXT.js":"8ff7492b5692e39359ee8e6e3273dc7c7c3b7ed514bb1fab3b7bcf3dbbdd969d","assets/index-B5VZaqYH.js":"4ec263582fcfbcfc3d4f1d55f4e785fd123b84913b995402e094912c7fa0cd10","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/jsQR-Bqpn01sb.js":"6fb54ef7a5aecf0551fdd25fc339efbea96ddd2c13d4267b04966a00cab3cc99","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C3YftHD8.js":"8a8c7454d29e4e9786a52a48ec71b11164591dab6048a2993ec2faf80c6c0e11","assets/pen-line-v1er9riG.js":"a8fedd48a237cb14b8695c366c917495b2dc66eefe1663a478ab01aad02043d8","assets/printPage-bZdirtmI.js":"99bafc6afbd84d30d28246e13c37cec73d64c90e1abec662ac7bef9a49837d80","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-DPQ4GRTg.js":"58581de68fcb902265781e9672c29d6cccdaf967f35fcc9f716d98cb8e77f864","assets/redo-2-C26ROzjj.js":"97f5be6b83178ef083fcf916d3fe8bc83f55c2da01d6b7bdddddbf03a30e9e19","assets/repeat-2-KJEn-366.js":"02ad448ccb67fa58a970316c59c66e2f7571495fe55cd950eac7f2949da217ce","assets/scan-line-vFf0klY5.js":"4ebb29e4cbef53f19e16ab13e53207ce945cb8ee05a38a2d3b55fcae7b79adf5","assets/zoom-out-BNOAYvkS.js":"15739f0e7151786d4de4c0a41f11ba459bcacd7cc5cf96ca959fb6acff69c490","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"9a30949405f23d38fa438d974d13566b05c81d4e223586af555abd0dcee8fb08","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
