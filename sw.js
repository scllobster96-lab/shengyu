// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7e050ef6112393'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CvHoZ7QW.js":"b7cb80e4d5d5df709688aa6ac55b8a264d8bb833405d4ef15a4a2a6a171c9f8e","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CLoxjL64.js":"26fdc309ee046c7996c0f977be3971eeffb8cafdd0e62ef76fd05e2318a0e2d9","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DiHYiSNa.js":"d77ca715e4db8f84194c28df22bf148fac66c8658dfd1d63c38a076a20e3c068","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BmoKUKh-.js":"2c7b51f54a3c394c871e7fb558e349332dad6137973114a8e9524a4205a595c7","assets/FindRecording-CCrfsmh_.js":"e5f0d8582cdc16aef127f50c7842b1679be51d27d9e85429dffc09af7ad863d5","assets/Library-B5oDPm8G.js":"49461b7a8032579d64099022cce4b4dedc7c6575bd3b6a1ac3454a2d31376538","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BDo9DRkj.js":"3f9746771b751fd0e4e879269d0b6ea5fc961686c1678a00af3bfae88fe257fa","assets/ReadChecks-T7BEw-EK.js":"aba2f3d6492c595088c5fd8b24f3cd3e6b79f19fc513221fe1739acbe65c661c","assets/ReadQueue-ChOD59kM.js":"cecf3d6377a09c04bd42673268b91165927501df88324a3a643a3adba4026e50","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-OQckvwSf.js":"ad5ff6cd6124f69aaa0a3d895037c16ede1ce92656b718371d8e217cbed37db4","assets/SelectRecording-Djl8naXo.js":"1d9895e14b1fc71a4ade070589dc91d9f6e788dee3eed25fb564d03fa6721d3a","assets/SheetStudy-DWUsjs5m.js":"f008dc5387533b453a39c6d9179864cb2f1cd58b41b097846bda733041db1d9d","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C2OBFv53.js":"3f9b1f1ffaacb8f792777f04bd2b9e4795dc515297b05e9e4c3eab675ee340fa","assets/arrow-up-DneOaYYy.js":"71d56b6b85bb4c4273956e3b196db381604f5165a9739d813938aaad55284516","assets/audio-BR-NEhYz.js":"7dc907240d677d23a94aae3577fb3f2e0fc1fdcc1713110ddd35bfae51e45a82","assets/audition-Cm1dvJJH.js":"a7f737982dcf96379408a0dd6febdbd4c47c1cf87c83186a13bf9c59f5f88c05","assets/backup-Dhlf1Qk7.js":"494670878c240a24e5288182fb39a0b0e0313bae11c53a767b325de4f4ad40a8","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-J7n2fJx6.js":"80bb786adc3484a5c3ab2ebd95f5ae1ef3e0a940ecf2cac818b4c87b41daebd6","assets/circle-check-CxuHiMFP.js":"4ae2a0db0a78c8aca93b77ea91e5a2da5b0d2d49f7d419a8357bd74089357f55","assets/copy-DcFTWcbm.js":"e3c79419bd8e72b29b1d9799ea9cc16d845c9c51911d90349ba2dff34ded48cb","assets/external-link-CXGTdmrO.js":"885afa0c711d194fb75bec717b84bf76003158819975bdd14fdd2f2b4e5d4f95","assets/file-music-QbpXL4vc.js":"9762f4c89abdb06317add3bf3c894eb2f7fa641f058bc6d0d67ab5781f2efddf","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DXI_Drbm.js":"20f6ddbfca807af87c142d750fef8bd2a91be9b3adf4a3480c940763f756cef5","assets/finder-V5rE9lPO.js":"991c90c139ceb113cca666d904103035b976e6a50876876102efee042e2b1315","assets/index-BYTftqgl.css":"c477c698f58b5f5c478d1b7454edb04da85b07bb9f58b08a2b4fcfb166f15259","assets/index-BasQaE5Q.js":"03e960efe3821c51bf43320926153685e519a61bbec1afe2fcd6a67a90fd1095","assets/jsQR-BRTunf4A.js":"decd3b28bb75ae2d47b0bde6af68f2ff9239b0c1ea5d1edb7bb01ea115194eb9","assets/linkCandidates-CKhk3_sj.js":"e5dc2bbf80de77237edf7ae3137642b6bec69aeed5a4babe274a7e6a6ed0d538","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Cpjf_wzJ.js":"64b70b29602150653199f711e3725688495052b572cefc6681e965816e63b6e4","assets/pen-line-CX7FcwYx.js":"53695604f1a476a60b8eeea02b269ec4d612fdd380156aa1dec14dc3da0d82e0","assets/printPage-BR5c5bA4.js":"2095f7aeb5410be0607889a12b3b531e0bb34fda7cb1b32c191d501916bf25e3","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BLcvkI4_.js":"bb2fd7bf690d7c25a2961b18da38f209cd2433967e9c7301b0585bd27f3ca419","assets/repeat-2-xdIZYLXF.js":"b903695c00504cf47dd5984af7f25373ea74ba017a48df1aa7520b54425a18a9","assets/scan-line-pW8e9CIV.js":"3f1b19de423f1f760ced7ff3d09460b7f2d74fcd6fa55f1f007ff923a24f8002","assets/zoom-out-BWpcShrd.js":"db583ebb57d93aec245028f720c31a57e2f31acd8d26c6894fb13629c483c713","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"be8f8472bf9d8e7101a4da3ea51c5a84e41d080ff01b249e85482e868bca4e2b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
