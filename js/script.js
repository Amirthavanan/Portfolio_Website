/* ==========================================================================
   CONFIG — edit these to personalize
   ========================================================================== */
const GITHUB_USERNAME = "Amirthavanan"; // e.g. "amirthavanan" — leave blank to skip live fetch
const EMAILJS_SERVICE_ID = "service_9i37tcj";
const EMAILJS_TEMPLATE_ID = "template_8alnzkj";
const EMAILJS_PUBLIC_KEY = "c_rTWRNKobCVioMRM";

/* ==========================================================================
   LOADER
   ========================================================================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 500);
});

/* ==========================================================================
   AOS INIT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 60, easing: "ease-out-cubic" });
});

/* ==========================================================================
   CURSOR GLOW (desktop only)
   ========================================================================== */
const cursorGlow = document.getElementById("cursorGlow");
const hasHover = window.matchMedia("(hover: hover)").matches;
if (hasHover && cursorGlow) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  });
}

/* Magnetic buttons */
document.querySelectorAll(".btn").forEach((btn) => {
  btn.classList.add("magnetic");
  if (!hasHover) return;
  btn.addEventListener("mousemove", (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  });
  btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
});

/* ==========================================================================
   SCROLL PROGRESS + NAVBAR ACTIVE LINK + BACK TO TOP
   ========================================================================== */
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("section[id], header[id]");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  scrollProgress.style.width = pct + "%";

  backToTop.classList.toggle("show", h.scrollTop > 500);

  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* Collapse mobile menu after clicking a link */
document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

/* ==========================================================================
   THEME TOGGLE (dark default / light simplified)
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const htmlEl = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeIcon.className = theme === "dark" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
  localStorage.setItem("portfolio-theme", theme);
}
applyTheme(localStorage.getItem("portfolio-theme") || "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* ==========================================================================
   TYPED.JS — HERO ROTATING TITLES
   ========================================================================== */
if (window.Typed) {
  new Typed("#typed-titles", {
    strings: [
      "AI Engineer",
      "Generative AI Engineer",
      "Machine Learning Engineer",
      "Agentic AI Developer",
      "LLM Engineer",
      "Backend AI Developer",
    ],
    typeSpeed: 45,
    backSpeed: 25,
    backDelay: 1400,
    loop: true,
    smartBackspace: true,
  });
}

/* ==========================================================================
   NEURAL NETWORK CANVAS BACKGROUND
   ========================================================================== */
