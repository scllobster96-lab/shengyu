// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7d9a64138cac1c'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CnkYVAnf.js":"7ff186f315ae197137d3eaa3f8f0205ec683afe7656bdb185ce8207591a8c93b","assets/Catalog-DKp703W6.js":"153498804c857b380bf48fb9e1f53c261ba7861b76897c76ba7e7840249255d1","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Cb0g20aZ.js":"d6e9de2d510d05c9ed69a34abcea110b2322fe2b2ac924b8bb84b234fa59d739","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DNyK8a4f.js":"b1ee04309e7217f39d6e9f27b95a27da4f1ca8c8883dbd2e18c7e8aac402f863","assets/FindRecording-BJEn2okG.js":"69ce919244f56e5563f07f0fcde28f62d90ee051af5618980f433bd2fdf5abf8","assets/ImportDesk-CEZzUueY.js":"ce4dffd9ab41cd0cd08f337c35866fe1ae2b6a01e6d691061e63fc1455cedd9a","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-oVdV8i4g.js":"dc734986e98edf38ac406d87fd7ca55654da82df81d296b87910274547ef7728","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-Bp5DoBgF.js":"2c0f858844f5e2db858d429590fbb4a4eddab4127343de9c95f1ae761664a32c","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CU_EFJjV.js":"7e434e0b8389a2236a0e680344c43afdeb94edd1f20bda17bc671c81e7527ce9","assets/ReadChecks-D1o5dwA7.js":"89dd6265ba2361d723abbf2b253ed644377ef65d464284c2a0367b15f61a97cf","assets/ReadQueue-GIYJ83q8.js":"94abdeda94f3fc00ecd28d0a4d5b0c38c0224748bd386cfad8ae9cc111952c7d","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-DjjsXg_X.js":"3a2f2c8f7b1c7eaaf40ff052ba5ffc704310a0c31242e33ac57a7dd1703a05ac","assets/Sample-C3pB85LO.js":"6b48867265eaa3ec7337e365e5aea3d1ef4c273919fd647564029935a80fe5bd","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-CwFZuuUq.js":"0f4cd7a47f9931397c0f7185c5fa354be60fe2b4e2be47f2390a6cf4c376c1cf","assets/SheetStudy-28Wb5gnJ.js":"8169388c9462eb07b6e05811bd89ace9b3c5a482d4f6b87279db871d2106826d","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DMWgMxOH.js":"0828b04a3c23c10abab1b8c5fbd9c6bf56ac1497306e9c4ecc13eeaad45097da","assets/arrow-up-DU9hzpZp.js":"32e61d6f91297fb03a06666c2a7f85f8f53d17d4fd21789841c9579350e72f24","assets/audio-gB8gZmIU.js":"c1220f9ceb3a7b022146b57d90c4380e7e58a191e9491f579cc0e8919a8e5748","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-5WBf5qlP.js":"aef5a9884691f03df8cc8a791378739f489779949c188d1ec7f526fd136bdacb","assets/backup-DWt0Gftm.js":"299ad2977de8db514dbbfbf153bc22b843ef18e5564af4311bc988c107afb524","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-Bq-3iYsZ.js":"143b68abf85f230d11e8cc558c0a759a3ee6d7527d0a63cb632e6a3a33f495cd","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-BIgRe2jG.js":"d2243b95684789c26702507d31f36cabe46eca262cb87686d90120d5ac1a4bdb","assets/copy-D3vg4ewK.js":"e1c52177661752432954be512596af920893e6dc91f83be9ce8d5949094e857e","assets/external-link-CWn-bcS8.js":"5709b31f4db072bcd6962de469a48d2a16a5c86d82427ac56a9dd0061ce89bbe","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B4H19ZIj.js":"2cba8a18206bb1cd14e583440b3586e8caf27dcfa4e4625dc9a5d97f8bea64cb","assets/finder-Bo6gG736.js":"f3606bf71a33d265e345c62bcdfc5ef81486ee86b1adee60ec1e5c893a727967","assets/harmonyPlan-DMQfIK6j.js":"418ce76a01f0388bce31dadf9fe4072090210410731cee11367a0449d6ade039","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-DdNtcTwk.js":"b711f729672a88aa00cf7d48c6c959334596d39fa6d7afa07dda07d0837aaf21","assets/jsQR-BcO2JUzT.js":"5f51807c98e538167d8440655662ee34e2206f922044aca0fb9e38d65adc6097","assets/linkCandidates-CKWZSHNg.js":"7e530eb3026932e6e50121297f87fc6f7c4f3712801bcc179c5ae8c2b057d1d5","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-2z3nxYiG.js":"c36feed42d9a5cac7bcbe0ad15dd77006a90ac7b789d23b7e3772047fde98a43","assets/pen-line-BboR9Tw4.js":"09887c521114ac14c92ab7f9abf2e250d0140063ad7ed19db54a6632c68661a0","assets/portable-DOWybYEu.js":"660643bc770bd56cdeedcea19c18d196309c84edc58905647ad0870e81d292eb","assets/printPage-NRnMzy9-.js":"d624a9c783292e8e175201f3c98a84dfe5e78e0ca583470eecfc9ab146853dc0","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-D6VTITix.js":"c98de8c35dda621c0aa2d8003d3e64ace7219f765157859204704c76749492c3","assets/redo-2-DNgoDjp-.js":"faf8871fc47c4f75af5b101d3d78cef0ea65926544cafe1655d5ef7e43f21474","assets/repeat-2-mlF8SHNN.js":"55be5af7a0697b2e2a585d47c7c6c114aee0ec2759cd2d1c4125f87d363c66e9","assets/scan-line-BdnZ5hIp.js":"118a7a4b6c11fe3384407177526f5e9cf821ce5c5db7f64893e5a246af29a1be","assets/submissions-BSQkslsk.js":"3a0b7b97bb5e07236539cf48bf02c78fa23e0e5a1c8887d61fd1a2c8403a2571","assets/zoom-out-Dy6rJ57c.js":"52c23959dab87af3dca16c80990cd7b4a37267772687f35a1f24c9e09db67eb4","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"fa66ce6674c6cd3a76dc19720deefb54a89d2742338231f946a1bef9bb0eb63e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
