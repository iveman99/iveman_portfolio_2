const canvas = document.querySelector("#neural-canvas");
const ctx = canvas.getContext("2d");
const commandTrigger = document.querySelector(".command-trigger");
const bootPercent = document.querySelector(".boot-window strong");
const palette = document.querySelector(".command-palette");
const contactSection = document.querySelector("#contact");
const paletteLinks = document.querySelectorAll(".command-palette a");
const revealEls = document.querySelectorAll(".reveal");
const countEls = document.querySelectorAll("[data-count]");
const projectTabs = document.querySelectorAll(".project-tab");
const projectCategory = document.querySelector("#project-category");
const projectTitle = document.querySelector("#project-title");
const projectDescription = document.querySelector("#project-description");
const projectHighlights = document.querySelector("#project-highlights");
const projectLinks = document.querySelector("#project-links");

const projects = [
  {
    category: "AI Systems / RAG / Enterprise Knowledge Management",
    title: "Enterprise AI Knowledge Assistant (PrivateGPT)",
    description:
      "An enterprise-grade AI knowledge assistant designed to help employees interact with organizational knowledge through natural language. The platform combines Retrieval-Augmented Generation (RAG), role-based access control, and document intelligence to provide secure, source-cited answers from internal company documents.",
    highlights: [
      "Role-based document access",
      "RAG architecture",
      "Source-cited responses",
      "Enterprise knowledge search",
      "Internal AI assistant simulation",
    ],
    links: [
      ["Live Demo", "https://privategpt-iveman.vercel.app/"],
      ["GitHub", "https://github.com/iveman99/enterprise-ai-assistant"],
      ["Case Study", "https://www.linkedin.com/posts/veman-chippa_privategpt-enterpriseai-generativeai-ugcPost-7459507015795621889-bUCl/"],
    ],
  },
  {
    category: "Product Development / Leadership / SEO",
    title: "Enigma Tech Fest Platform",
    description:
      "Official website and digital platform built for Enigma, a University of Mumbai technology festival. Led the project from concept to deployment while managing execution, stakeholder coordination, branding, registrations, and digital presence. Successfully achieved first-page Google rankings for multiple event-related keywords.",
    highlights: [
      "Built entire platform from scratch",
      "Led event execution",
      "SEO optimization",
      "University recognition",
      "End-to-end ownership",
    ],
    links: [
      ["Live Website", "https://enigmaudcs.in"],
      ["GitHub", "https://github.com/iveman99/enigma-event"],
      ["Case Study", "https://www.linkedin.com/posts/veman-chippa_enigma-universityofmumbai-techfest-ugcPost-7445395075657994241-PQ5S/"],
    ],
  },
  {
    category: "Digital Experience / Interactive Storytelling",
    title: "Leo Club Interactive Digital Docket",
    description:
      "Reimagined a traditional annual PDF docket as a fully interactive web experience. The project transformed organizational achievements, leadership initiatives, service activities, and impact stories into an immersive digital presentation designed for exploration rather than static reading.",
    highlights: [
      "Interactive annual report",
      "Story-driven experience",
      "Modern web presentation",
      "Organizational branding",
      "Community impact showcase",
    ],
    links: [
      ["Live Website", "https://leo-club-of-bhiwandi-docket.vercel.app/"],
      ["GitHub", "https://github.com/iveman99/Leo-Club-Of-Bhiwandi"],
      ["Case Study", "https://www.linkedin.com/posts/veman-chippa_leoclub-leoclubofbhiwandi-leodistrict3231a2-ugcPost-7444023045750431744-HA_O/"],
    ],
  },
  {
    category: "Machine Learning / Recommendation Systems",
    title: "BookSenseAI",
    description:
      "An AI-powered book recommendation platform built using collaborative filtering and cosine similarity models. The system helps users discover books through personalized recommendations while demonstrating machine learning deployment, model serving, and production-ready application development.",
    highlights: [
      "Recommendation engine",
      "Machine learning deployment",
      "Automated model loading",
      "Full-stack implementation",
      "Production hosting",
    ],
    links: [
      ["Live Website", "https://iveman-booksenseai-berf.onrender.com/"],
      ["GitHub", "https://github.com/iveman99/Book-Recommender-System"],
      ["Case Study", "https://www.linkedin.com/posts/veman-chippa_machinelearning-datascience-flask-activity-7397224331639959552-m35Q"],
    ],
  },
  {
    category: "Data Analytics / Business Intelligence",
    title: "Ola Analytics Dashboard",
    description:
      "Interactive analytics dashboard built to transform ride data into actionable business insights. Tracks operational performance, revenue metrics, customer ratings, and location-level trends to support data-driven decision making.",
    highlights: [
      "Business intelligence",
      "KPI tracking",
      "Data visualization",
      "Dashboard design",
      "Executive reporting",
    ],
    links: [
      ["GitHub", "https://github.com/iveman99/Ola-Dashboard-Project"],
      ["Case Study", "https://www.linkedin.com/posts/veman-chippa_exceldashboard-dataanalytics-oladashboard-activity-7391074167544119296-bKE7"],
    ],
  },
];

