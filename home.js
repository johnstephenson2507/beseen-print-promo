{
const $=s=>document.querySelector(s);
const box=n=>document.querySelector(`#tiles input[value="${n}"]`);
const syncTogs=()=>document.querySelectorAll(".tog").forEach(b=>{const on=box(b.dataset.n).checked;b.setAttribute("aria-pressed",on);b.textContent=on?"Added to quote ✓":"Add to my quote"});
document.querySelectorAll(".tog").forEach(b=>b.addEventListener("click",()=>{const x=box(b.dataset.n);x.checked=!x.checked;syncTogs()}));
$("#tiles").addEventListener("change",syncTogs);
document.querySelectorAll("[data-pick]").forEach(a=>a.addEventListener("click",()=>{box(a.dataset.pick).checked=true;syncTogs()}));
document.querySelectorAll(".ideas button").forEach(b=>b.addEventListener("click",()=>{$("#askBox").value=b.dataset.t;$("#askBox").focus()}));

let step=1;
const names=["Products","Your brief","Your details"];
const show=()=>{
  document.querySelectorAll("#qForm fieldset").forEach(f=>f.classList.toggle("show",+f.dataset.s===step));
  document.querySelectorAll(".prog i").forEach((p,i)=>p.classList.toggle("on",i<step));
  $("#stepName").textContent=`Step ${step} of 3: ${names[step-1]}`;
  $("#back").hidden=step===1;
  $("#next").textContent=step===3?"Send my request":"Continue";
  $("#err").textContent="";
};
const goQuote=()=>{show();$("#quote").scrollIntoView({behavior:"smooth"});};

/* links from product pages arrive as index.html#quote-workwear etc. */
const SLUGS={"workwear":"Workwear","print":"Print","packaging":"Packaging","promotional-products":"Promotional products"};
const fromHash=()=>{const m=location.hash.match(/^#quote-([a-z-]+)$/);if(m&&SLUGS[m[1]]){box(SLUGS[m[1]]).checked=true;try{const b=sessionStorage.getItem("bs-brief");if(b){$("#brief").value=b;sessionStorage.removeItem("bs-brief");}}catch(_){}syncTogs();step=1;setTimeout(goQuote,60);}};
fromHash();addEventListener("hashchange",fromHash);

$("#askForm").addEventListener("submit",e=>{
  e.preventDefault();
  const t=$("#askBox").value.trim();
  if(t){$("#brief").value=t;step=2;}else{step=1;}
  goQuote();
  setTimeout(()=>(step===2?$("#qty"):$("#p0")).focus({preventScroll:true}),500);
});
const picked=()=>[...document.querySelectorAll('#tiles input:checked')].map(i=>i.value);
const valid=()=>{
  if(step===1&&!picked().length)return"Choose at least one option, or pick Something else.";
  if(step===2&&!$("#brief").value.trim())return"Tell us a little about what you need.";
  if(step===2&&$("#art").files[0]&&$("#art").files[0].size>8e6)return"That file is over 8MB. Please send a smaller version, or leave it off and we’ll ask for it.";
  if(step===3){if(!$("#name").value.trim())return"Please add your name.";if(!/^\S+@\S+\.\S+$/.test($("#email").value.trim()))return"Please add a valid email address.";}
  return"";
};
const summary=()=>{
  const f=$("#art").files[0];
  const w=$("#when").value?new Date($("#when").value).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"Not set";
  return["Products: "+(picked().join(", ")||"Not chosen"),"Brief: "+$("#brief").value.trim(),"Quantity: "+($("#qty").value.trim()||"Not set"),"Needed by: "+w,"Artwork: "+(f?f.name:"None attached"),"Name: "+$("#name").value.trim(),"Business: "+($("#biz").value.trim()||"Not given"),"Email: "+$("#email").value.trim(),"Phone: "+($("#tel").value.trim()||"Not given"),"Contact by: "+$("#pref").value].join("\n");
};
const finish=(sent)=>{
  $("#sum").textContent=summary();
  document.querySelectorAll("#qForm fieldset").forEach(f=>f.classList.remove("show"));
  $("#navb").hidden=true;$("#err").textContent="";
  $("#stepName").textContent=sent?"Sent":"Not sent yet";
  document.querySelectorAll(".prog i").forEach(p=>p.classList.add("on"));
  if(!sent){$("#doneH").textContent="We couldn’t send that just now";$("#doneP").textContent="Please copy your request below and send it to beseenonlineservices@gmail.com or WhatsApp 07907 716495, and we’ll get straight back to you.";}
  $("#done").classList.add("show");
};
$("#qForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const m=valid();if(m){$("#err").textContent=m;return;}
  if(step<3){step++;show();return;}
  const btn=$("#next");btn.disabled=true;btn.textContent="Sending…";
  /* Sent by the form service (formsubmit.co), which then shows our thanks page. */
  $("#qForm").submit();
});
$("#back").addEventListener("click",()=>{if(step>1){step--;show();}});
$("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#sum").textContent);$("#copy").textContent="Copied";}catch(_){$("#copy").textContent="Select the text to copy";}});
$("#again").addEventListener("click",()=>{$("#qForm").reset();step=1;$("#done").classList.remove("show");$("#navb").hidden=false;$("#doneH").textContent="Thanks, your request is on its way";$("#doneP").textContent="We’ll be in touch soon. Here’s a copy of what you sent.";syncTogs();show();});
}
