
const projects = [
  {name:"MAGIC", category:"Tools", icon:"✦", description:"A creative browser-based experience made to turn simple ideas into something magical.", status:"Coming Soon"},
  {name:"MY MUSIC", category:"Apps", icon:"♫", description:"A personal music experience for enjoying your own offline music collection.", status:"Coming Soon"},
  {name:"HAND TRACKING 3D", category:"Experiments", icon:"✋", description:"An interactive 3D experience controlled through hand gestures and your camera.", status:"Coming Soon"},
  {name:"STUDY TRACKER", category:"Apps", icon:"▤", description:"A NEET preparation companion for study sessions, daily tasks, mock tests and progress.", status:"Available", link:"study-tracker/"}
];

const grid = document.getElementById("projectGrid");
const search = document.getElementById("projectSearch");
const count = document.getElementById("projectCount");
let activeFilter = "All";

function renderProjects(){
  const term = search.value.trim().toLowerCase();

  const visible = projects.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) ||
     p.description.toLowerCase().includes(term))
  );

  count.textContent = String(visible.length).padStart(2,"0");

  grid.innerHTML = visible.length
    ? visible.map(p => {
        const content = `
          <div class="project-icon">${p.icon}</div>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="card-bottom">
            <span class="category">${p.category}</span>
            <span class="status">${p.status}</span>
          </div>`;

        return p.link
          ? `<a class="project-card glass" href="${p.link}" style="color:inherit;text-decoration:none;" aria-label="Open ${p.name}">${content}</a>`
          : `<article class="project-card glass">${content}</article>`;
      }).join("")
    : `<p class="collection-note">No projects found. Try another search.</p>`;
}

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("button[data-filter]");
  if(!btn) return;

  activeFilter = btn.dataset.filter;
  document.querySelectorAll(".filter").forEach(b =>
    b.classList.toggle("active", b === btn)
  );

  renderProjects();
});

search.addEventListener("input", renderProjects);

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderProjects();
