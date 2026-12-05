import { useState } from "react";

type Project = {
  number: string;
  name: string;
  kind: string;
  description: string;
  stack: string[];
  href: string;
  visual: "eco" | "alinn" | "kyite" | "lelyar" | "waste" | "myanbrief";
};

const projects: Project[] = [
  {
    number: "01",
    name: "Eco-Hive",
    kind: "Civic tech · Sustainability",
    description:
      "A sustainable marketplace paired with a geospatial civic waste-reporting system, role-based access, and async event queues.",
    stack: ["Next.js 15", "React 19", "MongoDB", "Inngest"],
    href: "https://github.com/Ryanmrgo/Eco-Hive-eco-friendly-platform",
    visual: "eco",
  },
  {
    number: "02",
    name: "AlinnHub",
    kind: "Education · Learning platform",
    description:
      "A full-stack learning platform with dedicated student and educator portals, course progress tracking, and webhook-driven auth.",
    stack: ["Next.js 14", "MongoDB", "Cloudinary", "Tailwind"],
    href: "https://github.com/Ryanmrgo/AlinnHub-Learning-Portal",
    visual: "alinn",
  },
  {
    number: "03",
    name: "A-KYITE-KYII",
    kind: "Streaming · Web application",
    description:
      "A streaming platform with real-time Firestore progress sync, subtitle indexing, and a secure API proxy.",
    stack: ["React", "Vite", "Express", "Firebase"],
    href: "https://github.com/Ryanmrgo/A-KYITE-KYII",
    visual: "kyite",
  },
  {
    number: "04",
    name: "Lel-Yar",
    kind: "Agriculture · Mobile-first",
    description:
      "A mobile-first app for Myanmar farmers, bringing together live crop-market prices, expert consultations, and agricultural learning.",
    stack: ["TypeScript", "React", "PostgreSQL"],
    href: "https://github.com/Ryanmrgo/Lel-Yar",
    visual: "lelyar",
  },
  {
    number: "05",
    name: "Smart Waste Management",
    kind: "Civic tech · Web application",
    description:
      "A smart waste-management application built with Next.js and TypeScript.",
    stack: ["Next.js", "TypeScript"],
    href: "https://github.com/Ryanmrgo/waste-management",
    visual: "waste",
  },
  {
    number: "06",
    name: "MyanBrief",
    kind: "Language AI · NLP",
    description:
      "A local Burmese article summarizer powered by a fine-tuned mT5 model, with syllable-aware preprocessing and adjustable generation settings.",
    stack: ["Python", "Gradio", "PyTorch", "Hugging Face"],
    href: "https://github.com/Ryanmrgo/Build-local-Burmese-summarization-studio-",
    visual: "myanbrief",
  },
];

const projectCount = String(projects.length).padStart(2, "0");

function ProjectIcon({ name }: { name: Project["visual"] }) {
  switch (name) {
    case "eco":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 12C29 12 15 21 15 37c0 9 6 15 15 15 16 0 24-14 24-33v-7h-6Z" />
          <path d="M17 49c8-9 17-17 31-25M30 37l-2-9m12 2 4-8" />
        </svg>
      );
    case "alinn":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 16c10-4 18-2 24 4v32c-6-6-14-8-24-4V16Zm48 0c-10-4-18-2-24 4v32c6-6 14-8 24-4V16Z" />
          <path d="M15 27h10m14 0h10M15 34h10m14 0h10" />
        </svg>
      );
    case "kyite":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="11" width="48" height="37" rx="4" />
          <path d="m27 21 15 9-15 9V21ZM22 55h20m-10-7v7" />
        </svg>
      );
    case "lelyar":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 52V28m0 7c-13 0-20-7-20-19 12 0 20 7 20 19Zm0-8c0-12 7-19 20-19 0 12-7 19-20 19ZM17 53h30m-25-6h20" />
        </svg>
      );
    case "waste":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m19 22 3 31h20l3-31M16 17h32m-23 0 2-6h10l2 6m-15 12v17m12-17v17" />
          <path d="M47 9c5 1 8 5 7 10m-5-5 5 5 4-5" />
        </svg>
      );
    case "myanbrief":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8h22l10 10v38H16zM38 8v11h10" />
          <path d="M23 28h18m-18 7h18m-18 7h12m-12 7h8" />
          <path d="m45 38 1.5 4.5L51 44l-4.5 1.5L45 50l-1.5-4.5L39 44l4.5-1.5L45 38Z" />
        </svg>
      );
  }
}

