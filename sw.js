// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'cd2feb390ff7a9'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BVIT0RND.js":"42bd39a5ad82cdd7df0df4016fa6893d48da84d0241fde16bf1362d6686ba885","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-N7IoBUnw.js":"7525bd8ae42e89007c211244117be7353cf0c52227b447221932cc4222ec0a24","assets/EarCards-DY8p_YOP.js":"8bf92b7ed43527229b466ba0730ef8ef1dab77dc8ae9237c6607d7e660a0090c","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-DEvd9D1w.js":"2e9a3414441fbbd4066bdf27ba856e57a89dc46058af8907ef640c59679865fb","assets/FindRecording-DsupsJQj.js":"9006dd61185821a713c0f2497f4fa5e7aa8c52d196c5d1feddf587fedd5f94d6","assets/Library-C-7nq8NW.js":"f01fa03d7a40388ed1f6d9c328963a68cb1650579eb09515206b78f2f758934c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-C26M7zCY.js":"749627c37ef68c1fbdb0ca83d16f566cf93e9855c5f45cc19c1e812de867e6a0","assets/ReadQueue-CwY23mH5.js":"ac2fe24178445d17cf6d6bc9f88e26c788b79ef23e26f70887711b42a9d474cf","assets/Room-CL_NeraF.js":"3ed67aff3049637096d918f78ee8457c48edd58569c47c4b2acc1e2aa734ad21","assets/SelectRecording-9GYwEpJh.js":"718d0ee9e84a7a7017a4cd5e4ed65692d16b7b180b89c2b34d887ab89142ad83","assets/SheetStudy-DTbYNwzZ.js":"da8d273b44b4a7249ba0477ca54a49923a5618abbebf5c5770d532bd089f3cba","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-WxczZcvD.js":"794abeb51015b59ea00b61b6cddb459c291f4816422b1b50cde5409c0f93d426","assets/arrow-up-C1hsT7Rk.js":"b1c0a468a3640f7eef1fc67ed0665c3dc1c154306bcffb9b97784f55eaa6cc47","assets/audition-Cl6QEzEA.js":"33276642943b318479fbd8f2abb8fe68be0792d88a20f8d8ccc018d8f4df1b3a","assets/backup-GhSnKmpd.js":"98e4dcedafe0f5e59209bde6e8f9677d7f340b46550ecb5e35e587ff1ce36a18","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/checks-dXn54_32.js":"8f18d590afc02eae535c3ac3880c36cf56999df471a88567cf6339a71e092767","assets/copy-DFKWOfr-.js":"456e1a3e8541c453d5328268f169dc1be8d3948fa7088953a67a5ba9d6c03519","assets/external-link-Bs3oe6jy.js":"eeb5951462d4db916fe1cdb94be18f72254365ffe476d5904c66db085bb9c070","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CuQc84rx.js":"04dac68bbc23e83ccaf2629e5e6b9d706b9c87977f1fc07159d9035a8bd44e6c","assets/finder-DVXs0VG_.js":"9bd863a11ae3a7f8dd9bec83c878c7166be8f0b6ac838d427d1c6221df2c2ba4","assets/index-BAvqr9Q-.js":"055bfd76b7835341688951c79bbe836d2bb56d824089f0f9727f2fe01490abeb","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-C9aM5NkJ.js":"e3b44ab0ed0e9073cefcf79a8011e2d8e3eefb09daafa450627f0bc0b97eeaa0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-wl77kcUZ.js":"4a44612f35327414585882cee1e1d6af07c682f786974a45d633fd3da5a0b971","assets/printPage-j2fzqzbD.js":"73951a2b439dd39c89e6a033895ee59abd166fb326daa51a9f3765c9c44fbbeb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-B5Fg56k9.js":"e092eb9e972a1647eab67fc1e2217771bdf0d2430e31a61cbccb4f58d629d329","assets/redo-2-BFyDaG4a.js":"07a7db4ee2bc1faa3f0859458289313aec8f3ea6d1d5dc198c3a05e1180b0ca1","assets/repeat-2-ClKk0jJj.js":"a1e23367ab3cc29aabfabfc4861d7dcfec88294ad0e5bd74d3408dcae349f070","assets/zoom-out--4c6fOC7.js":"a0be27aa6810ada1ca4cffa03bc1450b47f92348a0203cc9de997b2c43d99d49","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6e6da392c21a04824c76e3feb7da455e4efc52526249c1809fb449a4082880bd","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
