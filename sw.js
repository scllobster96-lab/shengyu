// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3ede8588727ad4'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BPFa8od0.js":"7cf1e2f0aa996ca7267f07af8749bbe0da575c98c74ccb5ca3a6dccfcc16df57","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DmTxDr-m.js":"62830bf000a1e7526058a0f557c4f76b11d74deef50f3dee6f4bccf2f7a1d979","assets/EarCards-Ca3MFG19.css":"8e41fe5cd741735d6b4409012d85e59cac8d8138bbaf4a665f464d5b2208e82c","assets/EarCards-IaGF0Ndw.js":"64f7986e67a06facfcd1bf81ab375772a6d5fb7c696b95f136e6f379f1e2109e","assets/Edit-C6eUmNSQ.js":"7bf34d73cb4f26e83ddb73debc72635bfaa99f0dd1197eff706904383497ca11","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-BmFFFtz8.js":"3763a19178073b3836b33f25b489703ccd3cbb4ea07145d91d890fb708e14e6d","assets/Library-DD_iB6yh.js":"93ef28508270f60acc415330b6d7528f297bc8c638fa641e132bf6e03993a8a8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BPWlyRLW.js":"8157f8881a4b7f4ffc207f1cc3d9b067bee5fb168e3f4d78135bc5726f5eea94","assets/ReadQueue-Dl2ICgoW.js":"76471667bce48b170829e5ee701257ca77f5a48a100acc091051b7ed99e0e003","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/Room-qFOnJTjE.js":"c813ddb82b6fdd5be83fec7ff23d8c54279c8dc04e1f2a13f1a2f40b28e5fde5","assets/SelectRecording-C-lbmLcJ.js":"cc7bf20ee14d71500cb63b57be63e7b8831dc571ff04f0b26257bd57dcc5429f","assets/SheetStudy-CPJYZy22.js":"3204f28acbb65c58ceefa3000d6e5330ec2be1033ce609d5a983778fc9f7e354","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CNDttheP.js":"ae5fa062564c8c244c5c90978e81b6f47bb873b0830359457c5c208ac597754d","assets/arrow-up-BV6tuk72.js":"029a6377c7b526def22054457051efe9d053692c8db0cb5c70cc9972dc19f66d","assets/audition-2b2KW3mz.js":"eed11d67a0fc921a22a4fc5032eb5d623109b953fd1f614cc0be1d52f62e0331","assets/backup-a_EaXC7Z.js":"82298db6ad2d96b5486ba62389e3e627f7d714ce997643a1c214c8cc84fcf228","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-D84bt2eg.js":"187c3a2bdf75ab2a26b20dcd6463b9345d3e00417892ecbbf854ad5d81cc0a4c","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/circle-check-BOcwMhCD.js":"4be7266cc9d7b6e8f7fecdc0d10514cc1d4f850efca06d62c7077c459620eab8","assets/copy-CuJdWh0G.js":"5e1b5acb49a2464bf0ca4c71616bcfc8c3baa4099937669846a27a73a52b5dff","assets/external-link-BYh8BrAG.js":"470eba0a0469ba0bf6b96349f8c287c42d86287ce04686d88b6b2251907d1a6e","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-C0pRGaum.js":"6470a807d585348e42583ee5821e170dbd565ec1a383c1361ced67140d36bad0","assets/finder-vKVTnVQI.js":"82923d650fa3a6d0d09d466ae5506b4e90fbbc42982d8daebf37df08d6f03645","assets/index-BpXZtjuj.js":"b2539ee726bd70e41928ce0a312cd2e499abd660278fc61f0a7a8b3d415c057d","assets/index-DH4vD_ig.css":"8bb67ed47762875287c63555221673b1260000117714c011cc94ca55981c7961","assets/jsQR-CI8uFWl8.js":"dc48cad1c80b830f11669a76d7813298c0d7ee97e56a4832dfeb8e5e84921e72","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DsaoXlL9.js":"213d64d7cfe625bcf623a36888b4fcdb1cd326b7f3fee41b2832aabcde5af164","assets/pen-line-D17_Xh4_.js":"09d178e3cf63f1f6923b84fd092d65f991501e0ec9b977a3989f277baadae864","assets/printPage-B1ewRhE-.js":"916dc0b59214c82d8275e885b54fc08da7d1fc531a2a98e15871bafe9cb052b7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DBZV2NY8.js":"4546c9d26142a77fbcd71ce6d827f543652643f50eecb8239cccb81c429afd63","assets/repeat-2-Br-ndQmJ.js":"d9f4283538078f0db5413b1eaf744e4fc247a60f208cdc338d73eee1946773c5","assets/scan-line-u9l1cjql.js":"7cd51402133a31d84d81f269a512b350b021707bad2482f4434c55772d1d054a","assets/zoom-out-Bg4bk3Cp.js":"1fb772181bbc9135126bf958ae8698c30cc3330aecc051bc8ad4f4c788902e66","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"dd8945858054d91e51eb63a64c26c8f1c0314c51aaa7d31298dcef861b03f655","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