const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "C", "C++", "SQL"],
  },
  {
    label: "Frontend",
    skills: ["Next.js", "React.js", "React Native", "Tailwind CSS", "Vite", "HTML5 / CSS3"],
  },
  {
    label: "Backend & cloud",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Inngest",
      "Firebase",
      "Cloudinary",
      "Docker",
      "Platform Integration",
      "Integration Engineering",
      "System Integration",
      "Node-RED",
    ],
  },
  {
    label: "Data & AI",
    skills: [
      "MongoDB / Mongoose",
      "Firestore",
      "MySQL",
      "SQLite",
      "PyTorch",
      "Hugging Face Transformers",
      "OpenCV",
      "NLP · mT5 fine-tuning",
    ],
  },
  {
    label: "Testing",
    skills: ["API testing · Postman", "Integration testing", "Performance testing · JMeter"],
  },
  {
    label: "UI/UX",
    skills: ["UI/UX design", "Figma"],
  },
  {
    label: "Tools & workflow",
    skills: [
      "Git",
      "GitHub Actions",
      "Linux / Ubuntu",
      "VS Code",
      "Postman",
      "JMeter",
      "Technical writing",
    ],
  },
];

function CredentialLogo({ provider }: { provider: "google" | "aws" | "udacity" | "hackathon" }) {
  if (provider === "hackathon") {
    return (
      <span className="credential-logo credential-logo--hackathon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 2H5v2a4 4 0 0 0 4 4m7-6h3v2a4 4 0 0 1-4 4m-3 1v4m-4 3h8m-7-3h6" />
        </svg>
      </span>
    );
  }

  if (provider === "google" || provider === "udacity") {
    const logoPath = provider === "google" ? "/images/google-logo.png" : "/images/udacity-logo.png";
    return (
      <span className={`credential-logo credential-logo--${provider}`} aria-hidden="true">
        <img src={logoPath} alt="" />
      </span>
    );
  }

  return (
    <span className="credential-logo credential-logo--aws" aria-hidden="true">aws</span>
  );
}

