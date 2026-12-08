import React, { useState, useEffect } from 'react'
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Menu, X,
  Code2, Network, Database, Monitor, ExternalLink, GraduationCap,
  BriefcaseBusiness, Download, ChevronDown
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'PYTHON · NETWORKING · GRAPH ALGORITHMS',
    title: 'Computer Network Failure & Resilience Analyzer',
    description: 'A Python-based application that analyzes network connectivity, simulates node and link failures, and evaluates network resilience through interactive visualizations.',
    details: [
      'Applied BFS, DFS, and shortest-path algorithms to analyze network structures.',
      'Used NetworkX to identify critical network components, articulation points, and bridges.',
      'Built an interactive Streamlit dashboard to visualize network topology and analysis results.'
    ],
    stack: ['Python', 'Streamlit', 'NetworkX', 'Matplotlib', 'Pandas'],
    link: 'https://computer-network-failure-and-resilience-analyzer-wqj7upca8nfb7.streamlit.app/',
    linkLabel: 'Live demo'
  },
  {
    number: '02',
    category: 'WEB DEVELOPMENT · RECIPE DISCOVERY',
    title: 'Recipe Finder',
    description: 'A recipe discovery web application for searching and managing recipes, with recommendations based on ingredients and user preferences.',
    details: [
      'Implemented recipe recommendation logic based on ingredients and preferences.',
      'Integrated meal planning and favorite recipes features.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Python', 'MySQL'],
    link: 'https://github.com/omkarrane844',
    linkLabel: 'GitHub profile'
  }
]