let width = 0;
let height = 0;
let particles = [];
let frame;
let lastDraw = 0;
let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let pointerActive = false;
let particleBoost = false;

function runBootCounter() {
  if (!bootPercent) return;

  const start = performance.now();
  const duration = 900;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    bootPercent.textContent = `${Math.round(progress * 100).toString().padStart(2, "0")}%`;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const density = particleBoost ? 15000 : 28000;
  const cap = particleBoost ? 76 : 44;
  const particleCount = Math.min(cap, Math.floor((width * height) / density));
  particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.4 + 0.7,
  }));
}

function draw(now = 0) {
  if (now - lastDraw < 33) {
    frame = requestAnimationFrame(draw);
    return;
  }

  lastDraw = now;
  ctx.clearRect(0, 0, width, height);

  for (const particle of particles) {
    if (pointerActive) {
      const dx = particle.x - pointerX;
      const dy = particle.y - pointerY;
      const distance = Math.hypot(dx, dy);

      if (distance < 180) {
        const force = (1 - distance / 180) * 0.018;
        particle.vx += dx * force * 0.01;
        particle.vy += dy * force * 0.01;
      }
    }

    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.995;
    particle.vy *= 0.995;

    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;
  }

  for (let i = 0; i < particles.length; i += 1) {
    const a = particles[i];

    for (let j = i + 1; j < Math.min(i + 5, particles.length); j += 1) {
      const b = particles[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);

      if (distance < 180) {
        ctx.strokeStyle = `rgba(38, 255, 216, ${(1 - distance / 180) * 0.16})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  for (const particle of particles) {
    ctx.fillStyle = "rgba(215, 255, 55, 0.72)";
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();
  }

  frame = requestAnimationFrame(draw);
}

function animateCounter(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 900;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toString().padStart(3, "0");
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function renderProject(index) {
  const project = projects[index];
  if (!project || !projectTitle || !projectDescription || !projectCategory || !projectHighlights || !projectLinks) return;

  projectCategory.textContent = project.category;
  projectTitle.textContent = project.title;
  projectDescription.textContent = project.description;
  projectHighlights.innerHTML = project.highlights.map((item) => `<span>${item}</span>`).join("");
  projectLinks.innerHTML = project.links
    .map(([label, href]) => `<a href="${href}" target="_blank" rel="noreferrer">${label}</a>`)
    .join("");

  projectTabs.forEach((tab) => {
    tab.classList.toggle("is-active", Number(tab.dataset.project) === index);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  },
  { threshold: 0.1 }
);

const countObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animateCounter(entry.target);
      countObserver.unobserve(entry.target);
    }
  },
  { threshold: 0.55 }
);

const contactObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      particleBoost = entry.isIntersecting;
      resizeCanvas();
    }
  },
  { threshold: 0.45 }
);

revealEls.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
  revealObserver.observe(el);
});

countEls.forEach((el) => countObserver.observe(el));

projectTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    renderProject(Number(tab.dataset.project));
  });
});

if (contactSection) {
  contactObserver.observe(contactSection);
}

function togglePalette(force) {
  document.body.classList.toggle("palette-open", force ?? !document.body.classList.contains("palette-open"));
}

commandTrigger.addEventListener("click", () => togglePalette());

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !document.body.classList.contains("palette-open")) {
    event.preventDefault();
    togglePalette(true);
  }

  if (event.key === "Escape") {
    togglePalette(false);
  }
});

palette.addEventListener("click", (event) => {
  if (event.target === palette) togglePalette(false);
});

paletteLinks.forEach((link) => {
  link.addEventListener("click", () => togglePalette(false));
});

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  pointerActive = true;
});

window.addEventListener("pointerleave", () => {
  pointerActive = false;
});

window.addEventListener("resize", resizeCanvas);
runBootCounter();
resizeCanvas();
draw();

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(frame);
});