(function neuralBackground() {
  const canvas = document.getElementById("neuralCanvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, nodes;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeNodes() {
    const count = w < 768 ? 32 : 60;
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(79,140,255,${0.15 * (1 - dist / 140)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    // nodes
    nodes.forEach((n) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,212,255,0.65)";
      ctx.fill();
      if (!reduceMotion) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => { resize(); makeNodes(); });
  resize();
  makeNodes();
  draw();
})();

/* ==========================================================================
   TECH STACK DATA + RENDER + FILTER + ANIMATED BARS
   ========================================================================== */
const techStack = [
  { name: "Python", icon: "bi-filetype-py", level: 90, cat: "lang" },
  { name: "SQL", icon: "bi-database-fill", level: 88, cat: "lang" },
  { name: "JavaScript", icon: "bi-filetype-js", level: 72, cat: "lang" },
  { name: "TypeScript", icon: "bi-filetype-tsx", level: 70, cat: "lang" },

  { name: "Scikit-learn", icon: "bi-cpu-fill", level: 85, cat: "ml" },
  { name: "Pandas", icon: "bi-table", level: 90, cat: "ml" },
  { name: "NumPy", icon: "bi-grid-3x3", level: 85, cat: "ml" },
  { name: "Matplotlib", icon: "bi-bar-chart-line-fill", level: 82, cat: "ml" },
  { name: "Seaborn", icon: "bi-graph-up", level: 80, cat: "ml" },

  { name: "LangChain", icon: "bi-link-45deg", level: 85, cat: "genai" },
  { name: "LangGraph", icon: "bi-share-fill", level: 80, cat: "genai" },
  { name: "CrewAI", icon: "bi-people-fill", level: 72, cat: "genai" },
  { name: "OpenAI", icon: "bi-stars", level: 80, cat: "genai" },
  { name: "Claude", icon: "bi-stars", level: 82, cat: "genai" },
  { name: "Gemini", icon: "bi-stars", level: 75, cat: "genai" },
  { name: "Ollama / Llama 3", icon: "bi-box-fill", level: 78, cat: "genai" },
  { name: "RAG", icon: "bi-diagram-3-fill", level: 85, cat: "genai" },
  { name: "Prompt Engineering", icon: "bi-chat-square-text-fill", level: 88, cat: "genai" },
  { name: "Embeddings", icon: "bi-grid-1x2-fill", level: 82, cat: "genai" },
  { name: "FAISS", icon: "bi-search", level: 82, cat: "genai" },
  { name: "BM25", icon: "bi-sort-alpha-down", level: 78, cat: "genai" },
  { name: "pgvector", icon: "bi-hdd-stack-fill", level: 75, cat: "genai" },

  { name: "FastAPI", icon: "bi-lightning-charge-fill", level: 85, cat: "backend" },
  { name: "Django", icon: "bi-server", level: 65, cat: "backend" },
  { name: "REST APIs", icon: "bi-plug-fill", level: 85, cat: "backend" },

  { name: "MySQL", icon: "bi-database-fill", level: 85, cat: "data" },
  { name: "PostgreSQL", icon: "bi-database-fill-gear", level: 78, cat: "data" },
  { name: "Redis", icon: "bi-lightning-fill", level: 72, cat: "data" },
  { name: "SQLAlchemy", icon: "bi-diagram-2-fill", level: 78, cat: "data" },

  { name: "Docker", icon: "bi-box-seam-fill", level: 75, cat: "deploy" },
  { name: "Azure ML", icon: "bi-cloud-fill", level: 72, cat: "deploy" },
  { name: "Azure AI Studio", icon: "bi-cloud-arrow-up-fill", level: 70, cat: "deploy" },
  { name: "GitHub Actions", icon: "bi-github", level: 70, cat: "deploy" },
  { name: "CI/CD", icon: "bi-arrow-repeat", level: 68, cat: "deploy" },

  { name: "React", icon: "bi-braces-asterisk", level: 70, cat: "front" },
  { name: "Tailwind CSS", icon: "bi-palette-fill", level: 72, cat: "front" },
  { name: "TypeScript", icon: "bi-filetype-tsx", level: 70, cat: "front" },
  { name: "Streamlit", icon: "bi-app-indicator", level: 85, cat: "front" },

  { name: "Power BI", icon: "bi-bar-chart-fill", level: 90, cat: "analytics" },
  { name: "Tableau", icon: "bi-columns-gap", level: 75, cat: "analytics" },
  { name: "Excel", icon: "bi-file-earmark-spreadsheet-fill", level: 88, cat: "analytics" },
];

const stackGrid = document.getElementById("stackGrid");

function renderStack(filter = "all") {
  stackGrid.innerHTML = "";
  techStack
    .filter((t) => filter === "all" || t.cat === filter)
    .forEach((t, i) => {
      const col = document.createElement("div");
      col.className = "col-6 col-md-4 col-lg-3";
      col.setAttribute("data-aos", "fade-up");
      col.setAttribute("data-aos-delay", String((i % 8) * 40));
      col.innerHTML = `
        <div class="tech-card">
          <i class="bi ${t.icon} tech-icon"></i>
          <p class="tech-name mb-2">${t.name}</p>
          <div class="tech-bar"><div class="tech-bar-fill" data-level="${t.level}"></div></div>
        </div>`;
      stackGrid.appendChild(col);
    });

  if (window.AOS) AOS.refreshHard();

  // animate bars in once visible
  const bars = stackGrid.querySelectorAll(".tech-bar-fill");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + "%";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  bars.forEach((b) => io.observe(b));
}
renderStack();

document.querySelectorAll(".stack-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".stack-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderStack(tab.dataset.cat);
  });
});

/* ==========================================================================
   PROJECTS DATA + RENDER
   ========================================================================== */
