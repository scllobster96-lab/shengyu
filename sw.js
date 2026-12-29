// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'1eee3f7f2c01a9'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BXkjEwgP.js":"c105e3245e7f8515264d00250f21d323b1e669f0b03d698080bf5d4821c7b00c","assets/Catalog-C35khZ6g.js":"1409468e4dcd8480c22f8c8f682f0c3b82084994c85e200b130e524e3d4e971e","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-CZq9FpQy.js":"91089559ff622ae48d8e4f5d2062a76e9d1846041ad3af5d7531b8b898f3f8fe","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DaePG-bT.js":"76f7059ee6c7326e2b0c752ea79d92097f9a586f29240982819d03456fbd05e0","assets/FindRecording-QBd0eTmD.js":"4d6da49a8fe68bdb0160cc76a1fd9f02b2d7e04e8c0882f8de7bdf6f8be70937","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-Df33cqio.js":"9638fd0f7a7686f137bc7dfe81bdf678bd173c247432d49a533df0139641ecf4","assets/Library-COvV7Mod.js":"48b41e7de16744e8a559b9c79e35887e4f73a5596f452d3d12d9ed93cbcb3101","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-C1Q-Tjrz.js":"ef139d004f5f27fdacc62489397c1ea3ecc391d1ceaa742851a3c012669f3825","assets/Materials-C22LXA6v.css":"e88f4621f166189399ac64e9790f7474e3aa3eca8de5d89171b7289aaba756c1","assets/Materials-COMuGpAS.js":"a04c9fdd09150a419a6ee20a8c0818dc81918b11c87443078958ee04ad2dd91b","assets/ReadChecks-B9uqBJ4I.js":"daebe33489d6665896761d60c886d3917d83971c19ca17c9bcf7ab9c256e1345","assets/ReadQueue-CEDS7BJL.js":"a1ed2bedac2a2e6793eb1dfe9fbc364f3d65704f227e14737dde7af28a18551f","assets/Room-BaTOm4A3.js":"fcbfa15134b92199d3321ac9a443c1d85681cecdd587ac1888cade491a0f90e2","assets/Room-Dl9lz7Fz.css":"a29dd502d4c8b63d8c26a090a9df8fef80d46f9917f46f6323890c5a6aaecd6d","assets/Sample-BAhmEIjJ.js":"ddad461838727ef0d2e7bdece1259060d7ae63bb14379933cef167f4b3aae7fb","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-BtEbAakt.js":"14377ce9e45cf53a808ad23ea759cef35d9955d73a16ce4731cc0e331dd0aacd","assets/SheetStudy-BwBVse0-.js":"74a64b6fc221eab0a0c3d26a305ba722e30ed1cbb7b8cc912c6d7c0cff5fe8d0","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Ba0GY3NR.js":"558d0a6fb1a3e3c59a707c3a19472a4b102e90bac8dfb9d466e3523d4eb49ff2","assets/arrow-up-7OIgVj-2.js":"687c7b0193310769e2a276ac3502a6efc753a9713d1cd5e76e3f4b5d42499aa8","assets/audio-ggt0CHqp.js":"4e5ce0a3410638f419e1d7ae836bc3f2f00da5228adb98c4f566ddad0e3605c6","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-CziUTeUb.js":"4e89486d48391f3c8f92e6affabc39b5b7a2a0f6d57a94c3517d01fc2d00b987","assets/available-BR0XjC3u.js":"35c6321095d42c15cccc6544bafc97c38754537303703a61fb614035fe53f6bd","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DP50zt8X.js":"3ae6708442a9d0d5e232e21017d384ea0628610789694235e791f5c62572a4bf","assets/circle-check-BtLhsDzy.js":"ebe507e27575de9ff96c7c20b9d5b0aa3250b5b9130085080d0c779a5fd15ec1","assets/copy-CvIy-zGD.js":"2ddfe12ccee8604443d1a3da139c5bcd5eca9a281ce51ca33470ea3ffe9578dd","assets/external-link-DiQD3IVF.js":"9b76ce73a00d566b8dd75abc161c5db1363825466033fbdc278eebbb4ec86016","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-suwYdFz7.js":"666bab6306c95d46704736f66fa6b596646b4bdafc29600fbf1a7301cb0e8796","assets/harmonyPlan-B5V8UdEK.js":"601678f4b572d163497203bc899ad2f470f3647c1f33bb6852d2b9f6d79629af","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-DDax6Ua_.css":"2e3d931ba2e482d370c006c2e55ab90b25aaf241a12137d5d2af0d2b68103499","assets/index-jiqpL7qb.js":"1697cc41807c52911ed396526af90beb05a07af8f79518324fb94fda750117de","assets/jsQR-BbO7D0y8.js":"2c09f7e930bf5f017eadee53e8c30f312af56255cf50985dff5a358bc4f3a799","assets/linkCandidates-C4E15HN2.js":"95e1f916ffcb3c7a514285be7b42753af4a8e383cd3240824170551d1691fc90","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Z6WKTzDP.js":"a9c38afefd706ed483fdab8f5addbb111dc5b79798a24adcf4e9912300af52e1","assets/pairing-DhCD4pD-.js":"1e49f01bc94b6f826c820bec0f37467cb8728748d13f803be78d3ab880fe7941","assets/pen-line-CNlQXO7M.js":"8ef8ada1dccf8decec03e50201ca92b913932b5ba465a8774dbfb19f9b979553","assets/portable-CSHPs66Q.js":"a9667c6e2f8b861725c01d643ac2444b529a2a7f17b49fdb5f731a7b07deddcf","assets/printPage-DJM9eUMp.js":"df42faf2a2416852bef445af0ae073f63f43df57c6498cdb5b51325ab970fed6","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-NkbM11pv.js":"a1a0f395e2d62c794ed2f2e11178b1d1273875dc38042f78a349a5e3ea984cbb","assets/redo-2-fnxCYGce.js":"e5e28a48c882b32d4f57c1577c4b841e3a962b26fffa4b680d03398875089eb2","assets/repeat-2-BI8GOf_J.js":"a41354723f259877172aabd6dd5858c89243d331e047543944f4a6e06f07f9b2","assets/scan-line-DQQbXU-8.js":"cd59cf245230d7dda8a27c7570abaabab033463c45c0ea5dc55ca79dedd88d8d","assets/submissions-CEirlI54.js":"200191894295312a746049eef54c2e4fa3d2f5b6c0bdfae03174da5ae3b74b05","assets/zoom-out-DQ9Uzr6X.js":"4605911117b497f0e83dee65865fc3551771e1b0ed9acc517d2089ad0e185671","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bd926c3f68db06f074c5656f401cc38720a2927fe55e337c7ed2eddbc86c7b80","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
