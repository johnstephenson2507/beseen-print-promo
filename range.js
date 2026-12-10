/* Free mock-up form on the "Our range" page: checks the basics, then the form service (formsubmit.co) sends it. */
{
const f=document.getElementById("mForm"),e=document.getElementById("mErr"),$=id=>document.getElementById(id);
f.addEventListener("submit",ev=>{
  const logo=$("mLogo").files[0];
  const m=!$("mFor").value?"Please choose what it’s for.":!$("mName").value.trim()?"Please add your name.":!/^\S+@\S+\.\S+$/.test($("mEmail").value.trim())?"Please add a valid email address.":logo&&logo.size>8e6?"That file is over 8MB. Please send a smaller version, or leave it off and we’ll ask for it.":"";
  if(m){ev.preventDefault();e.textContent=m;return;}
  e.textContent="";$("mSend").disabled=true;$("mSend").textContent="Sending…";
});
}