const skills = [
  { name: 'HTML & CSS', group: 'FRONTEND', icon: Monitor },
  { name: 'JavaScript', group: 'FRONTEND', icon: Code2 },
  { name: 'React.js', group: 'FRONTEND', icon: Code2 },
  { name: 'Python', group: 'PROGRAMMING', icon: Code2 },
  { name: 'C++', group: 'PROGRAMMING', icon: Code2 },
  { name: 'MySQL', group: 'DATABASE', icon: Database },
  { name: 'Networking', group: 'CORE IT', icon: Network },
  { name: 'Hardware', group: 'CORE IT', icon: Monitor }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

const closeMenu = () => setMenuOpen(false)

// Navigate without showing # in the URL
const navigateToSection = (event, section) => {
  event.preventDefault()

  const url = section === 'home' ? '/' : `/${section}`

  window.history.pushState({}, '', url)

  document.getElementById(section)?.scrollIntoView({
    behavior: 'smooth'
  })

  closeMenu()
}

// Handle direct URLs and browser back/forward
useEffect(() => {
  const scrollToCurrentSection = () => {
    const section = window.location.pathname.replace(/^\/+/, '') || 'home'

    document.getElementById(section)?.scrollIntoView({
      behavior: 'instant'
    })
  }

  scrollToCurrentSection()

  window.addEventListener('popstate', scrollToCurrentSection)

  return () => {
    window.removeEventListener('popstate', scrollToCurrentSection)
  }
}, [])

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="/" onClick={(e) => navigateToSection(e, 'home')}><span className="brand-mark">O</span><span>OMKAR<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map(item =>
  <a
    key={item}
    href={`/${item.toLowerCase()}`}
    onClick={(e) => navigateToSection(e, item.toLowerCase())}
  >
    {item}
  </a>
)}

          <a className="nav-cta" href="/contact" onClick={(e) => navigateToSection(e, 'contact')}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Omkar Arun<br /><span>Rane.</span></h1>
            <h2>IT Graduate <i>·</i> Aspiring Developer</h2>
            <p className="hero-text">I enjoy building practical digital solutions and exploring how software, programming, and computer networks work together.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/projects" onClick={(e) => navigateToSection(e, 'projects')}>Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/contact" onClick={(e) => navigateToSection(e, 'contact')}>Get in touch</a>
              <a className="button button-ghost" href="/assets/Omkar-Arun-Rane-Resume.pdf" download="Omkar-Arun-Rane-Resume.pdf"><Download size={16} /> Download Resume</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/omkarrane844" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/omkar-rane-5630ba300" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=omkarrane844%40gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><Mail /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-frame">
              <img className="profile-photo" src="/assets/omkar-profile.jpg" alt="Omkar Arun Rane" />
            </div>
            <div className="floating-card card-code"><Code2 size={17} /><span>Building with code</span></div>
            <div className="floating-card card-network"><Network size={17} /><span>Network enthusiast</span></div>
            <div className="hero-index">01 <span>— PORTFOLIO</span></div>
          </div>
          <a className="scroll-hint" href="/about" onClick={(e) => navigateToSection(e, 'about')}><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading"><span className="section-number">01 / ABOUT</span><h2>A little about <em>me.</em></h2></div>
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">Curious by nature.<br /><span>Driven to create.</span></p></div>
            <div className="about-body">
              <p>I’m a B.Sc. Information Technology graduate from Mumbai University (2026), with foundational knowledge of web development, programming, hardware, and networking.</p>
              <p>My project work has helped me explore both frontend development and practical problem-solving — from building a recipe discovery application to analyzing network failures using graph algorithms.</p>
              <div className="quick-facts">
                <div><strong>2026</strong><span>B.Sc. IT Graduate</span></div>
                <div><strong>2</strong><span>Featured Projects</span></div>
                <div><strong>8+</strong><span>Technical Skill Areas</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <div className="section-heading"><span className="section-number">02 / TOOLKIT</span><h2>Skills & <em>technologies.</em></h2></div>
          <p className="section-intro">The tools and foundations I use to learn, build, and solve problems.</p>
          <div className="skills-grid">
            {skills.map(({ name, group, icon: Icon }) => <div className="skill-card" key={name}><div className="skill-icon"><Icon size={20} /></div><div><span>{group}</span><h3>{name}</h3></div><ArrowUpRight className="skill-arrow" size={17} /></div>)}
          </div>
          <div className="soft-skills"><span>ALSO BRINGING</span><p>Quick learning <b>·</b> Hardworking <b>·</b> Communication skills</p></div>
        </section>

        <section className="section section-wrap" id="projects">
          <div className="section-heading"><span className="section-number">03 / SELECTED WORK</span><h2>Projects that show<br /><em>what I can do.</em></h2></div>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-top"><span>{project.number} / PROJECT</span><span>{project.category}</span></div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              <div className="project-bottom"><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={15} /></a></div>
            </article>)}
          </div>
        </section>

        <section className="section section-wrap" id="education">
          <div className="section-heading"><span className="section-number">04 / BACKGROUND</span><h2>Education & <em>learning.</em></h2></div>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-year">2026</div><div className="timeline-content"><GraduationCap /><div><h3>B.Sc. Information Technology</h3><p>Mumbai University · Completed</p></div></div></div>
            <div className="timeline-item"><div className="timeline-year">2024</div><div className="timeline-content"><GraduationCap /><div><h3>MS-CIT</h3><p>Maharashtra State Board · Completed</p></div></div></div>
            <div className="timeline-item"><div className="timeline-year">TRAINING</div><div className="timeline-content"><BriefcaseBusiness /><div><h3>PHP and MySQL Training</h3><p>IIT Bombay · Certificate of completion</p></div></div></div>
          </div>
          <div className="additional-activities"><span>ADDITIONAL ACTIVITIES</span><p>Royal College seminar on NLP (Inter-Collegiate) <b>·</b> Industrial visit to Indira Mazagon Dock Yard, Yellow Gate</p></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-number">05 / CONTACT</span>
            <h2>Have a project<br />in <em>mind?</em></h2>
            <p>I'm interested in learning, collaborating, and exploring opportunities in the IT industry. Let's connect.</p>
            <a className="button button-primary contact-button" href="https://mail.google.com/mail/?view=cm&fs=1&to=omkarrane844%40gmail.com" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={18} /></a>
            <div className="contact-details">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=omkarrane844%40gmail.com" target="_blank" rel="noreferrer"><Mail size={17} /> omkarrane844@gmail.com</a>
              <a href="tel:+918446393832"><Phone size={17} /> +91 8446393832</a>
              <span><MapPin size={17} /> Virar East, Maharashtra, India</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="/" onClick={(e) => navigateToSection(e, 'home')}><span className="brand-mark">O</span><span>OMKAR<span className="brand-dot">.</span></span></a><span>Designed & built by Omkar Arun Rane · 2026</span><div><a href="https://github.com/omkarrane844" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/omkar-rane-5630ba300" target="_blank" rel="noreferrer">LinkedIn</a></div></footer>
    </div>
  )
}

export default App