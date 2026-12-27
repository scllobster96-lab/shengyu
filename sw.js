// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b5d547ed37d1b9'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CDLYn30Q.js":"d3f9f662265eacf9cae3979921450a72975e45b41944eab036fb1a09c2ee5b88","assets/Catalog-BNELCTUa.js":"4a4528ead1d9d324e28d89b9ea4651f89b0a96893df2d6e71b2a31bfabc77096","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-Bb71FqBk.js":"404e5e05a4a16f635fbee693d0dd5a4a444c0a7d7f5750fe560da68bbb1850db","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-D7E7jUh3.js":"c004908f282014ea9292f92f641757aaefa9bb64f7d9710f1c564eabb0749cae","assets/FindRecording-CcY-PuUF.js":"8db45598460b1e74e7926d440945f68cc80a120cf549b6856a263314c2d0ea0b","assets/Library-CgWi3l0r.js":"030c2b98de839fa8ecd66508bf28e3762c9b09fc15524c058b1d1bebdb24906f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BRcQlX-_.js":"37c197d72f2b07cfe061b1f56c19b57407c69698e436f436703363e90674b157","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-C9PEPJyh.js":"e379f9f4265d24dde7a87b7f1f873ccabc295fe6e6d4a19d4daa399f28091fe0","assets/Room-C1l2vZHl.js":"c51e37e879dd060f4b77dfbb29e2aa88a1144f25ae941ea41ace362b02b0ba39","assets/SelectRecording-xxxXtiR-.js":"5c6ff8d32f57ea02fd3da02cbbedfcc716d8360d21f89121b208d84e6da169da","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-kQVC6BdH.js":"a6f60890f71e4bdc3e104f46f2cfb50982f89708f7d889b51be2b923d1419d02","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-Cb_CMr2b.css":"320eae8baa4d73507d4b0bb017652ee5fc474f3f2fb41c624086a8cfd5684280","assets/SourcePicture-CxIq-EA-.js":"88c4b810617c0144ee726afe6fdc74a2dfc016ec4593345ece8816e52a208e82","assets/Storage-CcHTw52U.js":"502381210c081cb18d229f4c7379b5b9c8dd88f6edd645fecf86310afdf5a9e8","assets/arrow-up-Cfxji6qe.js":"3391429096a58e5f65e0b04eb1557e8cca1a334a48dde913c27c8fe58e909d46","assets/audition-CUEN-LfA.js":"06cca7cee8fa78943cf67aaeb01cf20bbe22ee24c3b3e47170771ac989bc88c9","assets/backup-Ci4UBJTR.js":"167d43c83c8c5bf784df388a420c5cd53bc9aff18919ef183fee9242fdb76a3c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-B918RmzL.js":"a9194581798a2c022012db6001e7d5f862118965c6439f3d5ee761f8ca31c00d","assets/external-link-L_2Q0271.js":"86866ba25e20f3c45b2adb170acf4700601f7a7c675becb2a30e1c253a142311","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BfspJfh2.js":"ca3b5fbdeda7a3d259e24cce59ebeef33461515dfd77db64a00ce7b954a8697d","assets/finder-DTzFvrG8.js":"b7da41bd7c88f1b4d6e9bbc8e30911d6301f53e7ecb8a2b8f430eb9f2f4dd48f","assets/index-CPljfeRh.js":"75ef413403ed4c3cd3d6956998ee3d790e069105314f65c7e9beef2fe12fb4d4","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-fbNfWbNp.js":"2a31bf80c5b995cf8c7b0f25b472354d5f13c8adc30fa457932bd13f67c35a8c","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D5SQFpyh.js":"a250fddd16d779e601ae86d241270d369d60d509cf5fa7ed19b208762843d0ef","assets/printPage-O7bda6SL.js":"777c0ca579c18586e386592f991cc9fecfeee6aeda31f2d9298b7d0c06a70d76","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-4TX-2R4I.js":"ce840654ec7a40c19ba5173751a08c046399978654565d55e92b3880f454ecfa","assets/redo-2-C-bzjR9c.js":"76054ef0b1a2cf40ecda81433fe04559628d8d7a39571121196109c45369d79a","assets/repeat-2-Bk69uVo5.js":"9d8d340bf11a2335644b3a74b6826c23f0b4cea64f0afbfddbf9f73f6ff1a6fa","assets/zoom-out-lXeipach.js":"b52b4bbef8ebce5764dd7f37bf824965dbdc990a45aa6597db82503dbcba7905","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"a60e4e7e8f28b0ac4ac9b12d9d8c0c3ec97b748f82296cd2021a00cc6a25b053","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
