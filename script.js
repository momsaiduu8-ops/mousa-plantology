const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
let language="ar";
document.getElementById("langSwitch").addEventListener("click",()=>{
  language=language==="ar"?"en":"ar";
  document.documentElement.lang=language;
  document.documentElement.dir=language==="ar"?"rtl":"ltr";
  document.body.dir=language==="ar"?"rtl":"ltr";
  document.getElementById("langSwitch").textContent=language==="ar"?"EN":"عربي";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{
    el.innerHTML=el.getAttribute(language==="ar"?"data-ar":"data-en");
  });
});
