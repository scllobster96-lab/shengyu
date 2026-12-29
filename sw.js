// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3675a8a56e991f'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BMGLefDR.js":"23f75da4b0fc632dcbc9b5e336a66b991a84d6156b22d6c7a2c7a5c7c800896d","assets/Catalog-CjaOCgBB.js":"bac0126ea27d714dcff7bd23004175e953fd8f6c00bf79e74eae3b7c6fc0b2b5","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BbcoT_6y.js":"64798ec9b2c5012fa62359c764e859fc58b77cacad7ff75f040b5142b1d778e7","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CzcjX8LT.js":"9368ea5269644250842b88447d1c83725cf8d1043c0a19842664b9e914f7b8bb","assets/FindRecording-CJB0ukyQ.js":"494bb98f31f10a01c5d847d20988672dce7ba78f1e85a5fb435b3aed8009c67e","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DYCQCXh-.js":"1e5d3f496716f9e255ab56823680f9859df00883b6a2439c96431387f55d6aa5","assets/Library-B89yFVVK.js":"51cce4a5dfa17205923a46aff23eb8a61a1e5e7d77c49044d74a99defab96372","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B3kJMPrG.js":"b94ac33c86cd2f0774c4800dca9fbf4131c2a8ac5e83205187d897d76ccc9127","assets/Manager-CpG8RKD7.css":"eec14242366fdc0b3590f6dcf14312a0eae067dbcad9a54b0bb93ae9509eb946","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-Dh02njho.js":"c07f40f70d73263d4837e80630809b3fdbe7cbec1e1947101e41d18ce4b47220","assets/ReadChecks-Dmabpgix.js":"0be185028c128fa46cfa760488e63004cedd3ff5d64f126b6d5d8f7810023487","assets/ReadQueue-F-EZtRx3.js":"8c01238c0f5bbbafd3f22b1dfc70595b416f7bbb6a5e0434aef849a5e3db63ec","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-Dz-6Mw4x.js":"c02c3b821f08829d4b7a1e5b9006fb14eba6a01ccda9ce37e9e9aaef63b4db66","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-D6n8Up39.js":"163c0790119d3abb5318f1a851212f12f3492e937d3efa4995ea785654d4207e","assets/SelectRecording-DbeEH3nD.js":"5d52a908aef3aa58e39869fb5b2720301302da37395c65065d4d1140e004e51f","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Dn6W89YA.js":"59aea454d432d123d24c0ab64553fd6ec628e8986941b7e419166259d8b49f6b","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Bp6OpWpo.js":"02fa732f9b7e345ccbb700cb711273ce7fca1ce0f4fddc3f6360a649b100f921","assets/arrow-up-DchMTA45.js":"2223631cb029d4b329599df8092ef5986ebbb3ccfec9b78fdda0ea4a2adaf979","assets/audio-Ch_TCNdj.js":"2d0a8aa4e59ed52e338fc36f755ec5fc3e22136f84ffe31242598e50c4b1000e","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-EapXpxr2.js":"586083f328f946a10346d328ed29f0e5f2d05ae89bb1e86c366e48e912bf2f00","assets/available-YlIsfOZC.js":"5fb9eb6cb12c8f84d4dc20a9072fb95801fb6b087a0077f5a668918fe173e9fd","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-nD-B-qpo.js":"2b481702b63c6ace8b9841466d834bd4e077a390a17d7f9906d3cce3bf032ac6","assets/circle-check-b7Vy1NDW.js":"807fe0d1901a10afd96a4ab01c577fa85e8f3b99519e308e79f6471e2b4911dd","assets/copy-Bj5I3enD.js":"9095870acb7e038dac727726214237021d440413d72ba64e24fac49ccec177a5","assets/external-link-SZ-mdTpV.js":"a4553209d741f5edd68dd2c319c8bb335f4028fc1c86707a69f8efc456231945","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CzRXT88d.js":"626f533d98e16405db351859d553021829fe56808852b78e5d277ef2c187f274","assets/harmonyPlan-CYUe8AbC.js":"1583b9db02f538f75bcf0df8229da7cdc20094542f1407d855ba5b8b19b4d4f1","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BeNngB_0.css":"b76a565200bff7ed8f38d0d9ba1e018228eb3e32853a63f5f6e212f502ca4b86","assets/index-K5T37dbA.js":"645c0b257a089ea11c9b3cde7d9b61aa154becd84263a9758e7e7ac3381b64ae","assets/jsQR-DG0e6tma.js":"df97c10049511846f4c627d8d7e5e20316b9a2ba01a00ca5c6b906d624e72d37","assets/linkCandidates-CirDkMS5.js":"833aeb57fcdcaa07cca41fd931bb82b277d17cf5a1640c01f35b98eeaa82653b","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DVVkUKei.js":"0fa8baca685f558b9a4c13194c025e3a1de4ab6b6f2dd08d1d1c6a90a324c0fd","assets/pairing-BYQX816Q.js":"944a45e9e641b2afb17463bb566f2b3b30b443655a39f0bb5a7f3ed8f9bc5828","assets/pen-line-DgomN7SJ.js":"5d20256ca32071fa6080c948a1f82ab3d9c7025fd4c8d15839480f5d61f74b32","assets/portable-CGOzOJjQ.js":"3c2ee576559de3e16f357d89cca4c24dd8e9c6f802a786dc17abfdfac21cbbdc","assets/printPage-uqA5Vtch.js":"42469d6f321179909109976edfb5fe370aacd833e19d3041115481cf75028a17","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BFCBg84L.js":"f91a4294ca5b15021d7246ae6699b8bc5cfad0688d95cd3ea09451ba776503da","assets/redo-2-B8cWmKvf.js":"1d025714a155803a1ae53897d6cd84333eec9a017408afb81def4129880d6d27","assets/repeat-2-Bd3doaWX.js":"4f89bf48565c251206c19d7fd20d04ad364bf303469531a3edcc2f7c9a53add8","assets/scan-line-BVPZKHHB.js":"d3db2ac9bdd341d57daf2a9761e4966bff8eea7b997411b30fb1b6fcff4016f0","assets/submissions-BfYbXYKU.js":"f7fb971ed68d56e60d55909b0c452df9438ecbe78675290afcb25995df7d8f40","assets/zoom-out-Ds2a6IAU.js":"f08474087641ac2ce9716822ccb7207fa89d80ef70d0ff345b7b03be4326c04f","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"23d2d1a92756f498c02162d09074f381d0de0fe15e7d2d1ea04b20be12f0e2af","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
  if(e.data==='APPLY_UPDATE'&&e.source.type==='window')e.waitUntil((async()=>{
    const send=value=>e.ports[0]?.postMessage(value)
    try{
      // Activation retires the old manifest. Another open score can still
      // need its old, lazily-loaded modules, particularly while offline.
      const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
      if(windows.some(w=>w.id!==e.source.id&&w.url.startsWith(SCOPE.href))){send('in-use');return}
      await self.skipWaiting()
      send('applying')
    }catch{send('deferred')}
  })())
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
