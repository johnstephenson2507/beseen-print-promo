{
const b=document.querySelector(".menu"),n=document.getElementById("nav");
if(b&&n){
  b.addEventListener("click",()=>{const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",o);n.classList.toggle("open",o);});
  n.addEventListener("click",e=>{if(e.target.closest("a")){b.setAttribute("aria-expanded","false");n.classList.remove("open");}});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&n.classList.contains("open")){b.setAttribute("aria-expanded","false");n.classList.remove("open");b.focus();}});
}
const y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
}
