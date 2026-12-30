// Botões para salvar as imagens e os vídeos de cada post, no arquivo original.
{
const doc=document,CLIENTE=doc.currentScript.dataset.cliente;
const iphone=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const limpa=t=>t.replace(/[^\p{L}\p{N} ._-]+/gu,' ').replace(/\s+/g,' ').trim();
const baixa=(u,n)=>{const a=doc.createElement('a');a.href=u;a.download=n;doc.body.append(a);a.click();a.remove()};
const salva=async(lista,b)=>{
 const txt=b.textContent;b.disabled=true;b.textContent='Baixando...';let fim='Pronto';
 try{
  const fs=[];
  for(const [u,n] of lista){const r=await fetch(u);if(!r.ok)throw 0;const c=await r.blob();fs.push(new File([c],n,{type:c.type}))}
  let feito=false;
  // No iPhone abre o menu com "Salvar imagem", que manda para as Fotos.
  if(iphone&&navigator.canShare&&navigator.canShare({files:fs})){
   try{await navigator.share({files:fs});feito=true}catch(e){if(e.name==='AbortError'){feito=true;fim=txt}}
  }
  if(!feito)for(const f of fs){const o=URL.createObjectURL(f);baixa(o,f.name);setTimeout(()=>URL.revokeObjectURL(o),60000);await new Promise(k=>setTimeout(k,350))}
 }catch(e){fim='Não baixou. Tente de novo'}
 b.textContent=fim;b.disabled=false;setTimeout(()=>b.textContent=txt,2200)};
const botao=(t,classe,pega)=>{const b=doc.createElement('button');b.type='button';b.className=classe;b.textContent=t;b.onclick=()=>salva(pega(),b);return b};
const css=doc.createElement('style');css.textContent='.baixar{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#baixar{top:10px;left:16px}.baixar button{cursor:pointer}.baixar button:disabled{opacity:.7;cursor:default}.bx{min-height:48px;padding:8px 22px;border-radius:28px;border:2px solid currentColor;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600}.bx:hover{background:#0000000d}';doc.head.append(css);

doc.querySelectorAll('article').forEach(a=>{
 const dia=(a.querySelector('.data b,.data')||a.querySelector('.d')||{textContent:''}).textContent.match(/\d{1,2}\/\d{1,2}/),
  tit=(a.dataset.titulo||(a.querySelector('.t')||a.querySelector('h2')).firstChild.textContent);
 const base=limpa([a.dataset.cliente||CLIENTE,dia?dia[0].replace('/','-'):'',tit].join(' ')).slice(0,90).trim();
 const pista=a.querySelector('.pista,.trilho'),im=[...a.querySelectorAll('.pista img,.trilho img,.fila img,.art img')],vd=a.querySelector('video');
 const nome=(i,u)=>base+(im.length>1?' '+(i+1):'')+u.slice(u.lastIndexOf('.'));
 const item=i=>{const u=im[i].dataset.alta||im[i].getAttribute('src');return[u,nome(i,u)]};
 const cx=doc.createElement('div');cx.className='baixar';const c='bx';
 if(vd){const u=vd.dataset.src||vd.getAttribute('src');if(!a.querySelector('a[download]'))cx.append(botao('Baixar vídeo',c,()=>[[u,base+'.mp4']]))}
 else if(im.length===1)cx.append(botao('Baixar imagem',c,()=>[item(0)]));
 else if(im.length){
  if(pista)cx.append(botao('Baixar esta tela',c,()=>[item(Math.min(im.length-1,Math.round(pista.scrollLeft/pista.clientWidth)||0))]));
  cx.append(botao(`Baixar todas (${im.length})`,c,()=>im.map((_,i)=>item(i))));
 }
 if(!cx.children.length)return;
 const ctl=a.querySelector('.ctl'),amp=a.querySelector('.amplia'),mini=a.querySelector('.minis');
 if(ctl)ctl.after(cx);else if(amp)amp.after(cx);else if(a.querySelector('.fila'))a.querySelector('.fila').after(cx);
 else if(a.querySelector('.art'))(a.querySelector('.leg').nextElementSibling||a.querySelector('.leg')).after(cx);
 else if(pista)pista.after(cx);else(vd.closest('.reel:not(video)')||vd.nextElementSibling||vd).after(cx);
 // Página da Dani: botão dentro da lâmina ampliada.
 a.querySelectorAll('.fila button').forEach(b=>b.addEventListener('click',()=>{atual={im,item}}));
});
let atual;
const ver=doc.getElementById('ver'),faixa=doc.getElementById('faixa');
if(ver&&faixa&&doc.querySelector('.fila'))ver.append(Object.assign(botao('Baixar',''  ,()=>[atual.item(Math.min(atual.im.length-1,Math.round(faixa.scrollLeft/faixa.clientWidth)||0))]),{id:'baixar'}));
}
