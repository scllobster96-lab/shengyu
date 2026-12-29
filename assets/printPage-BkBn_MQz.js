import{Go as e,Ts as t,Xl as n,Xo as r,Yl as i,_c as a,vs as o}from"./index-BbgoCey-.js";import{f as s,u as c}from"./harmonyPlan-BnYbE8tL.js";var l=i(),u=n(),d=a(),f=new TextEncoder;function p(e,t,n){let r=[],i=[0],a=0,o=e=>{if(typeof e==`string`){let t=f.encode(e);r.push(t),a+=t.length}else r.push(e),a+=e.size},s=e=>{i[e]=a,o(e+` 0 obj
`)};o(`%PDF-1.4
%SY
`),s(1),o(`<< /Type /Catalog /Pages 2 0 R >>
endobj
`),s(2),o(`<< /Type /Pages /Count `+e.length+` /Kids [`+e.map((e,t)=>3+3*t+` 0 R`).join(` `)+`] >>
endobj
`);for(let[r,i]of e.entries()){let e=r*3+3;s(e),o(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Art `+(e+2)+` 0 R >> >> /Contents `+(e+1)+` 0 R >>
endobj
`),s(e+1),o(`<< /Length 31 >>
stream
q 595 0 0 842 0 0 cm /Art Do Q
endstream
endobj
`),s(e+2),o(`<< /Type /XObject /Subtype /Image /Width `+t+` /Height `+n+` /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length `+i.size+` >>
stream
`),o(i),o(`
endstream
endobj
`)}let c=a;o(`xref
0 `+i.length+`
0000000000 65535 f 
`);for(let e of i.slice(1))o(e.toString().padStart(10,`0`)+` 00000 n 
`);return o(`trailer
<< /Size `+i.length+` /Root 1 0 R >>
startxref
`+c+`
%%EOF
`),new Blob(r,{type:`application/pdf`})}var m={show:[!0,!0,!0,!0,!0],large:!1};function h(e){return new Promise((t,n)=>e.toBlob(e=>e?.type===`image/jpeg`?t(e):n(Error(`无法生成图片，请释放内存后重试`)),`image/jpeg`,.94))}var g=2.5,_=848,v=1200,y=38;async function b(n,i,a,f,b){r(n);let x=[[]],S=90;for(let t of s(n,772,m).rows){let n=Math.min(1,772/t.width),r=n*t.height+33;e(n>.5&&r<1084,`这版有过密的小节，请整理后再导出`),S+r>1164&&(x.push([]),S=62),x.at(-1).push({row:t,scale:n,y:S}),S+=r}let C=document.createElement(`canvas`);C.width=_*g,C.height=v*g;let w=C.getContext(`2d`,{alpha:!1});e(w,`手机内存紧张，请关闭其他应用后重试`);let T=document.createElement(`div`),E=(0,l.createRoot)(T),D=[],O=(e,t,n,r,i=500,a=772)=>{if(w.font=i+` `+r+`px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif`,w.measureText(e).width>a){let t=Array.from(e);for(;t.length&&w.measureText(t.join(``)+`…`).width>a;)t.pop();e=t.join(``)+`…`}w.fillText(e,t,n)};try{w.scale(g,g);for(let[r,s]of x.entries()){f(r+1,x.length),w.fillStyle=`#fffefa`,w.fillRect(0,0,_,v),w.fillStyle=`#223240`,O(i,y,r?38:43,r?18:26,670,r?340:772),w.fillStyle=`#51667b`,O(a+` · 1 = `+o(n)+` · ♩ = `+n.tempo+` · `+t(n.tune)+` · Capo `+n.capo,r?385:y,r?37:68,14,500,r?420:772),O(`声屿    /    弹唱谱`,y,1181,12),O(r+1+` / `+x.length,745,1181,12);for(let{row:e,scale:t,y:r}of s){b.throwIfAborted();let i=e.cells[0].b;O(`第 `+(e.start+1)+`–`+e.end+` 小节    `+i.part+`    `+i.meter.join(`/`)+(i.tempo?`    ♩ = `+i.tempo:``)+(i.one?`    1 = `+o({...n,one:i.one}):``),y,r+12,13,590),(0,u.flushSync)(()=>E.render((0,d.jsx)(c,{r:e,style:m,s:n})));let a=T.querySelector(`svg`);a.setAttribute(`font-family`,`-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif`),a.setAttribute(`width`,String(Math.round(e.width*t*g))),a.setAttribute(`height`,String(Math.round(e.height*t*g)));let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(a)],{type:`image/svg+xml`}));try{let n=new Image;n.src=s,await n.decode(),w.drawImage(n,y,r+19,e.width*t,e.height*t)}finally{URL.revokeObjectURL(s)}}D.push(await h(C)),e(D.reduce((e,t)=>e+t.size,0)<0x6c00000,`本版导出超过手机内存预算，请拆分后再试`)}return p(D,C.width,C.height)}finally{E.unmount(),C.width=C.height=1}}export{b as printBook};