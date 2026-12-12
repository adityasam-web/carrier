const jobs = [
 {title:"Frontend Developer",company:"PixelCraft Studio",category:"Development",location:"Pune, India",type:"Full-time",salary:"₹3.5–5 LPA",logo:"P",color:"#eee8ff",ink:"#7956d4"},
 {title:"UI/UX Designer",company:"Northstar Creative",category:"Design",location:"Remote",type:"Full-time",salary:"₹4–6 LPA",logo:"N",color:"#e5f5ef",ink:"#319b75"},
 {title:"Python Developer Intern",company:"CodeHarbor",category:"Development",location:"Bengaluru, India",type:"Internship",salary:"₹12k–18k/mo",logo:"C",color:"#fff0df",ink:"#d58a39"},
 {title:"Digital Marketing Associate",company:"BrightSide Media",category:"Marketing",location:"Mumbai, India",type:"Full-time",salary:"₹3–4 LPA",logo:"B",color:"#ffe9ec",ink:"#d76d7d"},
 {title:"Junior Data Analyst",company:"MetricWorks",category:"Data",location:"Pune, India",type:"Full-time",salary:"₹4–5.5 LPA",logo:"M",color:"#e8f0ff",ink:"#5b83ce"},
 {title:"React Developer Intern",company:"Launchpad Labs",category:"Development",location:"Remote",type:"Internship",salary:"₹10k–15k/mo",logo:"L",color:"#f1eafa",ink:"#986cc8"}
];
const grid=document.getElementById("jobGrid"), empty=document.getElementById("emptyState");
let activeFilter="All", searchTerm="", locationTerm="";
function renderJobs(){
 const filtered=jobs.filter(j=>(activeFilter==="All"||j.category===activeFilter)&&
  (j.title+" "+j.company+" "+j.category).toLowerCase().includes(searchTerm.toLowerCase())&&
  (!locationTerm||j.location.toLowerCase().includes(locationTerm.toLowerCase())));
 grid.innerHTML=filtered.map((j,i)=>`<article class="job-card"><div class="job-top"><div class="company-logo" style="background:${j.color};color:${j.ink}">${j.logo}</div><button class="save-btn" aria-label="Save job" data-save="${i}">♡</button></div><h3>${j.title}</h3><div class="company">${j.company}</div><div class="job-meta"><span>⌖ ${j.location}</span><span>◷ ${j.type}</span></div><div class="job-footer"><div class="salary">${j.salary}<small>Estimated compensation</small></div><button class="apply-btn" data-apply="${j.title}">Apply now ↗</button></div></article>`).join("");
 empty.classList.toggle("hidden",filtered.length!==0);
}
renderJobs();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");activeFilter=b.dataset.filter;renderJobs()}));
document.getElementById("searchBtn").addEventListener("click",()=>{searchTerm=document.getElementById("searchInput").value;locationTerm=document.getElementById("locationSelect").value;renderJobs();document.getElementById("jobs").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll(".tag").forEach(b=>b.addEventListener("click",()=>{document.getElementById("searchInput").value=b.dataset.search;searchTerm=b.dataset.search;renderJobs();document.getElementById("jobs").scrollIntoView({behavior:"smooth"})}));
document.getElementById("viewAll").addEventListener("click",()=>{activeFilter="All";searchTerm="";locationTerm="";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));document.getElementById("searchInput").value="";document.getElementById("locationSelect").value="";renderJobs()});
const toast=document.getElementById("toast");let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
grid.addEventListener("click",e=>{const save=e.target.closest("[data-save]");if(save){save.classList.toggle("saved");save.textContent=save.classList.contains("saved")?"♥":"♡";notify(save.classList.contains("saved")?"Job saved to your list":"Job removed from saved list")}const apply=e.target.closest("[data-apply]");if(apply)notify("Demo: sign in to apply for "+apply.dataset.apply)});
const modal=document.getElementById("modal"), title=document.getElementById("modalTitle"), desc=document.getElementById("modalText");
function openModal(kind){title.textContent=kind==="signup"?"Create your account":"Welcome back";desc.textContent="This is a frontend demo. Connect a backend to enable real accounts.";modal.classList.remove("hidden")}
document.getElementById("loginBtn").onclick=()=>openModal("login");document.getElementById("signupBtn").onclick=()=>openModal("signup");document.getElementById("modalClose").onclick=()=>modal.classList.add("hidden");modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")});document.getElementById("modalSubmit").onclick=()=>{modal.classList.add("hidden");notify("Demo form only — backend connection required")};
document.getElementById("ctaBtn").onclick=()=>document.getElementById("jobs").scrollIntoView({behavior:"smooth"});
document.getElementById("menuBtn").onclick=()=>document.querySelector(".topbar").classList.toggle("nav-open");
