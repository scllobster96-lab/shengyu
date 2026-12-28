// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2a661cea68c3cf'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cbl8x7TN.js":"24f39f4d9e8e8ffe16a816c0c6bb5ebbedbe2c2bb168b6d21fbe9a821156d3bb","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-MDp1vk0s.js":"cd0c02506ef5d5faf34cad6fb1beb98f2c54e5223d44634a37cce5e6b2ca1a94","assets/EarCards-BTLcBt1j.js":"1b0e16f4eb7afe4e01643b6169003369d5c938d583207b30f7dddf13d396c638","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Djj-NuK-.js":"09219632bcfcb32392db18bfef679a1220cb2bfe56f44d137c45e6d6ecd74e55","assets/FindRecording-qfwWOu0d.js":"0f223e07af691f16f124fa6cf59f69d4f1484f84328809726f959aca8ef73eab","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DwaoYiFB.js":"489a3cc09a33a89522da08e7a3fc8909fdccedbb3f5214a2d74ce5a76002f142","assets/Library-D0v7sw_F.js":"5774155d37cf8ee8cd6f8238b1974d4e7aaa5ac420fd2f5a96755eec208e4f71","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DFlccxbZ.js":"6077ccc1aa8944f3f243ab1e922147e97a986e54809eaefefaf934105646f996","assets/Materials-B1lpVNYd.js":"5a221f0e279590595e2557a0cd6984e85143994d8c6aeda3fc9b4c245582a1fc","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-ByO0Ftla.js":"1619daf75403df1f43030840af5da35d703897e1a065320396bc7760f60cd9c0","assets/ReadQueue-C-bZLTS2.js":"bb0f6889660e501a5e852c81c151d3fc53a93989f1272fa2a8474c1dbf2cd184","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-D1M0zu0i.js":"4dc94cfb378b87d3fef28807a7b99ba555d657525cc0a76591a82e4deeb9eda1","assets/Sample-CInnudGa.js":"61dbddcdb906fab03fe8064620eb77388b85884ecacb1fbc93a13d5bb01fab33","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-Dsrg9qst.js":"01588dbaa317c470fea07db7ba55b123cbd51cf9bf9cf99ffb3235c7b5fbf3e4","assets/SheetStudy-BmyGgPXq.js":"969d537d5c0411a8d043b6b69d078a6a13cf6d966067f87156b18531091b465d","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CuI6sQBU.js":"871557c78ae8c7df865e5a7d0821a4fda7fdf65208722be48f57a21dc62bd9a9","assets/arrow-up-h2G-b5Wk.js":"85d74fa7164f06e201466761b0ddb89e73784dc0b03ea40ba93a71bb9cada0b4","assets/audio-s-O9_ABC.js":"f622dd920892c87fbb3243317afccc589ea8d74d721e825262c7936c1c5dd391","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BQkMbKf9.js":"89e27b23a3be818eb253d9fd3c0e6b8dcab037d432ebe1a1cade88d8b1237a79","assets/backup-B6nwdUio.js":"f72bb6919fc8d4af84b225d55dfc51f86eac60ff78f2c036a9f65f6761b52dba","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-D4fJNe9k.js":"ec21d9b9fdbb2c11bdfd06fa946723f3011251c375b832c4d35d6a67bf97b34a","assets/circle-check-Cgt5oLld.js":"33086ee34c33f97f99a1720c00830ae9b9ed48b600cb294e090aafa8cabf9afc","assets/copy-0RZSDimc.js":"cda0b6c6147ddfa5b450c9cfd6e9cda67407dffe001682bb25021a22306e7593","assets/external-link-DqzxOdha.js":"404b7e808de1620cd26e2a1b220d6ac079c1c1b4ec352d07be32e6463a28cd42","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B_OLcm_b.js":"dc79675444483b6c8df0510eb2c46a5c73931817cf0257c9a5cb892176a2b872","assets/finder-Bi2qDsJw.js":"83fcd355a14b4ecd08da9eee8e0df491d2c3736195a400be0dd28a4f386f2e2c","assets/harmonyPlan-DGH0tYYp.js":"a7633cfd8735320aada3660eda0818adc6c7078ccf209c38a99c62a71dc358bc","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-BWcM1g9I.js":"672dac85682ba073d7f0f695054bd802d81a30fa5cfb94d6fa663b802efc1bf5","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-CV3rWP4B.js":"143705b8972741596f4d45d51336c59322f6219b93886fa19be5c7090998d2dd","assets/linkCandidates-B6P4ankQ.js":"eaed29065b5cc2d5962ac20141ace27972b460d8006ad60392d804cb7ed97151","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CzxzL3Zd.js":"3dc84e4442df932f4fefef8037e6cab804f7d8331b62ba58b9a02667ae71db55","assets/pen-line-DEnk_USi.js":"136a8563ea2ffaf28ace1dde578c56277b90c3da0ea6690b5795d5b39b23cf4b","assets/portable-B-K2bvNS.js":"ac5e64f8621c0d9b020f2c296f289cec36b1d060030fc7734e80a95ebce11759","assets/printPage-CG15bp8q.js":"05209c9f4581fff6442c8ad70bffa901ca82daa9c45e156f8e5b5fbb51ebe0be","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-ggd7SmQi.js":"2ba69cf23bf86597dce0ae6db52b8513bb04da48f1da9b4889ef487fdd69e1db","assets/redo-2-DtGgl4GC.js":"8270494f2d35b9ad53bb8c623ba785891c932e664158c1a33a7f6008bd11326a","assets/repeat-2-CUMKhPNA.js":"69aa0027b2cad8f5f788604dfba0e26ceee52cc2d21bbea044a7778a0f6dfbc6","assets/scan-line-CYkjfcix.js":"2d4fff7679b483bbd13b6350c7b15835127bee22635686bf71f0130c30a9fdc7","assets/submissions-CcA95adv.js":"bfde09791758e402b5f51a9e40192c211707f22a6eb10ec0ea50188fa508d115","assets/zoom-out-BqoZkxrs.js":"9c3b3f14db46a121e07d759ab0d01e6e8438f71411560bf50e00f3c172c30bb1","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"39a57069f36312a7c1ecdd67e90f36a5129a9dbae2bfad6320e76f6224cb6f51","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
