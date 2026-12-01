
const nav=document.querySelector(".site-nav"),menu=document.querySelector(".mobile-menu"),button=document.querySelector(".menu-btn");
addEventListener("scroll",()=>nav&&nav.classList.toggle("scrolled",scrollY>24),{passive:true});
button?.addEventListener("click",()=>{const open=menu.classList.toggle("open");button.setAttribute("aria-expanded",String(open));button.textContent=open?"×":"☰"});
menu?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".nav-dropdown>button").forEach(btn=>btn.addEventListener("click",e=>{e.stopPropagation();const drop=btn.closest(".nav-dropdown");const open=drop.classList.toggle("open");btn.setAttribute("aria-expanded",String(open))}));
addEventListener("click",()=>document.querySelectorAll(".nav-dropdown.open").forEach(drop=>{drop.classList.remove("open");drop.querySelector("button")?.setAttribute("aria-expanded","false")}));
