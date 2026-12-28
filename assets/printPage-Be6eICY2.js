import{Io as e,Ps as t,Uo as n,dl as r,fl as i,ho as a,uo as o}from"./index-CAgEyJbD.js";import{f as s,u as c}from"./harmonyPlan-ei-tsoQd.js";var l=r(),u=i(),d=t(),f=new TextEncoder;function p(e,t,n){let r=[],i=[0],a=0,o=e=>{if(typeof e==`string`){let t=f.encode(e);r.push(t),a+=t.length}else r.push(e),a+=e.size},s=e=>{i[e]=a,o(e+` 0 obj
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
`),new Blob(r,{type:`application/pdf`})}var m={show:[!0,!0,!0,!0,!0],large:!1};function h(e){return new Promise((t,n)=>e.toBlob(e=>e?.type===`image/jpeg`?t(e):n(Error(`无法生成图片，请释放内存后重试`)),`image/jpeg`,.94))}var g=2.5,_=848,v=1200,y=38;async function b(t,r,i,f,b){a(t);let x=[[]],S=90;for(let e of s(t,772,m).rows){let t=Math.min(1,772/e.width),n=t*e.height+33;o(t>.5&&n<1084,`这版有过密的小节，请整理后再导出`),S+n>1164&&(x.push([]),S=62),x.at(-1).push({row:e,scale:t,y:S}),S+=n}let C=document.createElement(`canvas`);C.width=_*g,C.height=v*g;let w=C.getContext(`2d`,{alpha:!1});o(w,`手机内存紧张，请关闭其他应用后重试`);let T=document.createElement(`div`),E=(0,l.createRoot)(T),D=[],O=(e,t,n,r,i=500,a=772)=>{if(w.font=i+` `+r+`px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif`,w.measureText(e).width>a){let t=Array.from(e);for(;t.length&&w.measureText(t.join(``)+`…`).width>a;)t.pop();e=t.join(``)+`…`}w.fillText(e,t,n)};try{w.scale(g,g);for(let[a,s]of x.entries()){f(a+1,x.length),w.fillStyle=`#fffefa`,w.fillRect(0,0,_,v),w.fillStyle=`#223240`,O(r,y,a?38:43,a?18:26,670,a?340:772),w.fillStyle=`#51667b`,O(i+` · 1 = `+e(t)+` · ♩ = `+t.tempo+` · `+n(t.tune)+` · Capo `+t.capo,a?385:y,a?37:68,14,500,a?420:772),O(`声屿    /    弹唱谱`,y,1181,12),O(a+1+` / `+x.length,745,1181,12);for(let{row:n,scale:r,y:i}of s){b.throwIfAborted();let a=n.cells[0].b;O(`第 `+(n.start+1)+`–`+n.end+` 小节    `+a.part+`    `+a.meter.join(`/`)+(a.tempo?`    ♩ = `+a.tempo:``)+(a.one?`    1 = `+e({...t,one:a.one}):``),y,i+12,13,590),(0,u.flushSync)(()=>E.render((0,d.jsx)(c,{r:n,style:m,s:t})));let o=T.querySelector(`svg`);o.setAttribute(`font-family`,`-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif`),o.setAttribute(`width`,String(Math.round(n.width*r*g))),o.setAttribute(`height`,String(Math.round(n.height*r*g)));let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(o)],{type:`image/svg+xml`}));try{let e=new Image;e.src=s,await e.decode(),w.drawImage(e,y,i+19,n.width*r,n.height*r)}finally{URL.revokeObjectURL(s)}}D.push(await h(C)),o(D.reduce((e,t)=>e+t.size,0)<0x6c00000,`本版导出超过手机内存预算，请拆分后再试`)}return p(D,C.width,C.height)}finally{E.unmount(),C.width=C.height=1}}export{b as printBook};