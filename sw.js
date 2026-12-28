// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0a7c32d8bd3f08'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BxkABXmZ.js":"b6984f66bd15dd40a473d95ec7802def9c54536999952d1a83ef1a1f0cfb0d3b","assets/Catalog-BFmMIwqB.js":"7cc3cb14c56852eeca68317c1a7a83d02c3d348f7ff944b0b133dea5da492e88","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-BWusOUpl.js":"7cfc954efedeb09c0b63e7f2ae2e69ddcdc681b8e00a911b529aa31b99265062","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-E0RbJQNp.js":"4ef56695aa6afbfb0da8dc7d7b9e6d7bfdab3aee5b6d2d8383fdb7792c6ffd5b","assets/FindRecording-Be0_tfJh.js":"d5ffb0addc7d7d66aedd8d452ae7387a02482c55922a67c991861ac409a7ba77","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-xKc4Dn-D.js":"9f325d7202550a3bb7f304cc33f7f722b99d05d10ba3b46edde2612011b1ba80","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BBoR2vSU.js":"2fdc5b54c771da83cb98c496cc3ed1780e67d074bac2937f5a30fe68ed669f74","assets/ReadChecks-BgUGk5fX.js":"9717baaf0bde1e69a2cfb88834b8db8cd470e7369d055fb1051b0bb384facb3f","assets/ReadQueue-CPu_rc0W.js":"728c8fbdcbe86c627bcd5f47caf2a200075f4b1997b6989a3e7ecc28480fae8f","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-DcXQ4X7Q.js":"8c5cfe0d12fd8f3a469259cbf004bea4a960dc735625ec272e3ad0fc0eb16bee","assets/SelectRecording-BnxOT0PE.js":"e2e8e2c5d82316926eded0a89a753ec640461e9e978a7d6fc132f5f11b9f278e","assets/SheetStudy-BPR-HaGv.js":"1b22ae6e5d32ffc26fb668c48f1c3dcaeee9d3e7dc1135cf2a71d98c7e12770e","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CEdvbwQB.js":"ab076e3f99127c7ae7d7166c715accf1500261672d7265504b3cc6f1539e964d","assets/arrow-up-HtgDEWvi.js":"657937ec061d4f8a15b483838a85ba9ed4459c4eddc502939fcbc19320e9953f","assets/audio-JOLl5qb6.js":"e8e5ced812c83e1eda7127040054dd2d56932307040c177d4b9d5db1570d484a","assets/audition-C1Pj1Kzw.js":"145def746157afd6effcbb216c24e48d33ecefd418bbd34df302f8168b97612d","assets/backup-DuZQqlZw.js":"f808b4c24646291d985feec49ef435b4476fad430f0055c4e0ade90709fdf218","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-UeR5z2Yf.js":"8fd272783dbcb500e96946d008b908c8170cac434bc8920a1c19ee8a4435e110","assets/circle-check-AEoN3AnV.js":"edfec7202b594dcd50aa961c396dcd4777394d6c9cac681b2b860d562e19f2ee","assets/copy-DX5kO7Sa.js":"d10cebbbfea2df2944304f044f47d2ae8b8f2fef64c0b1cb86d2f2b302021efe","assets/external-link-B_imRiji.js":"49e3de06d17e968aa93d5faca6cb06af9e53d3e866e451fbedfbe903c60e7acb","assets/file-music-C96SCopZ.js":"6ff0877b96057507a1c42752420fd1f3e6b4a301830201599b90ba8822f65fc3","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CMgeLojK.js":"361b3c549c3eb41854315ee3a51cbd4526ad68c6c0b2eaa33e353824d08fdfa1","assets/finder-t072jv2J.js":"14538ac300622d3ed1cd3ce696fa03e27e0ea863501682eb6b241e614f686a99","assets/index-CUzcqug4.css":"9c6f2b27a313a98e8a145bdf1a15a0987511d473888a2f9c59987c168a3dfecd","assets/index-YGKRFPL-.js":"aa0e4147d9a752140e971962d06aaececf76293b10ad0fbf2e35aa9e973ec34d","assets/jsQR-BwrG_Egg.js":"31d75fa78616406f3f39a7aa072cea383d518a8f0034e00fd7af6a80d37d0511","assets/linkCandidates-B2U8HD54.js":"da0d0185e87c238d14748b6d5255bcbfdc8554b48d993bb5be24f23cb36badc8","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-aJMS3C-T.js":"6bb6fa0b0cc1e14e8a4343a930e7e61f70edef6d865c466559cd7f232fecb2a3","assets/pen-line-vyvuHbf5.js":"977f8926713556a33b0919201bf255d2636bd5f725caa3050feb84c421ab8acf","assets/printPage-tDhcsDcs.js":"d8d17a6ed31bee0f27f6960c9c035e9093ddf6bd536eb0e92a80cc30c372c851","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-B_7_PRty.js":"c20573a65c57401df764a8f47ee17ecad9f63adc76b401c58272ad5a6e730725","assets/repeat-2-DkPmnQ1I.js":"d1b86b940643e16de1f856423387430b7df717c75c234fc0c7363f8fb5d102ca","assets/scan-line-B-eQkitx.js":"8056a775c699978ddd6e95cae7097d869daa1fcb3724018b17aaa83e06e9519f","assets/zoom-out-DAQeh5Qq.js":"62c9fb9c4c2f303b6a627ebe4218959cf8be9545c2060ba2a4f473b161e91b54","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6157b8a1024884297c5055fe1e5f8bdfa0cd5d70eaf08863de51a293f012e56c","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
