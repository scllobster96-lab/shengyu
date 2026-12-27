// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'d19cba251ba9ef'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B7dEp_FT.js":"6c869c6cf5530e0c7639913f963a80edf5cf28947441befb5aac752c82bf8d37","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-DUm7IcoJ.js":"e3a2b6e994aa49fe386c6da0a645c72d18e41a765a965f4c2d30b535a5c00ec4","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-tyVX3dAP.js":"20e625ac31716875c1d254a3817a644ee5dccc97e19cd95d92f48f9cd53fb1c1","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-CKZkeliN.js":"3292c64a9834648f1fea13a36532342eea9be5628847cbfeffc17d7ab1200a4e","assets/FindRecording-SQGgjhp-.js":"a3b199bb03363170173e9679edaa97d0fdf1c6e8c306c72a725949d0ab38aa13","assets/Library-B3N5meBg.js":"32cec84a08bf3fd2fce6cb506a6b53e2210f6cc0069d1a2c4604d9c1fc1596bb","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Dh5o5lHc.js":"babe97338e5a6c8ba19766e5b58e21fc6f77179e5d6dcf1faa42286a4f05e317","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-D6jXBsbL.js":"e0f6fcae22f1ad398e29bc9c81b81a60b9d899ddc0d60bde77c82c4ac402a176","assets/Room-DJ1b6UfC.js":"0cc570bb6f92ef05152ce69c2915f7f5776096a2f20a71e4e992564e35a9299e","assets/SelectRecording-ByB05Fdm.js":"7bbf44c3e05ddda03c95058b90bfe609c88176d0c003133dfa97f28c20d48deb","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-TTFMxMuQ.js":"1c622b138f7fb7522b03bb5a735d2ca63d944027134669ddc5b7154b33bc45ac","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-DUE7CAac.js":"0a19cd5f0e368a97b28e20a167464d99d93af84e7dc931362000963fc22190b8","assets/Storage-C9A5uDNs.js":"f26d754e2f717bb135fea163af9446379ea82f6e190dd410db191554c0d87224","assets/arrow-up-dlH7zCVN.js":"6be62c2514154986afb0a6531d9298804c1f567830095d39dca6bfa152c890f1","assets/audition-COyQeAzz.js":"10fb1470b887c927bf2c0f37cf859dc1f89fc7f6ae0ccc4e2113610091e0a7c0","assets/backup-j6sW01Iu.js":"39f79d84b7497ccbdc369019395fa4844f58bbb43f713c6b12939eaf82867efb","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-D6XikfV_.js":"bda8bd0dcc0b6774d1eb45d1167978a3d5e643a873c01355db15a573929cab7a","assets/external-link-6xWDw6Za.js":"0ae213b11fd102d41e3cc2f55a3c9bb9d148c187b97c4eddb0b9235fe130d9d3","assets/finder-B3ZPMJ7e.js":"012bc5e5cc1461eaa59366a74a0cedf4c98eabdb2f24672b4a852af84014e9b9","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CKSPc02s.js":"0c8f1b4112aebb6daa4539ab7e5f6016f73e998ca6db5b37ac41a4237ab5cb61","assets/index-CfhBPueL.js":"5efb2d7cc099876e7e7aec9f090b7a8d18eec6d0ab233dd82189fdf6c5221b96","assets/index-DDNsiYS6.css":"bdbd6fc043d1c2d372a17c565bb32480336a837689d4309c30312f80b9417aa6","assets/jsQR-0wLylxxt.js":"81650f16309b29a5db658f29febc63ae12498f6f41d06479dc0f4ed23c64f44a","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BUH2A9MW.js":"37f586ec6b6e05bc1c4687cadebeb3fb10adbf5b15abb688e94ebfc2237f884e","assets/printPage-v-v9y4iG.js":"0c3336ee06f057c4b1aa87ce7a0f22505f6e927203cd294660dae5c1e9e583d4","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-B-YnTu1b.js":"5b0487c7f03ac8e600f25b90a04698bf46d61e158223b465c4a2205fec772f03","assets/redo-2-DIOKos11.js":"5c21efcca48e8cc375308430c05fb1ad9fb26598afd2d1b6503bffb44711666c","assets/repeat-2-5GYGOM-c.js":"3e582de70f0f78f2e3610f5908bd838b063089362ced0d74dfeb69441c77c215","assets/zoom-out-BYsTQlVv.js":"e652b1831275899c3be39e774eafd1294ad928d68410d7400f954f7614e753dd","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"610ae900795e7410937870929e69aedec6b025ce1f01c286230591a0a461de61","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
