import React, { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import "./App.css";


function ProjectCard({ name, shortDesc, fullDesc, link, demo, image, onOpen }) {
  return (
    <div className="project-row reveal">
      <div className="project-left">
        <img src={image} alt={name} className="project-thumb" />
      </div>

      <div className="project-right">
        <h3>{name}</h3>
        <p>
          {shortDesc}{" "}
          <button className="see-more-btn" onClick={() => onOpen({ name, fullDesc, link, demo, image })}>
            See more
          </button>
        </p>

        <div className="project-links">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <FaGithub /> Code
          </a>
          <a href={demo} target="_blank" rel="noopener noreferrer">
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}


function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>{project.name}</h2>
        <p className="modal-desc">{project.fullDesc}</p>
        <div className="modal-links">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            <FaGithub /> Code
          </a>
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      name: "Easy Order App",
      shortDesc:
        "A food ordering system with React, Node.js, and Socket.io for real-time updates.",
      fullDesc:
        "Easy Order App allows users to browse menus, place orders, and get live order status updates in real-time. Built with React for the frontend, Node.js and Express for backend APIs, and Socket.io for instant communication.",
      link: "https://github.com/bayezid-m/Easy-Order-App",
      demo: "#",
      image: "/EasyOrderApp.png",
    },
    {
      name: "CV Maker",
      shortDesc:
        "A student–recruiter platform built with React, Express, and MongoDB.",
      fullDesc:
        "CV Maker is a platform connecting students and recruiters, enabling resume creation and sharing. It includes authentication, role-based access, and real-time updates.",
      link: "https://github.com/bayezid-m/cvMaker",
      demo: "#",
      image: "/cvmaker.png",
    },
    {
      name: "AliHyva",
      shortDesc:
        "An e-commerce website using React, ASP.NET Core, and PostgreSQL.",
      fullDesc:
        "AliHyva is a full-stack e-commerce project where users can browse products, add to cart, and checkout. Built with ASP.NET Core and PostgreSQL on the backend, React on the frontend.",
      link: "https://github.com/bayezid-m/Alihyva",
      demo: "#",
      image: "/alihyva.png",
    },
  ];


  useEffect(() => {
    const onScroll = () => {
      const nav = document.querySelector(".topbar");
      if (!nav) return;
      if (window.scrollY > 10) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);


    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#home" className="brand" onClick={handleNavClick}>
            Bayezid<span>Mahmud</span>
          </a>

          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={handleNavClick}>Home</a>
            <a href="#about" onClick={handleNavClick}>About</a>
            <a href="#skills" onClick={handleNavClick}>Skills</a>
            <a href="#projects" onClick={handleNavClick}>Projects</a>
            <a href="#experience" onClick={handleNavClick}>Experience</a>
            <a href="#education" onClick={handleNavClick}>Education</a>
            <a href="#contact" onClick={handleNavClick}>Contact</a>
          </nav>

          <button
            className="menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-inner hero-animate">
          <h1 className="hero-title">
            <img
              src="/formal2.jpg"
              alt="Bayezid Mahmud"
              className="avatar"
            />
            Hi, I’m <span>Bayezid Mahmud</span>
          </h1>
          <h2 className="hero-subtitle">Full-Stack Developer</h2>
          <p className="hero-text">
            A passionate software developer pursuing a Master’s degree in Software, Web, and
            Cloud at Tampere University. I build intuitive, responsive web and mobile
            applications end-to-end.
          </p>
          <a
            href="/Bayezid_Mahmud_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            View Resume
          </a>
        </div>
      </section>

      <section id="about" className="section reveal">
        <h2>About Me</h2>
        <p className="section-text">
          I’m a full-stack developer experienced in <strong>JavaScript</strong>,
          <strong> Python</strong>, <strong>Node.js</strong>, <strong>React.js</strong>,
          <strong> MongoDB</strong>, and <strong>SQL</strong>. I enjoy designing simple,
          intuitive UIs and building reliable backends that scale.
        </p>
      </section>

      <section id="skills" className="section section-teal reveal">
        <h2>Skills</h2>
        <div className="chips">
          {[
            { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
            { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
            { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
          ].map((skill) => (
            <div key={skill.name} className="skill-card">
              <img src={skill.logo} alt={skill.name} className="skill-logo" />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section reveal">
        <h2>Projects</h2>
        <div className="projects-container">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} onOpen={setSelectedProject} />
          ))}
        </div>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </section>

      <section id="experience" className="section section-muted reveal">
        <h2>Experience</h2>
        <div className="experience-card">
          <h3>Full-Stack Development Trainee — Integrify Academy</h3>
          <p className="muted">Apr 2023 – Sep 2023 · Helsinki, Finland</p>
          <ul>
            <li>Built multiple frontend applications with React and TypeScript.</li>
            <li>Contributed to backend systems using C# and .NET Core.</li>
            <li>Peer reviews and collaboration with seniors via GitHub.</li>
          </ul>
        </div>
      </section>

      <section id="education" className="section reveal">
        <h2>Education</h2>
        <div className="edu-list">
          <div className="edu-item">
            <h3>Master’s Programme in Software, Web and Cloud</h3>
            <p className="muted">Tampere University · 2024 – present</p>
          </div>
          <div className="edu-item">
            <h3>Bachelor’s Degree in Software Engineering</h3>
            <p className="muted">TAMK · 2020 – 2024</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section section-teal reveal">
        <h2>Contact Me</h2>
        <p className="section-text">
          Let’s connect and build something great!
        </p>
        <div className="contact-links">
          <a href="mailto:mahmudrr9@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
          <a
            href="https://github.com/bayezid-m"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/bayezid-mahmud/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Bayezid Mahmud. All rights reserved.
      </footer>
    </div>
  );
}
