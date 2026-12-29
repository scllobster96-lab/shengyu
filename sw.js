// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'df95217080d3c9'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-ym2iscwy.js":"60662c833b35a86086ad9bcf86947081d194727943958bf59c82e822e693e601","assets/Catalog-DFFr3zWf.js":"858674b6f24cec97e2d5f3fc56fe16de29c6a7dff022aedf1c8697e6c9a1c8a5","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B5P_FYmM.js":"064dbaffad5b6d3f54e46ec6cb906f0217336480f9528c8878cbd1c9dfbae1c9","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BMbZfiDg.js":"f7688e689ac61a9cf2b5c8a5fff3c2c1d442466a1b283cf25b7a469a8c296f78","assets/FindRecording-WtjEEny1.js":"151efbbee50475c42ac728293b684801c9cbc67f6f8f1456ec92a3c3ab894edd","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DqoQBLmm.js":"bd80f6a92357179ad6d2a803f07871b2e6e4486c33eef851a3bf69d805cb2c62","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-ui3jMiQ1.js":"ff36622c114bd518a10756e1341774679edb601a98a9df42916bab61b094bf27","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DUUrqHBz.js":"b933bc6e5d146caaa9444e7ffffbdf7a82e12ce0918ce39a44ab0d5519deb534","assets/Materials-C22LXA6v.css":"e88f4621f166189399ac64e9790f7474e3aa3eca8de5d89171b7289aaba756c1","assets/Materials-CuTL4i0p.js":"2fc105ceffc78d1831426c2c49b04fa2068c8b9c154f7f0eeabfde007e704db1","assets/ReadChecks-D8SICzXv.js":"7d7e72e4b82e7552a47f58cc8b7657d18222cd70c98e66dec4a3288fe29329cd","assets/ReadQueue-CuEBu84g.js":"24397433aaef5e115d6ba4a722359a0b49cbd2c3d105fadddaa899604f2fba76","assets/Room-B0rEEVPN.js":"e7e2a2ae6a345b3296e408b7b7313421084e91214b5a72b4a18ba8c04a00aadf","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DYkBN-qR.js":"998f28a462acc85ef3e544bbc9c26cce6a1adcbd990953b5798bbc662ee3f463","assets/SelectRecording-hMjNLAaJ.js":"73e149f38376fd51e58aeb391b7366846b19e82a7a0198639c763fb2d1319ead","assets/SheetStudy-BGDJPdUH.js":"415c9dd638001e68578b0f169f8223e6898774b659554622e6cc57c2eb0787f8","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BQW7LKqg.js":"451dd8cf2b2bca374be7939a536dde28a3a7cf8887e1268e7a5496235886f19b","assets/arrow-up-C9TLs4_d.js":"653ea6e6e916b292209c80d3eb96324a9e40cbbaa8f1ebd92beb97e6d8640bbb","assets/audio-CImMPSY0.js":"584bf34090db553993d18ef200ec282faa8dd88e53b545e98eca8667c099d3f3","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-B81usOTv.js":"894f9af922994874679e7632521578923708c4d59cc7bb7e5b3b99b474c841aa","assets/backup-CF1l9DbZ.js":"854e9843c25693fb8c334922acfdf050d1bd2d78fa055f417c92eb2e423ecb66","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-QCul4BmK.js":"4fd8dbb581b9430df3f7c19cf6684898d6edf70cfccc29ff31291132cd860303","assets/circle-check-BWNn3ZLF.js":"daf7c45cf28273fef79dc1002f0406e1cc68990e0c3238123568dc767c68c104","assets/copy-MTtn_v2U.js":"e97896eb351394ab2177c824deb8ff14bd84673cc0b09e07ae1cc3063858cbf9","assets/external-link-CqmMLdp5.js":"5cb0d01b6b2bb6e17fdd3d6360b048aa1c721f8e4822284b5b114a653ad5e7ee","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BVnl2heb.js":"8f5b5af68c7413baff4a6b9151c2207f015d1a86db4f6858445fbacca5436060","assets/finder-CUtxUjtP.js":"e9ed742b449999e750246803d8d9e7940cb241b69ea1a871ac262e84ef19265a","assets/harmonyPlan-Bpd9kt6s.js":"28ff611a4620d185c277f109e84e763b74718fa28335da44d23011ad56108b37","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-DmkZD-G3.js":"02f03f2abc845b6cf7e04f910990e37e16cb655cea738013f71f78822d49be4f","assets/jsQR-BgsH8MB6.js":"d299145674d5210189f9d9dc9a380d522accf15f45c4af943d76da4b7e4e49a8","assets/linkCandidates-CtSv6e3k.js":"c19382501df39c0645712ea0de4d951ddba8b5b7a0c26c568c81854b6cd254bf","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CNkOFs5a.js":"a537a9f0f243a2bf925150a6a7f728f25a4c0433658492af11864416aa0363b1","assets/pairing-ZHm_1_6a.js":"e52a2a49ff492bcd6ec7ffd8a5de08b8f841c5fc47e3d8d460129282ccc9a176","assets/pen-line-C2ZOCXTl.js":"7213721b8d41f9c4f2c60c0a3d06534cd9c024e889662747daa4c20516660be3","assets/portable-DiFGa7uw.js":"a07f23ad3a0a71eb4f76d208f0bf4972f34eefcdea23c4b221daedca696167b0","assets/printPage-CSjDf_Gu.js":"9a8211f2f5d9704f472ee882669f3b73857b47875592f317113ce203c078e714","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Bau99uX4.js":"fad6c467ac40a3334adf05089e3b776eb122f7a155dd0b27636e110a6977211f","assets/redo-2-BwIAcmeb.js":"039ef62e87cd4c6a7b9e350a703c332ce5112049e6a808112a61e4fc017733e5","assets/repeat-2-DhOKcT0f.js":"2ef0521a686a3042d66a933b2e88100618c9ca1584a17cf8d2acc438ded9ef8e","assets/scan-line-CmFejYfP.js":"6e196b442b1b442ef0cca43d2ecbdf057f1e0a6b49b40f65a07500cd3456c00d","assets/submissions-PN2VMvSJ.js":"09446e3920f8897c1157e3d7f3d15c9a4283ffeadab53faab64d02c8271e8d50","assets/zoom-out-Ctlua9_E.js":"c65e7973ce083e2375f37c69cdc4c4d54af38eb4261acb5a46392e5db13da98d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6e14b9cfd8f3907e12920c87152e3acbabcf69951600a73678a3a4033a490f1e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
