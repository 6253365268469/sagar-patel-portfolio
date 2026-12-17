const FALLBACK_PROFILE = {
  skills: {
    "Languages": ["Python", "SQL", "C++", "Java", "TypeScript", "JavaScript", "PHP", "HTML5", "CSS3"],
    "Data & Databases": ["Pandas", "NumPy", "MySQL", "PostgreSQL (Supabase)", "SQLite", "DDL/DML", "Data Cleaning & EDA"],
    "Web & Backend": ["React 19", "Node.js", "Express.js", "Tailwind CSS 4", "Vite", "REST APIs", "HTML5 Canvas"],
    "Cloud & Security": ["Firebase Auth/Firestore", "Supabase Storage", "Git", "GitHub", "bcryptjs", "HMAC-SHA256", "Docker"]
  },
  projects: [
    {
      name: "AffordableDrive — Full-Stack Self-Drive Car Rental Platform",
      tech: "React 19 • TypeScript • Node.js • Express • SQLite • Firebase • Supabase PostgreSQL",
      url: "https://github.com/6253365268469/Affortable_website",
      bullets: [
        "12 React screens, 24 UI components, Admin Dashboard, and 58 Express REST API routes serving 6 Bhopal pickup hubs.",
        "3-layer double-booking protection across SQLite transactions, Firestore day-locks, and PostgreSQL overlap constraints.",
        "bcryptjs password hashing, HMAC-SHA256 signed sessions, CSRF guards, PIN lockout, and WhatsApp/Twilio/Resend alerts."
      ]
    },
    {
      name: "Highway Racing — Ultimate Street Racer Challenge",
      tech: "HTML5 Canvas 2D • TypeScript • React • Tailwind CSS • PHP 8+ (PDO) • MySQL • Web Audio",
      url: "https://highway-racing.ai.studio/",
      bullets: [
        "60 FPS delta-time 2D arcade racer with desktop keyboard & mobile touch controls, 8 cars, and 6 highway environments.",
        "PHP 8+ PDO & MySQL Top-10 leaderboard with unique run-token deduplication and local fallback."
      ]
    },
    {
      name: "Data Wrangling & Relational SQL Lab Suite",
      tech: "Python • Pandas • NumPy • MySQL Workbench • SQL (DDL/DML)",
      url: "",
      bullets: [
        "Data cleaning pipelines using Pandas (isna, dropna, fillna, drop_duplicates, groupby) and NumPy ndarray analysis.",
        "MySQL Workbench relational schema creation and DDL/DML workflows with constraint validation."
      ]
    }
  ],
  certifications: [
    "Programming in Java — NPTEL",
    "SQL and Relational Databases 101 — IBM",
    "Python Essentials 1 & Python Essentials 2 — Cisco Networking Academy"
  ]
};

function renderPortfolio(data) {
  const projectsGrid = document.getElementById("projects-grid");
  const skillsGrid = document.getElementById("skills-grid");
  const certsGrid = document.getElementById("certs-grid");

  projectsGrid.innerHTML = data.projects.map(p => `
    <article class="card">
      <h3>${p.name}</h3>
      <div class="stack-pill">${p.tech}</div>
      <ul>${p.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
      ${p.url ? `<a class="card-link" href="${p.url}" target="_blank" rel="noopener">View Project &rarr;</a>` : ""}
    </article>
  `).join("");

  skillsGrid.innerHTML = Object.entries(data.skills).map(([group, items]) => `
    <div class="skill-box">
      <h3>${group}</h3>
      <div class="tags">${items.map(s => `<span class="tag">${s}</span>`).join("")}</div>
    </div>
  `).join("");

  certsGrid.innerHTML = data.certifications.map(c => `
    <div class="cert-card">${c}</div>
  `).join("");
}

fetch("./data/profile.json")
  .then(res => res.ok ? res.json() : Promise.reject())
  .then(profile => {
    renderPortfolio({
      skills: {
        "Languages": profile.skills.languages,
        "Data & Databases": profile.skills.data_analytics,
        "Web & Backend": profile.skills.web_backend,
        "Cloud & Tools": profile.skills.cloud_tools
      },
      projects: profile.projects,
      certifications: profile.certifications
    });
  })
  .catch(() => renderPortfolio(FALLBACK_PROFILE));
