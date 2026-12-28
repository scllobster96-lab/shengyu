// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0831f0692aee40'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Df-Hz3zr.js":"8cc3555f525147f09c03f9244a5f45c6305bf50fe4b5b4ad3e0374a10364ea04","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-PyLsN8G-.js":"c963d7b445be87f44af70fc4accaa8cdd3470d48489dfea22988a9c1eb0c9479","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-Oeb1dv7n.js":"df70237ee4cf79eabb5750710003f5904c365610e4dec5ac71578e82a4103b39","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BsPvQXfo.js":"1bf8be009b7c306ef36c43ef6911f81149cbb666aa6153e4eb41ca878e5d38b8","assets/FindRecording-CwY9ap5w.js":"934b5f6ece3f15bfecdec248070d2bb3e443209297d153090b07171411c97ae5","assets/ImportDesk-BzEVjEbP.js":"02ebfe7c6206d2e0a27e4e53667929bc07e7848e16d5521909d52ab2cebe67ed","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-jq8LQ7bG.js":"3345a356833d752536d0799e4ab903c4f146d8d0f0516530743c550cf4085eaf","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DQU0lZE0.js":"d9ba2a92f8c624ff0ed195048369b1c40ed0e3e278dfe6afd2a7945389b76888","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CRotBem2.js":"26e9b895edfc324f872dceec5f8dd045aa448fa33d969afbe0b769c9184fc15a","assets/ReadChecks-HPyX-XQQ.js":"10b1d77f7507ea7026a83d85888018716827d7d5db648946fb11deebfaada200","assets/ReadQueue-Dr-f8q3d.js":"47af2fc3a99c6296d478960cc38fc22bc9a47372f286c978ad3aa9dcd2411c41","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-CyilsNDP.js":"6b774414dd3f3d70585b2ebba9e094f82257c12bd8346449b53029b486cd952b","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DPNsia8B.js":"61b28494fb549b1ec058b1656731e186517a9e6f40043bb93d5a8a09acc8dd01","assets/SelectRecording-BlGEXHwh.js":"f71bdc6a980b41730b02bb324abf2da2a70da4888eb8a10505606bb92e4fd6c8","assets/SheetStudy-6IJERp68.js":"d24c6f5d718b7325873959f7474a9df952bcf6d48fb105ca4a49108ef6cd64b3","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BB6Jq2pM.js":"b4deb28bddae2084a70059a10038681c53a5555ac03e3790d6ae0cc509af16e5","assets/arrow-up-CqUR8R8B.js":"be34b0f820e845eaec3db03083bfe838214207bc1bdf123dd5021764914b6484","assets/audio-BTBAugPd.js":"2b23370f8c49431b6616cd73ebf8dea7a10f8c6d83a95ebbb3f6781965f0d798","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DyP438_z.js":"048c2970a111f26631885198f723bb200d1ca6137298f7bdb3b636aeac393498","assets/backup-hEirQk1j.js":"168b62def44f86b1b033e15dba6f41a15efa44e25cd60244457048c9710fe535","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-Bug5qyVU.js":"4bb1238245e88df06a439a80fc17e73d9dcb381ae016d9c28463059c6261ca2e","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-BV7sNF14.js":"f58a1bfc65a1a41185deeb46df77072eea37634a8fbf2cf1570cad914ad4739c","assets/copy-DxlyTMHJ.js":"57f0330bb37529751564d785266898a497e3931add89c917a0dc91c3760e9d23","assets/external-link-zo_rhrDm.js":"115b46adfc26e41efdcdfa446486e8a7a2666f0eb9b2de979ba3c43a18f4a9c4","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-D3HbiheN.js":"57bc9cde2a94c76297fa00d8711bfb3697d9a2efbfe21bf1042ffd62946dad8a","assets/finder-D_PjzR9x.js":"a85102fc4f3249275622d5575f8d0cade4eb8800de8ed8de520c85585b691a49","assets/harmonyPlan-AfwBtrya.js":"5c29a68c3ea82f9117abfa5a691f47f252198d8d29d562793bbbbb79e8775d50","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-S7TFdoMO.js":"42f465603f90cb44caa7e97e0515caf592ce5ded36da59bb284c4e9547c61568","assets/jsQR-rQ22aHt-.js":"7a12e4f8f04830fee7fb55540076a1ef98f7dd2d6ac70ea1ac1854b7803a01d7","assets/linkCandidates-CaDq_VjD.js":"139a5ba0c07626026ab9594f93a5edb843a859d074251b85eaa639c05a8e2aa3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D3bvixOv.js":"45b8ee7baa7662da04ea83c6efa915446e9378bd52c114f201a39e139694ee99","assets/pen-line-BBUyMd-S.js":"a73604f4d899bae086ade4dfad3ecf91023d93ddb79e7abef36efe1f77b87521","assets/portable-COoLIe6y.js":"f1cacf758faa98cfca5c01e82e0883d7adfa4c07fa6fda863776fcb041a9233d","assets/printPage-D5ypLSOD.js":"88183dadcaa1283ac3f4273e9652934f2ae480846ca5648d53c846ceb9fa82ae","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-D3-iFXqD.js":"cb4025739562cb3783c2ff5bde7b0f73aed96194a4655ea6ea9f7ce9f25f403a","assets/redo-2-DWwzguYz.js":"1490fc403d31f62b6bb77661b425ed1d9b3d8708526120c0b06da991553546e5","assets/repeat-2-0kSB2_gu.js":"1b1bbc803eb67cd2014dd93891d220d9afef4bfba5f8bda7f0babccdfec74e48","assets/scan-line-D2kid_Ia.js":"3c7bb34c9f577d175b93767b954a1379e2fbd1a28a6d63621fb4ced447887bb2","assets/submissions-BFbw5FZN.js":"d3ce39e711d5b40195bc493752c5b3f7f75c37cddb031383a88a3e2a5c6b8292","assets/zoom-out-IZVIZWAa.js":"176619edf59306c6aa39a9a0c98e437025c71a4802430856aabf8f352c9313fc","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c038d21e9c80ec1176287531bdccdf413dd51a77229d42ca45bf9c898569503d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