const projects = [
  {
    title: "Production-Grade RAG Application",
    tagline: "Hybrid retrieval with cross-encoder reranking",
    tech: ["FastAPI", "LangChain", "FAISS", "BM25", "Ollama / Llama 3", "Streamlit", "Docker"],
    github: "https://github.com/Amirthavanan/production-rag-application",
    demo: "https://appuction-rag-application-6ktoydvhiteyz37o47s6j5.streamlit.app/",
    challenge: "Pure dense retrieval missed keyword-exact matches; pure keyword search missed semantic matches.",
    solution: "Combined FAISS dense retrieval with BM25 sparse retrieval, then reranked candidates with a cross-encoder before passing context to Llama 3 via Ollama.",
    learning: "Retrieval quality, not model size, is usually the bottleneck in RAG systems — evaluation harnesses matter as much as the pipeline itself.",
  },
  // {
  //   title: "Multi-Agent HR Recruitment Platform",
  //   tagline: "Multi-tenant agentic SaaS with a 7-role RBAC system",
  //   tech: ["LangGraph", "pgvector", "FastAPI", "MySQL 8", "SQLAlchemy 2.0 (async)", "Redis", "Celery", "React/TS"],
  //   github: "#",
  //   demo: "#",
  //   challenge: "Coordinating multiple specialized agents (screening, scheduling, policy Q&A, attrition prediction, onboarding) without them stepping on each other.",
  //   solution: "Modeled the workflow as a LangGraph state machine with an orchestrator agent, async SQLAlchemy 2.0 for the data layer, and Celery/Redis for background jobs.",
  //   learning: "Agent orchestration is a systems-design problem first, a prompting problem second.",
  // },
  {
    title: "Insurance Charges Prediction",
    tagline: "Regression with full statistical diagnostics",
    tech: ["Python", "scikit-learn", "Statistics", "Streamlit"],
    github: "https://github.com/Amirthavanan/Insurance_prediction_Linear_regression",
    demo: "https://insurancepredictionlinearregression-fg8tciko66n5bgrkx4kujz.streamlit.app/",
    challenge: "Multicollinearity among predictors was distorting coefficient interpretation.",
    solution: "Ran VIF analysis to detect and address multicollinearity, validated assumptions via regression diagnostics, and benchmarked multiple models before deployment.",
    learning: "A model's business value depends on whether its assumptions actually hold, not just its test-set score.",
  },
  {
    title: "Email Spam Detection",
    tagline: "Classification with Logistic Regression & Naive Bayes",
    tech: ["Python", "scikit-learn", "NLTK", "Joblib", "Streamlit", "Pandas", "Numpy", "Github"],
    github: "https://github.com/Amirthavanan/Spam_detector/tree/main",
    demo: "https://spamdetector-bskx5deapqnxpghyywzvj8.streamlit.app/",
    challenge: "Ensuring consistent text preprocessing and model deployment without runtime dependency issues",
    solution: "Standardized the preprocessing pipeline, serialized the trained model and TF-IDF vectorizer using Joblib, and resolved deployment dependencies to enable reliable real-time predictions in the Streamlit application.",
    learning: "Learned how to build, evaluate, and deploy an end-to-end NLP-based spam email classifier using TF-IDF, Logistic Regression, and Streamlit while ensuring consistent preprocessing and reliable real-time predictions.",
  },
  {
    title: "Customer Preferences: Authorized vs. Unauthorized Two-Wheeler Service Centers",
    tagline: "MBA research — segmentation + predictive modeling on primary data",
    tech: ["K-Means Clustering", "Logistic Regression", "Survey Design", "Statistics"],
    // github: "#",
    // demo: "#",
    challenge: "Understanding why customers choose authorized vs. unauthorized service centers required both structured segmentation and a predictive lens.",
    solution: "Collected and cleaned survey data from 500+ respondents, used K-Means to segment customer types, then logistic regression to model choice drivers.",
    learning: "End-to-end research — from survey design to modeling — builds the same rigor that production data science demands.",
  },
  {
    title: "AI-Powered Sales Analytics Dashboard",
    tagline: "GenAI-assisted insights layer over a BI dashboard",
    tech: ["Gemini API", "SQLite (star schema)", "Power BI"],
    github: "https://github.com/Amirthavanan/FUTURE_DS_01",
    // demo: "#",
    challenge: "Static dashboards answer the questions you designed for, not the ones a stakeholder actually asks.",
    solution: "Modeled the dataset as a star schema in SQLite, then layered a Gemini-powered natural-language insights assistant on top of the Power BI dashboard.",
    learning: "Pairing a BI model with a GenAI layer turns a dashboard into something people can actually converse with.",
  },
  {
    title: "Maven Pizza Challenge",
    tagline: "BI-consultant-style operations dashboard",
    tech: ["Power BI", "DAX", "Data Modeling"],
    github: "https://github.com/Amirthavanan/Data-Anlaysis-project",
    // demo: "#",
    challenge: "Raw transactional data needed to become a decision-ready view of sales, product mix, and operations.",
    solution: "Built a Power BI dashboard with DAX measures covering sales trends, product-mix performance, and operational KPIs, framed as a BI-consultant deliverable.",
    learning: "The best dashboards are opinionated about which three numbers matter most on the first screen.",
  },
];

