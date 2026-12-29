// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'829c3604548e12'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DdJ0VPX0.js":"e8925c3ce2bc90e9e2120f2aa73119b8d5a4921eefedde8b35fe1bc25444bee4","assets/Catalog-B_6c-DM1.js":"e870c6b51fc13b21c9edea23812607db350cddce4206469679aa97dc44fec7d2","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DXVNXQly.js":"53af10a2ee56bec4f15109df762ad94a8188804de434c5f90d055e832d0cd9d7","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Dmopeqmn.js":"73350032f6b9dbbf4974f3049fd1ddc7767ae600710c3dc7d2ea3bc53ae3fcc4","assets/FindRecording-CbOVRk_E.js":"6d40fe17fa28e5f3c96af42187a6a16af76429f6abffdbf87f297599a5687cff","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-krzJ6HXw.js":"4f322dab30cf9a5b8fa36cbd7d5b4b01be0d92bf1038c31bfbf7ba37b7bc59e5","assets/Library-DLthh3Jc.js":"4cd3f966ff2e44ded0b83b2c4b256b2a02e1d34b3b14778c1d3ee6587a334fde","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-CI4n-vrJ.js":"8e828e04ab9d412ca8afe6e1ad3517fe7cbc6b173fd0f5f069a1cccb51a551e3","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CjaTlald.js":"ddbb745af9672e4c2bd6968dd6318739fa71f81836f4b0860ed14154924e1969","assets/ReadChecks-l92OUMdX.js":"59dddcf1e42787682b549cc106d11e90a758bd0c633af74a1cbaf3cef8f63164","assets/ReadQueue-CLsNga9m.js":"1b6f89a89337069694a5935611b6b1fde082095156f42d1c8a2d120c8bf279e2","assets/Room-B8wW3udX.css":"09d0bdc5d9458b930b9dc14a80cb28fef05f50b5c2bfe8eb00386391a589d40f","assets/Room-BED9XBqu.js":"d29e3e10719958378d3bda652744d6796567f51fb34c1f7346b5825b233d7cd3","assets/Sample-B-K0qG_k.js":"f5a2d2cb4da3218b3c163e3e8ecb60a50c7e021a62d204d588df02c50cd85255","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-BVeYWhIr.js":"bed7a2000aa626183c5137c2ddff3234667d9fe7cbfee141cd93a35989f822fd","assets/SheetStudy-CeNRdRUv.js":"24ed9a79567abc376e82bf32bdd06f0486f2c2dbe744c4b6f451c54105f6c5c9","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C4a-z_94.js":"66593aec557e651e8afab18df1d323ef9a2ef4519a871c0dd8c1d9da958bf9f7","assets/arrow-up-D2nUI5n_.js":"4a9224593e29c7b216a71c01571b0d3171986dcb3655606a93aa98b19a34b8cd","assets/audio-scslDbpR.js":"fe5e4a37b7541d0be8f39c929c31d06e46318df7ecb77d899566b2a679c3b5f6","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-9sq-eUGa.js":"e143db70465cddeac7f66a4eed43f6bffdf914b0c0c5a5c1ecc2359d6af203a9","assets/backup-Cb_eFV9E.js":"a96172b6e1d6d4a573d400e80aba04733cd10dc01a93ab1f13cc8c0482dc7ddd","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-uTjkOZtq.js":"dd66e02559273295cc0feff8c28e042bb729dd7e68fcf469434ae6eab6c228e7","assets/circle-check-DOU4dLvu.js":"ba473d0aecb0cfc281597f344557c74dd016a66147b5d2b83fd5cf8a89b103d9","assets/copy-Ce7Cw5ny.js":"e93bf37dddf80aa6189a98ccfc818be94f9f0bdf3636e73e09e442d3c446ce87","assets/external-link-C4GSEiaV.js":"390052a2fd8c4ddf8de15df7a2d3cf4163529db65c59f1d1e5098235de3250fc","assets/finder-2BEbd5q0.js":"2bfc1af212eb7b08ddda7d2fa467dd2415d3717c4354ea092ec5ceb837620ef6","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BLcw6CaS.js":"c12417ce0fb5a311f5d2535c3489f928e0e1c78758385857e3ecbf38a3d5f42e","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-D8aJIceX.js":"61c0322947a577af1e3078c571df5e0889a92106a01f75d5d8b5b6bc2c48ade8","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-D22idMOR.js":"838ea684dea6ca305bde970798fd811ce5210268ae0af5122f5e4addd245aa5f","assets/jsQR-7lG0FON-.js":"37c0aad70310b35d062ddde873a9761c0c935079a326b45568a3d785b803d113","assets/linkCandidates-DmVT0jFu.js":"c5e819a14b7e64a331921287e54a34f1075cb8eaa91d5ce54d85ee5b67572bf6","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DXZ5JnCR.js":"3f0d358af83f4fa09d06ff320462cc0f9986fb3bd9ac4dc01ed4b7688645fd27","assets/pairing--PuFKygm.js":"8776415f1d6d0874392d55f592186e06d725d5caf7fc39a1efbd9b37d4fd1e54","assets/pen-line-DklmGxv1.js":"5a1ac8ff5659c6fbc8397b26b745292a4bf63150a4d8a91f79e4696560d4c684","assets/portable-Co_8yhmv.js":"ac3dbec6d4e5f229c462e9125f36a70cf92fc3f69502cf40a5c2d8775c9d0343","assets/printPage-CQEI_Vln.js":"5d14c90c7128eb055a3af7027aab595a346af6633b1c9d40ae31926106d6628e","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BLBga2_a.js":"19d3559d9837d9247123096fda853d78c45e47ff312fd65494b541f9c23d8f22","assets/redo-2-Itjx6XVD.js":"811a3a22a78a082f0337550bc886779a625bac97854eefc9ef6f0efcdd1e7432","assets/repeat-2-BLehy_IL.js":"ef51d7b38e760d0bb352035be169be81be22b1c3191f6ae8a0423f0b8929ce6a","assets/scan-line-BuyUqomo.js":"249bf1b6e0710e0ec994475b1153033531d8791e61d227f20dd91f6f200c7d4c","assets/submissions-BgtKnkid.js":"302554c36df913aa117b8c01681af9c8d18f9a48707bdd04ee4cc833465b6c83","assets/zoom-out-BuS3p3Qa.js":"5ecc2b3d6570567f97194d6b9ab3e9aebc6e9795126168d4bf156fd8ed47f498","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5d60d3ee3f7bea9b17f83d9688cf21af5c98f62438d603bdc6e1339b2c148f27","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