function SkillGroupIcon({ name }: { name: string }) {
  switch (name) {
    case "Languages":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m23 17-13 15 13 15m18-30 13 15-13 15M37 12 27 52" /></svg>;
    case "Frontend":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="12" width="48" height="40" rx="4" /><path d="M8 22h48m-39-5h1m7 0h1m7 0h1" /></svg>;
    case "Backend & cloud":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 46h29a9 9 0 0 0 1-18 17 17 0 0 0-33-2 10 10 0 0 0 3 20Z" /></svg>;
    case "Data & AI":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="32" cy="14" r="6" /><circle cx="14" cy="48" r="6" /><circle cx="50" cy="48" r="6" /><path d="m29 20-12 22m18-22 12 22M20 48h24" /></svg>;
    case "Testing":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="32" cy="32" r="22" /><path d="m21 32 8 8 15-17" /></svg>;
    case "UI/UX":
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 9 34 24-16 3-8 14-10-41Z" /><path d="m34 36 11 14" /></svg>;
    default:
      return <svg className="skill-group-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="19" width="46" height="34" rx="4" /><path d="M23 19v-7h18v7m-32 12h46m-25 0v5h6v-5" /></svg>;
  }
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 15.5 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sanda Pyae Sone, home">
          Sanda<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#work" onClick={closeMenu}>Selected work <span>01</span></a>
          <a href="#about" onClick={closeMenu}>About <span>02</span></a>
          <a href="#contact" onClick={closeMenu}>Contact <span>03</span></a>
        </nav>
        <a className="header-availability" href="mailto:pyaesone150945@gmail.com">
          <span className="availability-dot" aria-hidden="true" />
          Get in touch
          <ArrowIcon />
        </a>
      </header>

      <main id="main">
        <section className="hero page-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>Sanda Pyae Sone</span> <span>System Integration Intern · AYA Pay</span></p>
            <h1 id="hero-title">
              Portfolio<span className="period">.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-intro">
                A final-year CSE student and System Integration Intern at AYA Pay,
                building useful products across web, mobile, and AI.
              </p>
              <a className="text-link" href="#work">
                Explore selected work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img
              className="hero-portrait"
              src="/images/sanda-laptop-pose.png"
              alt="Sanda seated at a desk with a laptop"
            />
            <span className="photo-caption">Sanda Pyae Sone <span>· Yangon, Myanmar</span></span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Professional focus">
          <div className="page-wrap strip-inner">
            <p>Currently</p>
            <p>
              <span className="strip-marker">/</span> System Integration Intern{" "}
              <span className="muted">at</span>{" "}
              <span className="employer-brand">
                <span className="employer-logo">
                  <img src="/images/aya-pay-logo.png" alt="" />
                </span>
                AYA Pay
              </span>
            </p>
            <p><span className="strip-marker">/</span> MIIT <span className="muted">Computer Science &amp; Engineering</span></p>
          </div>
        </section>

        <section className="work-section page-wrap section-block" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="section-index">01 / Selected work</p>
              <h2 id="work-title">Projects with<br /><em>a point of view.</em></h2>
            </div>
            <p className="section-note">
              A selection of experiments and products across sustainability,
              education, entertainment, agriculture, and language AI.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.visual}`} key={project.number}>
                <a
                  className="project-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
                >
                  <div className="project-visual" aria-hidden="true">
                    <span className="visual-index">{project.number} / {projectCount}</span>
                    <span className="visual-symbol"><ProjectIcon name={project.visual} /></span>
                    <div className="visual-lines"><i /><i /><i /></div>
                    <span className="visual-label">{project.kind}</span>
                    <span className="project-arrow"><ArrowIcon /></span>
                  </div>
                  <div className="project-info">
                    <div className="project-title-line">
                      <h3>{project.name}</h3>
                      <span className="project-number">{project.number}</span>
                    </div>
                    <p>{project.description}</p>
                    <ul className="tag-list" aria-label="Technology stack">
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-block" id="about" aria-labelledby="about-title">
          <div className="page-wrap">
            <div className="section-heading about-heading">
              <div>
                <p className="section-index">02 / A little about me</p>
                <h2 id="about-title">Curiosity meets<br /><em>craft.</em></h2>
              </div>
              <div className="about-copy">
                <p>
                  I’m completing my Computer Science &amp; Engineering degree at the
                  Myanmar Institute of Information Technology (MIIT) and currently
                  interning in system integration at AYA Pay.
                </p>
                <p>
                  My work and learning span full-stack development, AI integration,
                  scalable web and mobile applications, and applied machine learning.
                  I like connecting the moving parts and making technology feel useful.
                </p>
              </div>
            </div>

            <section className="education-section" aria-labelledby="education-title">
              <p className="section-index" id="education-title">Education</p>
              <div className="education-grid">
                <article className="education-card">
                  <div className="education-card-heading">
                    <div>
                      <p className="education-date">May 2022 – May 2027</p>
                      <h3>Bachelor of Engineering</h3>
                    </div>
                    <img
                      className="education-logo"
                      src="/images/miit-logo.png"
                      alt="Myanmar Institute of Information Technology emblem"
                    />
                  </div>
                  <p>Computer Science · Myanmar Institute of Information Technology (MIIT)</p>
                  <span className="education-detail">Student Coding Club</span>
                </article>
                <article className="education-card">
                  <div className="education-card-heading">
                    <div>
                      <p className="education-date">January 2025 – December 2026</p>
                      <h3>Diploma in English</h3>
                    </div>
                    <img
                      className="education-logo"
                      src="/images/mufl-logo.png"
                      alt="Mandalay University of Foreign Languages crest"
                    />
                  </div>
                  <p>English Language and Literature · Mandalay University of Foreign Languages</p>
                  <span className="education-detail">General</span>
                </article>
              </div>
            </section>

            <div className="credentials">
              <div className="credential-column">
                <p className="section-index">Recognition</p>
                <ul className="achievement-list">
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="google" />
                    <div><h3>Google Cloud Gen AI Academy APAC</h3><p>Completed the 2026 academy, powered by Hack2skill</p></div>
                    <span className="achievement-mark" aria-hidden="true">✦</span>
                  </li>
                  <li>
                    <span className="achievement-year">2025</span>
                    <CredentialLogo provider="hackathon" />
                    <div><h3>National Engineering Festival Hackathon</h3><p>First place in 2025; led a five-person team to build a working solution in Nay Pyi Taw</p></div>
                    <span className="achievement-mark" aria-hidden="true">✦</span>
                  </li>
                </ul>
                <p className="section-index certification-heading">More certifications</p>
                <ul className="achievement-list">
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="aws" />
                    <div><h3>AWS Cloud Practitioner Essentials</h3><p>Amazon Web Services · August</p></div>
                    <span className="achievement-mark" aria-hidden="true">✓</span>
                  </li>
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="google" />
                    <div><h3>Build and Deploy Agents in Production</h3><p>Google · August</p></div>
                    <span className="achievement-mark" aria-hidden="true">✓</span>
                  </li>
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="google" />
                    <div><h3>Deploy Your First Agent</h3><p>Google Developer Experts · August</p></div>
                    <span className="achievement-mark" aria-hidden="true">✓</span>
                  </li>
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="udacity" />
                    <div><h3>AWS AI Practitioner Challenge</h3><p>Udacity · May</p></div>
                    <span className="achievement-mark" aria-hidden="true">✓</span>
                  </li>
                  <li>
                    <span className="achievement-year">2026</span>
                    <CredentialLogo provider="aws" />
                    <div><h3>AWS AI &amp; ML Scholars</h3><p>Challenge completion · March</p></div>
                    <span className="achievement-mark" aria-hidden="true">✓</span>
                  </li>
                </ul>
              </div>
              <div className="credential-column skills-column">
                <p className="section-index">Tools of the trade</p>
                <div className="skill-groups">
                  {skillGroups.map((group) => (
                    <div className="skill-group" key={group.label}>
                      <div className="skill-group-heading">
                        <SkillGroupIcon name={group.label} />
                        <h3>{group.label}</h3>
                      </div>
                      <ul className="skill-list">
                        {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section page-wrap section-block" id="contact" aria-labelledby="contact-title">
          <p className="section-index">03 / Say hello</p>
          <div className="contact-main">
            <h2 id="contact-title">Let’s make<br /><em>something matter.</em></h2>
            <div className="contact-emails">
              <a className="contact-email" href="mailto:pyaesone150945@gmail.com">
                <span className="contact-label">Personal</span>
                <span className="contact-address">pyaesone150945@gmail.com</span>
                <ArrowIcon />
              </a>
              <a className="contact-email" href="mailto:sandapyaesone@ayainnovation.com">
                <span className="contact-label">AYA Innovation Lab</span>
                <span className="contact-address">sandapyaesone@ayainnovation.com</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="contact-footer">
            <p>Have an idea, a question, or just want to connect?</p>
            <div className="social-links">
              <a href="https://github.com/Ryanmrgo" target="_blank" rel="noreferrer">
                GitHub <ArrowIcon />
              </a>
              <a href="https://www.linkedin.com/in/sanda27/" target="_blank" rel="noreferrer">
                LinkedIn <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="wordmark" href="#top" aria-label="Back to top">Sanda<span>.</span></a>
        <p>Designed with intent. Built with care.</p>
        <a href="#top">Back to top ↑</a>
        <span>© {new Date().getFullYear()} Sanda Pyae Sone</span>
      </footer>
    </>
  );
}

export default App;