const projectsGrid = document.getElementById("projectsGrid");
projects.forEach((p, i) => {
  const githubLink = p.github && p.github !== "#" ? `<a href="${p.github}" target="_blank"><i class="bi bi-github"></i> Code</a>` : "";
  const demoLink = p.demo && p.demo !== "#" ? `<a href="${p.demo}" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Demo</a>` : "";
  const linksContainer = (githubLink || demoLink) ? `<div class="project-links d-flex gap-3 mb-1">${githubLink}${demoLink}</div>` : "";

  const col = document.createElement("div");
  col.className = "col-lg-6";
  col.setAttribute("data-aos", "fade-up");
  col.setAttribute("data-aos-delay", String((i % 2) * 120));
  col.innerHTML = `
    <div class="glass-card project-card">
      <div class="project-head">
        <div>
          <p class="project-title mb-0">${p.title}</p>
          <p class="project-tagline mb-0">${p.tagline}</p>
        </div>
        <i class="bi bi-cpu-fill" style="font-size:1.6rem;color:var(--accent);"></i>
      </div>
      <div class="mb-3">${p.tech.map((t) => `<span class="tech-chip">${t}</span>`).join("")}</div>
      ${linksContainer}
      <button class="case-toggle" type="button">
        <i class="bi bi-chevron-down"></i> View case study
      </button>
      <div class="case-body">
        <div class="case-block"><p class="case-label">Challenge</p><p class="body-text mb-0">${p.challenge}</p></div>
        <div class="case-block"><p class="case-label">Solution</p><p class="body-text mb-0">${p.solution}</p></div>
        <div class="case-block"><p class="case-label">Learning</p><p class="body-text mb-0">${p.learning}</p></div>
      </div>
    </div>`;
  projectsGrid.appendChild(col);

  const toggle = col.querySelector(".case-toggle");
  const body = col.querySelector(".case-body");
  toggle.addEventListener("click", () => {
    const open = body.classList.toggle("open");
    toggle.innerHTML = open
      ? '<i class="bi bi-chevron-up"></i> Hide case study'
      : '<i class="bi bi-chevron-down"></i> View case study';
  });
});


/* ==========================================================================
   RADAR CHART (Chart.js)
   ========================================================================== */
if (window.Chart) {
  const ctx = document.getElementById("radarChart");
  new Chart(ctx, {
    type: "radar",
    data: {
      labels: [
        "ML", "Deep Learning", "GenAI", "Backend",
        "Cloud", "Deployment", "Data Science", "Problem Solving", "Communication",
      ],
      datasets: [
        {
          label: "Capability",
          data: [85, 68, 84, 80, 70, 72, 88, 86, 82],
          backgroundColor: "rgba(79,140,255,0.18)",
          borderColor: "#00D4FF",
          pointBackgroundColor: "#7B61FF",
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          angleLines: { color: "rgba(255,255,255,0.1)" },
          grid: { color: "rgba(255,255,255,0.1)" },
          pointLabels: { color: "#D8DAE0", font: { family: "Inter", size: 11 } },
          ticks: { display: false, backdropColor: "transparent" },
          suggestedMin: 0,
          suggestedMax: 100,
        },
      },
    },
  });
}

/* ==========================================================================
   GITHUB STATS
   ========================================================================== */
(async function loadGithubStats() {
  const note = document.getElementById("ghNote");
  if (!GITHUB_USERNAME) return;
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (!res.ok) throw new Error("GitHub API error");
    const data = await res.json();
    document.getElementById("gh-repos").textContent = data.public_repos ?? "—";
    document.getElementById("gh-followers").textContent = data.followers ?? "—";
    document.getElementById("gh-following").textContent = data.following ?? "—";
    document.getElementById("gh-gists").textContent = data.public_gists ?? "—";
    note.textContent = `Live stats for @${GITHUB_USERNAME}`;
  } catch (err) {
    note.textContent = "Couldn't load live GitHub stats right now — check back later.";
  }
})();

/* ==========================================================================
   CONTACT FORM (EmailJS-ready, with local fallback)
   ========================================================================== */
const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const sendBtnText = document.getElementById("sendBtnText");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  sendBtn.disabled = true;
  sendBtnText.innerHTML = '<i class="bi bi-arrow-repeat me-2"></i>Sending...';

  try {
    if (EMAILJS_SERVICE_ID && window.emailjs) {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm, EMAILJS_PUBLIC_KEY);
      formNote.textContent = "Message sent — thanks for reaching out!";
    } else {
      // No EmailJS configured — simulate success so the UI is demonstrable.
      await new Promise((r) => setTimeout(r, 700));
      formNote.textContent = "Form UI is ready — connect EmailJS keys in js/script.js to send for real.";
    }
    contactForm.reset();
  } catch (err) {
    formNote.textContent = "Something went wrong sending that — please email me directly instead.";
  } finally {
    sendBtn.disabled = false;
    sendBtnText.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
  }
});

/* ==========================================================================
   FOOTER YEAR
   ========================================================================== */
document.getElementById("year").textContent = new Date().getFullYear();
