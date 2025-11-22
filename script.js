/* ---------------- ASSET PATHS ---------------- */
const profilePicPath = "profile.jpg";
const resumePdfPath = "resume.pdf";
const encodedResume = encodeURI(resumePdfPath);

/* ---------------- PROFILE DATA ---------------- */
const profile = {
  name: "Pedaballi Giridhar Reddy",
  title: "Java Full-Stack Developer",
  email: "pedaballigirireddy@gmail.com",
  phone: "+91 77024 72935",
  phoneTel: "+917702472935",
  location: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/pedaballi-giri-reddy/"
};

/* ---------------- SKILLS ---------------- */
const skills = [
  { name: "Java", pct: 80 },
  { name: "Spring Boot", pct: 75 },
  { name: "React", pct: 65 },
  { name: "SQL / MySQL", pct: 80 },
  { name: "HTML / CSS", pct: 85 },
  { name: "Git & GitHub", pct: 80 },
];

/* ---------------- PROJECTS ---------------- */
const projects = [
  {
    title: "Personal Portfolio Website",
    description: "Responsive portfolio showcasing projects and contact details.",
    tags: ["React", "HTML", "CSS"]
  },
  {
    title: "Library Management System",
    description: "Spring Boot + MySQL project with role-based access.",
    tags: ["Java", "Spring Boot", "MySQL"]
  },
  {
    title: "E-Commerce Platform (Demo)",
    description: "Product catalog, cart, and checkout flow.",
    tags: ["Java", "React", "REST"]
  },
  {
    title: "Expense Tracker",
    description: "Full-stack tracker with charts and authentication.",
    tags: ["Java", "Spring Boot", "React"]
  },
  {
    title: "Student Portal",
    description: "Course enrollment, grades, and notifications.",
    tags: ["Java", "Spring MVC", "MySQL"]
  },
  {
    title: "Task Manager (Kanban)",
    description: "Drag-and-drop task board with labels and due dates.",
    tags: ["React", "HTML5", "CSS3"]
  }
];

/* ---------------- CERTIFICATIONS ---------------- */
const certifications = [
  "Java Programming – Udemy / Geekster / Great Learning",
  "SQL & Data Science – Great Learning",
  "NPTEL – Industry 4.0 and Industrial IoT",
];

/* ---------------- EXPERIENCE ---------------- */
const experience = [
  {
    role: "Java Full Stack Development Intern",
    org: "Beasent Technologies",
    date: "Jun 2024",
    bullets: [
      "Developed Spring Boot APIs and integrated React frontends.",
      "Collaborated in Agile team to resolve issues and deploy features."
    ]
  },
  {
    role: "Open Source Contributor / Freelance",
    org: "Personal Projects",
    date: "2024 — Present",
    bullets: [
      "Contributed bug fixes and features to Java/React open-source projects.",
      "Built dashboards and admin panels for local clients."
    ]
  }
];

/* ---------------- RENDER CONTENT ---------------- */

// HERO
document.getElementById("heroName").textContent = profile.name;
document.getElementById("heroTitle").textContent = profile.title;
document.getElementById("headerRole").textContent = profile.title;
document.getElementById("profilePic").src = profilePicPath;

// RESUME / PDF LINKS
document.getElementById("downloadCV").href = encodedResume;
document.getElementById("downloadResume").href = encodedResume;
document.getElementById("downloadCV2").href = encodedResume;
document.getElementById("openPdf").href = encodedResume;

// SOCIAL LINKS
document.getElementById("lnk").href = profile.linkedin;
document.getElementById("mail").href = "mailto:" + profile.email;
document.getElementById("phone").href = "tel:" + profile.phoneTel;

// ABOUT CONTACT
document.getElementById("contactEmail").textContent = profile.email;
document.getElementById("contactPhone").textContent = profile.phone;
document.getElementById("contactLocation").textContent = profile.location;
document.getElementById("linkedinProfile").href = profile.linkedin;

// SIDE CONTACT
document.getElementById("panelEmail").textContent = profile.email;
document.getElementById("panelPhone").textContent = profile.phone;

/* ---------------- RENDER CERTIFICATIONS ---------------- */
const certsEl = document.getElementById("certs");
certifications.forEach(c => {
  const div = document.createElement("div");
  div.textContent = c;
  certsEl.appendChild(div);
});

/* ---------------- RENDER SKILLS ---------------- */
const skillsGrid = document.getElementById("skillsGrid");
skills.forEach(s => {
  const card = document.createElement("div");
  card.className = "skill-card card-tilt";
  card.innerHTML = `
    <div style="display:flex; justify-content:space-between;">
      <div style="font-weight:700; color:var(--heading)">${s.name}</div>
      <div style="color:var(--muted)">${s.pct}%</div>
    </div>
    <div style="height:10px; background:#f1f5f9; border-radius:999px; margin-top:10px;">
      <div style="height:100%; width:${s.pct}%; 
        background:linear-gradient(90deg,var(--accent-from),var(--accent-to));
        border-radius:999px"></div>
    </div>
  `;
  skillsGrid.appendChild(card);
});

/* ---------------- RENDER PROJECTS ---------------- */
const projectsGrid = document.getElementById("projectsGrid");
projects.forEach(p => {
  const el = document.createElement("div");
  el.className = "project-card card-tilt";

  const tagsHtml = p.tags.map(t => `<span class="tag">${t}</span>`).join("");

  el.innerHTML = `
    <div class="project-preview">Preview</div>
    <div class="project-title">${p.title}</div>
    <div class="project-desc">${p.description}</div>
    <div class="project-tags">${tagsHtml}</div>
    <div class="project-btns">
      <a href="#" class="btn" style="background:var(--accent-from); border-radius:40px;">Code</a>
      <a href="#" class="btn" style="background:linear-gradient(90deg,var(--accent-from),var(--accent-to)); border-radius:40px;">Demo</a>
    </div>
  `;
  projectsGrid.appendChild(el);
});

/* ---------------- RENDER EXPERIENCE ---------------- */
const experienceList = document.getElementById("experienceList");
experience.forEach(e => {
  const div = document.createElement("div");
  div.className = "panel card-tilt";

  const bullets = e.bullets.map(b => `<li>${b}</li>`).join("");

  div.innerHTML = `
    <div style="display:flex; justify-content:space-between;">
      <div>
        <div class="exp-title">${e.role}</div>
        <div class="exp-org">${e.org} — ${e.date}</div>
      </div>
    </div>
    <ul class="exp-list">${bullets}</ul>
  `;
  experienceList.appendChild(div);
});

/* ---------------- SEND BUTTON ---------------- */
document.getElementById("sendBtn").addEventListener("click", () => {
  alert("Demo: Message not sent. I can integrate EmailJS if you want!");
});

/* ---------------- THEME TOGGLE (DAY/NIGHT) ---------------- */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌤️";
});

/* ---------------- FIX DOWNLOAD PDF ---------------- */
document.getElementById("downloadCV2").addEventListener("click", function () {
  this.href = encodedResume;
});
