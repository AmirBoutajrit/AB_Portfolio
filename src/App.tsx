import { useEffect, useRef, useState } from "react";
import "./App.css";

const projects = [
  {
    id: "01",
    title: "Pokémon Search App",
    tags: ["REST API", "JavaScript", "UI/UX"],
    description:
      "Search any Pokémon by index number and instantly retrieve full stat breakdowns — HP, attack, defense, speed, and more — pulled live from the PokéAPI.",
    highlights: ["Live API integration", "Stat visualization", "Search by index"],
  },
  {
    id: "02",
    title: "YMBridge – Backend System",
    tags: ["C++", "Robotics", "Real-Time Systems"],
    description:
      "Engineered core backend components in C++ for the YMBridge system powering a Yaskawa robotic palletizer. Integrated backend logic with robotic control systems for reliable real-time communication and execution.",
    highlights: ["C++ backend", "Yaskawa robotics", "Real-time comms"],
    company: "AAA20 Group · Las Vegas, NV",
  },
  {
    id: "03",
    title: "HMI – Electron Desktop App",
    tags: ["Electron", "TypeScript", "Desktop"],
    description:
      "Developed and enhanced an Electron-based Human-Machine Interface giving operators an intuitive, responsive control panel. Implemented new features and optimized UI performance for improved usability.",
    highlights: ["Electron + TypeScript", "Operator UX", "Performance optimization"],
    company: "AAA20 Group · Las Vegas, NV",
  },
];

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "HTML", "CSS", "C++", "Swift", "TypeScript", "JavaScript"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Electron", "Tailwind CSS", "Bootstrap", "Flask", "Pandas"],
  },
  {
    label: "Tools & Platforms",
    items: ["Git", "REST APIs", "Robotics Systems"],
  },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useScrollReveal();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 8}px, ${e.clientY - 8}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="app">
      <div className="cursor" ref={cursorRef} />

      {/* NAV */}
      <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <span className="nav-logo">AB</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="grid-lines" />
          <div className="glow glow--1" />
          <div className="glow glow--2" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Available for hire</p>
          <h1 className="hero-name">
            Amir<br />
            <span>Boutajrit</span>
          </h1>
          <p className="hero-title">Software Developer</p>
          <p className="hero-location">📍 Las Vegas, Nevada</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn--primary">View Work</a>
            <a href="#contact" className="btn btn--ghost">Get In Touch</a>
          </div>
        </div>
        <div className="hero-scroll-hint">scroll ↓</div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-header reveal">
          <span className="section-label">01 / About</span>
          <h2 className="section-title">Who I Am</h2>
        </div>
        <div className="about-grid">
          <div className="about-text reveal reveal--left">
            <p>
              I'm a Computer Science student at the <strong>University of Nevada, Las Vegas</strong>,
              born and raised in Vegas, with a lifelong passion for building things that matter.
              I believe technology is one of the most powerful tools we have to improve lives, and
              I'm driven by the idea that the software I write today could help someone tomorrow.
            </p>
            <p>
              From engineering real-time backend systems for industrial robotics to crafting
              clean, intuitive interfaces, I thrive across the full spectrum of software development.
              Whether it's low-level C++ or a modern TypeScript frontend, I bring the same
              care and curiosity to every line of code.
            </p>
            <p>
              When I'm not at my desk, you'll find me watching the game, basketball and football
              are a religion in my house, gaming, or spending time with family. Those roots keep
              me grounded and remind me why I build for the people around me.
            </p>
          </div>
          <div className="about-cards reveal reveal--right">
            <div className="about-card">
              <div>
                <p className="about-card-title">UNLV</p>
                <p className="about-card-sub">B.S. Computer Science</p>
              </div>
            </div>
            <div className="about-card">
              <div>
                <p className="about-card-title">Las Vegas, NV</p>
                <p className="about-card-sub">Born &amp; raised</p>
              </div>
            </div>
            <div className="about-card">
              <div>
                <p className="about-card-title">Industry Experience</p>
                <p className="about-card-sub">Robotics &amp; HMI systems</p>
              </div>
            </div>
            <div className="about-card">
              <div>
                <p className="about-card-title">Off the Clock</p>
                <p className="about-card-sub">Gaming · Basketball · Football</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section section--alt" id="projects">
        <div className="section-header reveal">
          <span className="section-label">02 / Projects</span>
          <h2 className="section-title">Selected Work</h2>
        </div>
        <div className="projects-list">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`project-card ${activeProject === i ? "project-card--active" : ""}`}
              onMouseEnter={() => setActiveProject(i)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div className="project-number">{p.id}</div>
              <div className="project-body">
                <div className="project-top">
                  <h3 className="project-title">{p.title}</h3>
                  {p.company && <span className="project-company">{p.company}</span>}
                </div>
                <p className="project-desc">{p.description}</p>
                <div className="project-highlights">
                  {p.highlights.map((h) => (
                    <span key={h} className="highlight-tag">{h}</span>
                  ))}
                </div>
              </div>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-header reveal">
          <span className="section-label">03 / Skills</span>
          <h2 className="section-title">Tech Stack</h2>
        </div>
        <div className="skills-groups">
          {skillGroups.map((group, gi) => (
            <div
              key={group.label}
              className="skill-group reveal"
              style={{ transitionDelay: `${gi * 0.1}s` }}
            >
              <p className="skill-group-label">{group.label}</p>
              <div className="skills-grid">
                {group.items.map((s) => (
                  <div key={s} className="skill-pill">{s}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section section--alt" id="contact">
        <div className="contact-inner">
          <span className="section-label reveal">04 / Contact</span>
          <h2 className="contact-heading reveal">Let's build something.</h2>
          <p className="contact-sub reveal">
            Open to software development roles — from embedded systems to modern web apps.
          </p>
          <div className="contact-links">
            <a href="mailto:aboutajrit4@gmail.com" className="contact-link reveal" style={{ transitionDelay: "0.05s" }}>
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">aboutajrit4@gmail.com</span>
              </div>
            </a>
            <a href="tel:7024283738" className="contact-link reveal" style={{ transitionDelay: "0.12s" }}>
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <span className="contact-link-label">Phone</span>
                <span className="contact-link-value">702.428.3738</span>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/amirboutajrit" target="_blank" rel="noreferrer" className="contact-link reveal" style={{ transitionDelay: "0.19s" }}>
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">linkedin.com/in/amirboutajrit</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 Amir Boutajrit</span>
        <div className="footer-links">
          <a href="https://github.com/AmirBoutajrit" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/amirboutajrit" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}