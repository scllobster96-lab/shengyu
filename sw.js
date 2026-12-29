// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'c78a6915e353ce'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-XHSaIylT.js":"ec8ac022fcd5c770f30809bb55691d55e60283474a5912545c14e609c2d72367","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-TdiWY2VX.js":"cf12d13081bee35e7a2a01fd793a776c5e68f29c78aff213c2087ecc9d9d8251","assets/EarCards-C0JKhtlZ.js":"da2dbe84f06c317f137f5e0a9bab90a3442a4470364e317ab4bcac939a1bbd53","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CKzFEZPq.js":"ebed8df64be534356df2c2ed6cfc5a1706874b2369a95d88429b076d53fd339f","assets/FindRecording-Bf_gotcF.js":"f23a059928d4c2f4f1a9285ee61329ae37a1fa316dd301a3d2f948c050df0402","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DEzIDpL3.js":"3f3ead0cbb1f98a9efbd1df3f78d35ca4501ca101ddecce5f6a42cf785a7dc0e","assets/Library-DIJ1zOvi.js":"8898fe507535c79cccf5a3c0f76c02bf2177f1d3d2b2730579b55047fef5670f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-B78R4IuJ.js":"adda675936892daac842a4df4e9474ab825f36adb956acb30a49d26c954f01e2","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CBHgE9HS.js":"fc8e9162b3af47203166a97769117af0dd9b80b4b6a2f27af9275cd4ad7dbd7e","assets/ReadChecks-BvgyWM8a.js":"9323dc2fa9ac4dd79e215eb23d805af588548ae5449464a0326a5b59a2c4f030","assets/ReadQueue-BRQZMmcX.js":"5abd216dcfcb0438736b9f4b996288c6a7d03781ccec0474b4cfbf85c0fc0720","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-LFKlKcj4.js":"8909e069d3186f366c1373a8fd904c515946deabc9dc849ef9418e456fa8a70c","assets/Sample-CQ6jRh-j.js":"e61fae6aa18ebb52dd5e569ee5e3091c111b576a6c1eefe6bed01c4efbb85dd6","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-Be-DB7ps.js":"e1ca48f0c06ca586ff86faa1fbed47f7c93a7ccd1afe6f27a7ece394af849f0d","assets/SheetStudy-CJWk5epI.js":"b54804de19ff803a877b1bd397ff5c8e3db9ef8fc6637ad3e34ec0ade2fdd6c1","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BTzwsvdp.js":"4c197ba12186b3d037963dcf8e707fac995c76edd1f909339883e5d40692f322","assets/arrow-up-Bb_fMOV-.js":"63067e50ec2fae4e32881ce7cfd5320d477a16d6e1c032691492ffd0cad40412","assets/audio-CWMzhOUR.js":"0605e4da5645090c1dc6f49f60a972b0fba8e74073f749faf9ad96423339c2a1","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DZDnHTkr.js":"693ffbcf1d4c13c196116886409186284c41cfcee6d685f3a095edb67fecb0e5","assets/backup-B1oDxhvV.js":"b2f262b15061e1fd1e24f3057aa4a4bc76de7f8aff4479d2d86ea756d32ba514","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DbsSHu4_.js":"7377aa7d8f1f0246e97898c4916f2550bd3a99a7e0d199d2800604b41eecfde4","assets/circle-check-08pVtX4T.js":"378190a90e0776ce29339fed09428482f37e456dbc1b58be8ed22041c224ba9e","assets/copy-GwBOa6zu.js":"9e436e9534a69a320e4699cb07647a072e1618ff3a57f1cb265f9f72f0baf156","assets/external-link-BNo8ZK9_.js":"32b09d83c14a49b5e92484012c4a611dfc0472ec71db93060b35db070892900b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CZrrnZf1.js":"9dc3af87caef9625428a58d9db182cbd7e65bd3c44e56d48c6b49d876a724aab","assets/finder-DAKj83lr.js":"9034883e4a591db024a50bb3366806a66b318cb954d3ade728727d611353ed5c","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-D_4mvCk_.js":"e42e617f1e9b7be4667361a9fcb8b9f39a85ee56f8ba08c8fbf2409f6458eb5e","assets/index-2jhFjEa8.js":"758c216cb801cf0717e23b3977d7c674f2d2c05ae7246aff48552afe01491400","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-By8H0E8v.js":"ab42644e816004c430c82bdaf17f8d6433418cf3ba275aeaacd256d7da049602","assets/linkCandidates-DgJMYqup.js":"1b7f0f3297a886f99c3ccb006d56556336c01cc350e0899f3887a985086d8b6a","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-I5U1qf6c.js":"07cccf088ef5a8aac05e78343e50e795aa70f8da9eee93229636aeea6197aedf","assets/pairing-DU-zlVbs.js":"fed29c33bc8e875bb0053d546f3c86e2f1d32f95ec74605b5396f31c3314d75a","assets/pen-line-VbvN2Nya.js":"c496e4968971fc10b1bd5b57d595ffcc966152f3c3afb19c164116fa1223dc06","assets/portable-C1y2m8hV.js":"a81b404946fd0950f53d0494afcfd63e98e52589c602247150f6c6bdee856699","assets/printPage-C0lAgJPW.js":"995282ae45467fddcbbf7a6e949e8cc19f1a0c38e7b1697354e122473351bf6a","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Bbnfc9QE.js":"927344e600ebd1487f184bac780bcfb87ce0af869e7e3ae3613f141a3e17a763","assets/redo-2-Qs7n8Z4v.js":"da93bbf0600427ce06f0039e662dae0f00cb2ace1a76f334a62e6c86e75ee7fe","assets/repeat-2-4fv7WMJm.js":"43a2fafb7e1451da68d6e9c4870e32c7f7932dddd21d33106bad4f65af4dbada","assets/scan-line-Nu-abW99.js":"3e791b2476687629d273915a88aebfc0d654790bda5594cae601bab25597ab3e","assets/submissions-GZKuDK9x.js":"5f8a25d4aa72ddc1bc7d468f7c31a790e6a78da2eb680b6521422dc5f1dff45f","assets/zoom-out-75hq_8Yn.js":"6c5cdf5cd57126fda13e6bc50b308efdf6be9bf14ce2248d89b49242dd975da9","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"197f24b9ede4ea5d10a53f180f062070e9bf4ac4e4710c197412ad4cb4ef06b3","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
