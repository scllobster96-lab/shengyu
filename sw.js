// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7c31282293fab8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"d2353441622184b4f68e771b6cb20e6aeda90ef128a9450ed7780098994df144","art/start-390.png":"ce1f3102c98429bb0596e89c275b490c2de0450b0fab5d1b4014b417e1c40376","art/start-393.png":"3d7e20d0d454f021c1ae9926d7f780ada9be67bfc3a7fbfe7c68b1ec8a10014c","art/start-402.png":"41cf09c3468116c747fbc4d46edd733b313e7a15dd2a3e851d9fe347370dd2a1","art/start-414.png":"5465f4369cc3443396811817cc86d01c87539b3c197b5dbe29eda4646142640e","art/start-428.png":"d0f9f37a305756c06fb48680a454ddad1c7fc6cc5c3bd0ad8f4cabea808b414e","art/start-430.png":"933b527c23a2b6c4ec489a634559b5e60f1b984918c45ff419cbad115a7bd3d4","art/start-440.png":"8705b6cdea9b3fd059e325123eafe594d881f22b41bdfd2e890e07025d25f927","assets/Listening-D0Gmam-A.js":"c8a3d09a768ed2dd6c636cde6941eecaa2993248d64609507b9a7ab3602b6dc3","assets/Listening-a81UuGM7.css":"48b0efa48d8d582d7b66b912a4745181da71db8afec47346cda740931f15a98e","assets/SheetStudy-BlX0_HVN.css":"55a6c082d717217e404e011803ee0059fa9b70f8002bf4ce00423080f4f83b65","assets/SheetStudy-CIqJTfan.js":"20dfbebdc0780a7bc8a19e0c2d70b41feb196cbd048f217eecc7c94e0f55ef67","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/articulation-Cctlgg1T.js":"e82ace3e4af70f18a54eb511be91d4bd3396cdb07f9a4a8d575ea86e23133ca9","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/index-BZEGeN5O.js":"f23faa74c73d90c9b9b698ffc627a6ccf56795dc7cbeba2b4c71e0467cf8fc34","assets/index-cpIczGY4.css":"3616e637352cfae645b666603256259abff03ed5d00d51f76b55b1df658af66e","assets/jsQR--sm0IlrP.js":"ddb0160aa829acfa339eea6f8eb8749a7e5668dd28b238edeb4b32be952d7685","assets/listening-C9piifzg.js":"ced85b9f4860364e308a68e19478c2cc2fb42f5c1887c3cc563a7fbb623e0ac9","assets/measure.worker-Ca_sWO3r.js":"c59cb8174b9bdbdf73bc0876057cbf7ba61997ace9e238856997b6059da6e233","assets/performance-Cq1hcbPH.js":"af1e9b4a3c28bb89f99827913d34aa220250666cc6d703f9275283f9fbf822c3","assets/probe-XcdoPzFL.js":"a4cada759632e0f09716a19b1aaf2c2dcf4e4db9b2f84fa8d56f17001b331b4b","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-180.png":"51ac144739a14fec02f5a9a3cb57c24a9791817141ec683a0b16697056304a41","icon-192.png":"936a370aa18f1f82541ea6af764baa06a517cd83a7c8798fe56ff3ceddc09d7f","icon-512.png":"7eff685b7c920809e6da1a8b5c333181e2ad00dc54f146d6c1924876c43c5f37","index.html":"4fed74a9a2e6f06631c4a718fc4ec2b36f42b8e2f2dab27e0b7387d4fb91cc17","licenses.txt":"de819934ab25028e59f2223cb67d354269de5f24e04edc3c66f990cf705f8137","manifest.webmanifest":"110b805fca28b3d80c00aaf917a317b43932aaf6155a45ead8db44dbda737716","mark.svg":"deb4c2435fc7c23eb293a003a4486f0815482e7321b86b847d9b4a42c1a084d9"}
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
