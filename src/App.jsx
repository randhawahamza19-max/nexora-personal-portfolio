import { useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Mail,
  Code2, Palette, Monitor, Layers
} from "lucide-react";
import "./App.css";

const projects = [
  { number: "01", name: "E-Commerce Experience", type: "Web Development", year: "2026", color: "lime", symbol: "SHOP." },
  { number: "02", name: "Creative Studio", type: "Brand & Website", year: "2025", color: "blue", symbol: "FORM." },
  { number: "03", name: "Finance Dashboard", type: "UI Engineering", year: "2025", color: "orange", symbol: "FLOW." }
];

const skills = ["React", "JavaScript", "HTML & CSS", "Node.js", "UI Design", "Responsive Design"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    { icon: <Code2 />, title: "Development", description: "Modern, responsive websites built with clean and maintainable code." },
    { icon: <Palette />, title: "UI & Design", description: "Thoughtful interfaces with clear layouts and engaging visual details." },
    { icon: <Monitor />, title: "Web Experiences", description: "Digital experiences designed for phones, tablets, and desktops." },
    { icon: <Layers />, title: "Problem Solving", description: "Practical improvements, bug fixes, and performance-focused solutions." }
  ];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home">AM<span>.</span></a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Work", "Services", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> AVAILABLE FOR PROJECTS</div>
            <p className="eyebrow">CREATIVE DEVELOPER / DESIGNER</p>
            <h1>Building digital<br />things with <span>purpose.</span></h1>
            <p className="hero-description">
              I create thoughtful digital experiences that combine clean
              design, modern technology, and meaningful results.
            </p>
            <div className="hero-actions">
              <a href="#work" className="primary-btn">Explore My Work <ArrowUpRight size={18} /></a>
              <a href="#about" className="text-link">More About Me <ArrowDownRight size={17} /></a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-grid" />
            <div className="art-circle"><span>AM</span></div>
            <div className="art-label">DESIGN<br />MEETS CODE.</div>
            <div className="art-index">001 — 026</div>
            <div className="art-cross">+</div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN YOUR CITY</span>
            <span>SCROLL TO EXPLORE ↓</span>
            <span>INDEPENDENT CREATIVE</span>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 / ABOUT</div>
          <div className="about-content">
            <p className="eyebrow">A LITTLE INTRODUCTION</p>
            <h2>Good design is more than how it looks. It's <span>how it works.</span></h2>
            <p className="body-copy">
              I'm Alex, a creative developer passionate about building
              accessible, engaging, and high-performing websites. I turn
              complex ideas into simple digital experiences.
            </p>
            <a className="text-link" href="#contact">Let's create something <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-label">02 / SELECTED WORK</div>
          <div className="section-heading">
            <div><p className="eyebrow">FEATURED PROJECTS</p><h2>Things I've <span>made.</span></h2></div>
            <p>A selection of concepts and digital experiences.</p>
          </div>

          <div className="project-list">
            {projects.map(project => (
              <article className="project" key={project.number}>
                <div className={`project-visual ${project.color}`}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-symbol">{project.symbol}</div>
                  <ArrowUpRight className="project-arrow" />
                </div>
                <div className="project-meta">
                  <div><h3>{project.name}</h3><p>{project.type}</p></div>
                  <span>{project.year}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-label">03 / WHAT I DO</div>
          <div className="section-heading">
            <div><p className="eyebrow">MY EXPERTISE</p><h2>Skills & <span>services.</span></h2></div>
          </div>

          <div className="service-grid">
            {services.map(service => (
              <article key={service.title}>
                {service.icon}
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <div className="skills">
            <p className="eyebrow">TOOLS & TECHNOLOGIES</p>
            <div>{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">04 / GET IN TOUCH</div>
          <div className="contact-content">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let's make<br />something <span>great.</span></h2>
            <a className="primary-btn" href="mailto:hello@example.com">
              Start a Conversation <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#home">AM<span>.</span></a>
        <p>© 2026 Alex Morgan. Portfolio concept by NEXORA STUDIOS.</p>
        <div className="socials">
          <a href="https://github.com" aria-label="GitHub">GH</a>
          <a href="https://linkedin.com" aria-label="LinkedIn">IN</a>
          <a href="mailto:hello@example.com" aria-label="Email"><Mail /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
