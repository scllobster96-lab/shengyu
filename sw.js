// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'88e75de73e0f2b'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D8zGPJqA.js":"facecebd698ee1cc804d1bc4564686582b5cd8546a03bafb7a018ab555179341","assets/Catalog-DUQVg06J.js":"73ead047cd02c440a41cb174224cedd24c7bd7122ca9dc335dfafbf00911a33e","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B5TfElhZ.js":"6614c77ee5c0fdcae8aa4c524d733c17333d774a15f1eea05ee4665ee94b0513","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Lo_tlFoq.js":"78c16c6873951572077fe9389bd23ab17042d38c65c2ad0f24d80e20a2249cde","assets/FindRecording-pEFp3LR1.js":"04328b17f862ad32d142afca30c5b03d4985e299218859e312bed915f39a61f0","assets/ImportDesk-CFIrhztQ.js":"a3cb445731996ae0224fa5c4d69d4924c61689ff3b737728c35d6174bb41f041","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-BYTYNLPO.js":"d0f8e84a28567ecf805d5f3276dd5805cf23033aa2d6b994f132ebaf7f58920c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-D58gQLTx.js":"bc5af9d39a66610c4146003eebdc034d028628a1fb2a9a1beade707266073984","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-BnD6NEc7.js":"85a7a0e96a6196101a5fd6e14d7da2037aebcb7eb198373d8f68d5549bbab341","assets/ReadChecks-M2IBoNyC.js":"f239073a896a53d7db937551cc9a9fe63c282f951a94a20773b39da66e1f0eed","assets/ReadQueue--8A-2nJ5.js":"b6141336c87a0327ce76d854fe5430ae4bcfc8c6b4b095c6afcb2446f833388d","assets/Room-B8wW3udX.css":"09d0bdc5d9458b930b9dc14a80cb28fef05f50b5c2bfe8eb00386391a589d40f","assets/Room-DEcrn-09.js":"d54861b9c00d6ded67b7db8629e260b9480644c2ccbb7dff9b527d8cd70c6d0b","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-LmVzDO_-.js":"baa505f8247a732471da06e2d14e57cd5089185460d4152073e8565a34f7db9f","assets/SelectRecording-CUSZfHNs.js":"910eff67344a39813d0c4926041cf1c9a2588dff45e20bb1edb7ced9fa52ce49","assets/SheetStudy-DYr6WYHV.js":"47b8d1dfd83ebc50375b32db3c42895d4d9fc764de325ea3bac0bf3da466971b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CO6I-RZG.js":"109e4316a8221e2ac47b420a85f6090a11ea3f11e32f2f88dea6edb3f2e86027","assets/arrow-up-DGq5USrh.js":"aa81f0992cd44a8c259fcc25ab2b3da22823e767e0a89652b2e0b0c43ca0c011","assets/audio-BTO1s-Eu.js":"8eac6766dec1ad63c8a64ed19a94cf5037e1043bacbbb4ba1ac81cb56fc97fdd","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DD1MB9Jg.js":"263de940b03e6685ffa99838ccd48ba4ba7ff005aa13f907dd7c989348907d38","assets/backup-CZKd_V-I.js":"0b8f45f92055d52c0338cbd4475882f7ccdcd01748e38f441325eef5a6490f9c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BBinB6HZ.js":"c277736ac07f5dcff212b629146b04bc23a8edaef351fc3d14aa340485781d72","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-wfvk69lN.js":"e63f75f339b9e5e0616858c20e2d713a966c2b119ced00701b58669af1d05811","assets/copy-pp3edxO6.js":"c6f47c91aac4fb44cd32b37680bf5e483093e3060a8713d4c5f666e92b95ae60","assets/external-link-BeWaJJM3.js":"d837aa98a6e2920d4fd71031e89aff4099e8fc798d136e7fd720e23a061578a8","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BJXDp6S7.js":"975e372cd1e6f8237394bd7bc6deeeda4523a1069ec3f7b139d6c1a5d6a95adb","assets/finder-D0ipa0cJ.js":"99d29909e92c9f7e239c8837e5590373f8cdfad54db62ed8173f517680adceec","assets/harmonyPlan-B61QK5F5.js":"f21333903e0be4b5e1abf569c6ee334639ea25e13725a01c86f3123f052deec6","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-CKGZfL-0.js":"3dd82b83cf5adbcf7f0f322aeb581bcd0a4cac02b37b08722fcadbda68794875","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-Bb2ZEAt4.js":"49d44867db771e6ae0bde552c2f985f897da02f7ce6d007f5a0b7b6909844612","assets/linkCandidates-tMRgwywL.js":"821fc1bb505daa49d25190e1a3d8428effb11912139044685a069f7f83a1057f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BSLeAlF4.js":"54e73e5d572ce3bf70efb9843673976546e23febd175e785abc3d0cd5a5cd66f","assets/pairing-DES-Puqt.js":"9b677ba44bfb14b91b323bc4cd74c3eab115703f09b5748bf40adc0bc3bd0a4f","assets/pen-line-BYuDZwCg.js":"60cd8547d28572ea0f699eb6260f65bda4818c3a5867b8fd9229798cd2fc2b6b","assets/portable-Ct1SbxMk.js":"d77eb6b28487a2433533f61dc29786eae134cde57ef4b65521b568bd09a6f87a","assets/printPage-C1AFK2US.js":"a62a98325fe153383ed7c484c7a2b71a453789acc558cf7a251176cca65598bb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-mrkAn8qn.js":"32d3e1b2eaaca775357feccef136d61e22173e9d76b2a08a081cbe346feef546","assets/redo-2-DnW_bAd2.js":"937a96b21904db67ac5577da502844616696feb85b0a30802ae1eb712683b7c8","assets/repeat-2-a15_2g9y.js":"ab599fb35170b4cbbdb7d50eff2a90b80d0fb0b47133c621e331dc2e946e4855","assets/scan-line-CkJBrMGC.js":"1517176a3ea27e8966ec4bd92b767301be1c679d2629aefeb04ba0373f821cfb","assets/submissions-xuzFMKYo.js":"5e0d62b0981e2799db01883236c4a3fc3a347ce8602b99749358bedcea3e9aa4","assets/zoom-out-CY-W9qgD.js":"874fd8a52617e2df60555f5605e585ee665d5a681c5f1d75c935f089e7347165","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"63ba0921cb3c956981ff5a62eb690e7190be3e6461332ed7d9d4c67d6967a302","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
