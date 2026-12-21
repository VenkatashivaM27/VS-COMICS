const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav-links");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));}

// Comic library search, filters and issue detail modal
const comicSearch=document.getElementById("comicSearch");
const comicCards=[...document.querySelectorAll(".comic-card")];
const filterButtons=[...document.querySelectorAll(".filter-btn")];
const emptyState=document.getElementById("emptyState");
let activeComicFilter="all";
function filterComicCards(){
 const term=(comicSearch?.value||"").trim().toLowerCase();
 let visible=0;
 comicCards.forEach(card=>{
  const statusMatch=activeComicFilter==="all"||card.dataset.status===activeComicFilter;
  const searchText=(card.dataset.search+" "+card.innerText).toLowerCase();
  const searchMatch=!term||searchText.includes(term);
  const show=statusMatch&&searchMatch;
  card.hidden=!show;
  if(show)visible++;
 });
 if(emptyState)emptyState.hidden=visible!==0;
}
filterButtons.forEach(button=>button.addEventListener("click",()=>{
 activeComicFilter=button.dataset.filter;
 filterButtons.forEach(item=>item.classList.toggle("active",item===button));
 filterComicCards();
}));
comicSearch?.addEventListener("input",filterComicCards);
const comicModal=document.getElementById("comicModal");
const modalTitle=document.getElementById("modalTitle");
const modalDesc=document.getElementById("modalDesc");
document.querySelectorAll(".details-btn").forEach(button=>button.addEventListener("click",()=>{
 if(!comicModal)return;
 modalTitle.textContent=button.dataset.title||"Comic collection";
 modalDesc.textContent=button.dataset.desc||"Collection details coming soon.";
 comicModal.classList.add("open");
 comicModal.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
}));
function closeComicModal(){
 if(!comicModal)return;
 comicModal.classList.remove("open");
 comicModal.setAttribute("aria-hidden","true");
 document.body.style.overflow="";
}
comicModal?.querySelectorAll("[data-close]").forEach(item=>item.addEventListener("click",closeComicModal));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeComicModal();});
