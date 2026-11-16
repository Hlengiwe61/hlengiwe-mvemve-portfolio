import {
  Download,
  ArrowRight,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import Experience from './components/Experience'
import Contact from './components/Contact'

import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="brand" onClick={closeMenu}>
            <div className="brand-logo">HM</div>

            <div className="brand-text">
              <strong>Hlengiwe Mvemve</strong>
              <span> Junior Software Developer</span>
            </div>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>

            <a href="#home" className="active" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>

            <a href="#skills" onClick={closeMenu}>
              Skills
            </a>

            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>

            <a href="#certificates" onClick={closeMenu}>
              Certificates
            </a>

            <a href="#experience" onClick={closeMenu}>
              Experience
            </a>

            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>

          </nav>

          <a
            href="src/assets/Hlengiwe Mvemve CV.pdf"
            className="download-button"
            target="_blank"
            rel="noreferrer"
          >
            Download CV
            <Download size={17} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </header>


      {/* ================= HERO ================= */}
      <main>

        <section id="home" className="hero-section">

          <div className="hero-container">

            <div className="hero-content">

              <p className="hero-intro">
                Hi, I'm
              </p>

              <h1>
                Hlengiwe <span>Mvemve</span>
              </h1>

              <h2>
                Junior Software Developer
              </h2>

              <p className="hero-description">
                I’m a software developer with a National Diploma in ICT Applications Development
                and practical experience in web development, application maintenance, and database
                technologies. I enjoy solving problems, building useful digital solutions, and continuously improving my development skills.
              </p>


              {/* TECHNOLOGY TAGS */}
              <div className="technology-tags">

                <span>C#</span>
                <span>Java</span>
                <span>JavaScript</span>
                <span>Angular</span>
                <span>React</span>
                <span>PHP</span>
                <span>SQL</span>

                <span>HTML</span>
                <span>CSS</span>
                <span>SharePoint</span>
                <span>MySQL</span>
                <span>Microsoft 365</span>

              </div>


              {/* HERO BUTTONS */}
              <div className="hero-buttons">

                <a
                  href="#projects"
                  className="primary-button"
                >
                  View My Projects
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#contact"
                  className="secondary-button"
                >
                  Contact Me
                  <Mail size={18} />
                </a>

              </div>

            </div>


            {/* HERO IMAGE */}
            <div className="hero-image-wrapper">

              <div className="hero-image-background">

              </div>

              <div className="hero-image-placeholder">
  <img src="/images/HlengiwePP.jpg" alt="Profile" />
</div>

            </div>

          </div>

        </section>


        {/* ================= SHAREPOINT HIGHLIGHT ================= */}
        <section className="sharepoint-section">

          <div className="sharepoint-card">

            <div className="sharepoint-icon">
              S
            </div>

            <div className="sharepoint-content">

              <h3>
                <span>SharePoint Assessment</span> — Alison
              </h3>

              <p>
                Completed an assessment in Microsoft SharePoint.
                Familiar with SharePoint for collaboration, document
                management and content organisation.
              </p>

            </div>

            <a
              href="#certificates"
              className="certificate-button"
            >
              View Certificate
              <ArrowRight size={17} />
            </a>

          </div>

        </section>
        

        {/* ================= ABOUT ================= */}

        <section id="about">
  <About />
</section>
        {/* ================= FEATURED PROJECTS ================= */}

       <section id="projects">
  <Projects />
</section>

      <section id="skills">
  <Skills />
</section>

     <section id="certificates">
  <Certificates />
</section>

      <Experience />
      <Contact />
      
      </main>

    </div>
  )
}

export default App