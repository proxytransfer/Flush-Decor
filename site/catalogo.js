(() => {
 const panels=[...document.querySelectorAll("[data-page-panel]")];
 const tabs=[...document.querySelectorAll("[data-page]")];
 const counter=document.querySelector("#page-counter"),name=document.querySelector("#page-name"),progress=document.querySelector("#page-progress");
 const names=["CAPA PREMIUM","APRESENTAÇÃO DA COLEÇÃO","SÃO PAULO · AMBIENTE E CONCEITO","SÃO PAULO · VISTAS E FICHA TÉCNICA","NORDESTE · AMBIENTE E CONCEITO","NORDESTE · CONSTRUÇÃO E FICHA TÉCNICA","MATERIAIS E IDENTIDADE","CONTRACAPA INSTITUCIONAL"];
 let current=0;
 function show(index){
  current=Math.max(0,Math.min(panels.length-1,index));
  panels.forEach((p,i)=>p.classList.toggle("active",i===current));
  tabs.forEach((t,i)=>{t.classList.toggle("active",i===current);t.setAttribute("aria-current",i===current?"page":"false")});
  counter.textContent="PÁGINA "+String(current+1).padStart(2,"0")+" / 08";
  name.textContent=names[current];progress.style.width=((current+1)/8*100)+"%";
  document.querySelector("#prev-page").disabled=current===0;
  document.querySelector("#next-page").disabled=current===7;
  history.replaceState(null,"","#pagina-"+(current+1));
 }
 tabs.forEach(t=>t.addEventListener("click",()=>show(Number(t.dataset.page))));
 document.querySelector("#prev-page").addEventListener("click",()=>show(current-1));
 document.querySelector("#next-page").addEventListener("click",()=>show(current+1));
 document.querySelector("#fullscreen").addEventListener("click",()=>{const el=document.querySelector(".reader");if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.()});
 document.addEventListener("keydown",e=>{if(["ArrowRight","PageDown"].includes(e.key)){e.preventDefault();show(current+1)}if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();show(current-1)}if(e.key==="Home")show(0);if(e.key==="End")show(7)});
 const match=location.hash.match(/pagina-(\d+)/);if(match)current=Math.max(0,Math.min(7,Number(match[1])-1));
 show(current);
})();