(() => {
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-header nav");
 if(toggle&&nav)toggle.addEventListener("click",()=>nav.classList.toggle("open"));
 const params=new URLSearchParams(location.search),product=params.get("produto");
 const select=document.querySelector("#product-select");
 if(select&&product){select.value=product==="sao-paulo"?"Cadeira São Paulo":product==="nordeste"?"Cadeira Nordeste":"";document.querySelector("#orcamento")?.scrollIntoView({behavior:"smooth"});}
 document.querySelectorAll(".quote-product").forEach(btn=>btn.addEventListener("click",()=>{if(select)select.value=btn.dataset.product;document.querySelector("#orcamento")?.scrollIntoView({behavior:"smooth"});}));
 const form=document.querySelector("#quote-form");
 if(form)form.addEventListener("submit",async e=>{
  e.preventDefault();const status=document.querySelector("#form-status"),data=Object.fromEntries(new FormData(form).entries()),cfg=window.FLUSHDECOR_CONFIG||{};
  const payload={name:data.name,email:data.email,phone:data.phone||null,product:data.product,message:data.message||null,source:"website",created_at:new Date().toISOString()};
  if(!cfg.supabaseUrl||!cfg.supabaseAnonKey){status.textContent="O formulário está pronto, mas o recebimento online ainda depende da conexão do banco Supabase. Nenhum dado foi enviado ou armazenado.";return;}
  const button=form.querySelector('button[type="submit"]');button.disabled=true;button.textContent="Enviando…";
  try{const response=await fetch(cfg.supabaseUrl.replace(/\/$/,"")+"/rest/v1/"+(cfg.leadsTable||"sales_leads"),{method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.supabaseAnonKey,"Authorization":"Bearer "+cfg.supabaseAnonKey,"Prefer":"return=minimal"},body:JSON.stringify(payload)});if(!response.ok)throw new Error("HTTP "+response.status);status.textContent="Solicitação enviada. Obrigado pelo interesse na FlushDecor.";form.reset();}
  catch(err){status.textContent="Não foi possível registrar a solicitação agora. Tente novamente mais tarde.";console.error(err);}
  finally{button.disabled=false;button.textContent="Enviar solicitação ↗";}
 });
})();