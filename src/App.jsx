import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowRight,
  Code2,
  Server,
  Database,
  BarChart3,
  Wrench,
  Send,
  Bot,
  Sparkles,
  User,
  ExternalLink,
  Users,
  BriefcaseBusiness,
} from 'lucide-react'

/* =========================================================
   PERSONAL DATA
========================================================= */

const LINKS = {
  github: 'https://github.com/Ashu8297',
  linkedin: 'https://www.linkedin.com/in/ashutosh-pradhan-75bb613b2/',
  email: 'ashutoshpradhan1089@gmail.com',

  // Fake News Detection Project
  fakeNewsGithub: 'https://github.com/Ashu8297/Fake-News-Detector',
  fakeNewsDemo: 'https://fake-news-detector-1-dyz0.onrender.com',
}

const PROFILE = {
  name: 'Ashutosh Pradhan',
  role: 'Frontend Developer',

  about:
    'Ashutosh Pradhan is a Computer Science Engineering student and aspiring software developer with a strong interest in frontend development, machine learning and modern web technologies.',

  focus:
    'His current focus is strengthening frontend development skills while continuing toward full-stack web development.',

  skills: {
    frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
    backend: ['Python', 'Flask', 'FastAPI'],
    database: ['MySQL', 'SQL', 'SQLite'],
    dataML: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Machine Learning',
    ],
    tools: ['Git', 'GitHub', 'VS Code'],
  },
}

const NAV_ITEMS = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Ask AI',
  'Contact',
]

/* =========================================================
   APP
========================================================= */

export default function App() {
  return (
    <>
      <div className="circuit-bg" aria-hidden="true"></div>

      <Navbar />

      <Hero />

      <About />

      <Focus />

      <Skills />

      <Projects />

      <Experience />

      <AskAI />

      <Footer />
    </>
  )
}

/* =========================================================
   NAVBAR
========================================================= */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const getHref = (item) => {
    return `#${item.toLowerCase().replaceAll(' ', '-')}`
  }

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-inner">

          <a
            href="#home"
            className="logo-mark"
            aria-label="Ashutosh Pradhan home"
          >
            AP
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={getHref(item)}
              >
                {item}
              </a>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <a
              href="#contact"
              className="btn btn-yellow btn-sm hire-btn"
            >
              Hire Me
            </a>

            <button
              className="hamburger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={19} />
            </button>
          </div>

        </div>
      </nav>

      {menuOpen && (
        <>
          <div
            className="mobile-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            transition={{
              type: 'tween',
              duration: 0.25,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginBottom: 12,
              }}
            >
              <button
                className="hamburger"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={19} />
              </button>
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={getHref(item)}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <a
              href="#contact"
              className="btn btn-yellow"
              style={{ marginTop: 16 }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </motion.div>
        </>
      )}
    </>
  )
}

/* =========================================================
   HERO
========================================================= */

function Hero() {
  return (
    <header className="hero" id="home">

      <div className="wrap hero-grid">

        <motion.div
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        >

          <div className="badge">
            <span className="dot"></span>
            Frontend Developer
          </div>

          <h1>
            Hi, I'm Ashutosh Pradhan.
          </h1>

          <p className="lead">
            <span
              className="accent"
              style={{
                color: 'var(--yellow)',
                fontWeight: 600,
              }}
            >
              Frontend Developer
            </span>{' '}
            building modern, responsive and user-focused web
            experiences — currently expanding into full-stack
            development and machine learning.
          </p>

          <div className="hero-actions">

            <a
              href="#projects"
              className="btn btn-yellow"
            >
              View My Projects
              <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              className="btn btn-outline"
            >
              Contact Me
            </a>

          </div>

          <div className="hero-socials">

            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <a
              href={`mailto:${LINKS.email}`}
              className="btn-icon"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>

          </div>

        </motion.div>

        <motion.div
          className="avatar-stage"
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
            delay: 0.15,
          }}
        >

          <div
            className="circuit-ring"
            aria-hidden="true"
          ></div>

          <motion.div
            className="avatar-card"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >

            <video
              className="avatar-image"
              src="/ashutosh_intro.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
              poster="/ashutosh.jpeg"
              aria-label="Ashutosh Pradhan introduction video"
            />

            <div className="avatar-overlay"></div>

            <span className="avatar-caption">
              // ashutosh_intro.mp4
            </span>

          </motion.div>

          <FloatChip
            label="React"
            style={{
              top: '8%',
              left: '2%',
            }}
            delay={0}
          />

          <FloatChip
            label="JavaScript"
            style={{
              top: '18%',
              right: '0%',
            }}
            delay={0.6}
          />

          <FloatChip
            label="HTML"
            style={{
              bottom: '20%',
              left: '-2%',
            }}
            delay={1.1}
          />

          <FloatChip
            label="CSS"
            style={{
              bottom: '6%',
              right: '4%',
            }}
            delay={1.6}
          />

        </motion.div>

      </div>
    </header>
  )
}

/* =========================================================
   FLOAT CHIP
========================================================= */

function FloatChip({ label, style, delay }) {
  return (
    <motion.div
      className="float-chip"
      style={style}
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <span
        className="mono"
        style={{
          color: 'var(--yellow)',
        }}
      >
        {'</>'}
      </span>{' '}
      {label}
    </motion.div>
  )
}

/* =========================================================
   SECTION HEADER
========================================================= */

function SectionHead({
  filename,
  title,
  subtitle,
}) {
  return (
    <div className="section-head">

      <div className="editor-tab">

        <span className="traffic">
          <span></span>
          <span></span>
          <span></span>
        </span>

        <span className="filename">
          {filename}
        </span>

      </div>

      <h2>{title}</h2>

      {subtitle && (
        <p className="subtitle">
          {subtitle}
        </p>
      )}

    </div>
  )
}

/* =========================================================
   REVEAL
========================================================= */

function reveal(delay = 0) {
  return {
    initial: {
      opacity: 0,
      y: 24,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      margin: '-80px',
    },

    transition: {
      duration: 0.55,
      ease: 'easeOut',
      delay,
    },
  }
}

/* =========================================================
   ABOUT
========================================================= */

function About() {
  const tags = [
    'Frontend Development',
    'Web Applications',
    'JavaScript',
    'React',
    'Machine Learning',
    'Problem Solving',
    'Full-Stack Learning',
  ]

  return (
    <section id="about">

      <div className="wrap">

        <motion.div {...reveal()}>
          <SectionHead
            filename="about.jsx"
            title="About Me"
          />
        </motion.div>

        <div className="about-grid">

          <motion.div {...reveal(0.1)}>

            <p className="about-text">
              I am a Computer Science Engineering student
              and aspiring software developer with a strong
              interest in frontend development, machine
              learning and modern web technologies.
            </p>

            <p className="about-text">
              I enjoy creating responsive, interactive and
              practical web applications. My current focus
              is strengthening my frontend development skills
              while continuing to build toward full-stack
              web development.
            </p>

            <div className="about-tags">

              {tags.map((tag) => (
                <span
                  className="about-tag"
                  key={tag}
                >
                  {tag}
                </span>
              ))}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}

/* =========================================================
   FOCUS
========================================================= */

function Focus() {
  const items = [
    [
      '01',
      'Frontend Development',
      'Building responsive and interactive interfaces using modern frontend technologies.',
    ],

    [
      '02',
      'JavaScript & React',
      'Improving JavaScript fundamentals, DOM manipulation, component-based development and modern React development.',
    ],

    [
      '03',
      'Full-Stack & Machine Learning',
      'Building toward full-stack development while exploring Python, APIs, databases and machine learning applications.',
    ],
  ]

  return (
    <section
      id="focus"
      style={{
        paddingTop: 0,
      }}
    >

      <div className="wrap">

        <motion.div {...reveal()}>
          <SectionHead
            filename="focus.json"
            title="What I'm Focused On"
          />
        </motion.div>

        <div className="focus-grid">

          {items.map(
            ([num, title, desc], index) => (
              <motion.div
                className="focus-card"
                key={num}
                {...reveal(0.08 * index)}
              >

                <span className="focus-num">
                  {num}
                </span>

                <h3>{title}</h3>

                <p>{desc}</p>

              </motion.div>
            )
          )}

        </div>

      </div>
    </section>
  )
}

/* =========================================================
   SKILLS
========================================================= */

function Skills() {
  const categories = [
    {
      label: 'Frontend',
      icon: Code2,
      items: PROFILE.skills.frontend,
    },

    {
      label: 'Backend / Full-Stack',
      icon: Server,
      items: PROFILE.skills.backend,
    },

    {
      label: 'Database',
      icon: Database,
      items: PROFILE.skills.database,
    },

    {
      label: 'Data / ML',
      icon: BarChart3,
      items: PROFILE.skills.dataML,
    },

    {
      label: 'Tools',
      icon: Wrench,
      items: PROFILE.skills.tools,
    },
  ]

  return (
    <section id="skills">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="skills.json"
            title="Skills"
            subtitle="Technologies I actively use and am building deeper expertise in."
          />

        </motion.div>

        {categories.map((category, index) => {

          const Icon = category.icon

          return (
            <motion.div
              className="skills-category"
              key={category.label}
              {...reveal(0.06 * index)}
            >

              <div className="skills-cat-label">
                {category.label}
              </div>

              <div className="skill-chips">

                {category.items.map((item) => (

                  <div
                    className="skill-chip"
                    key={item}
                  >

                    <span className="icon-box">
                      <Icon size={15} />
                    </span>

                    {item}

                  </div>

                ))}

              </div>

            </motion.div>
          )
        })}

      </div>
    </section>
  )
}

/* =========================================================
   PROJECT BRANDING
========================================================= */

function ProjectBranding() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        marginBottom: 18,
      }}
    >

      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border)',
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 5,
        }}
      >
        <img
          src="/Coder_logo.jpeg"
          alt="The Coder Team logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>

      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border)',
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 5,
        }}
      >
        <img
          src="/Nirman_logo.jpeg"
          alt="Nirman logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>

      <div>

        <div
          style={{
            fontSize: 12,
            color: 'var(--yellow)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Internship Project
        </div>

        <div
          style={{
            fontSize: 13,
            color: 'var(--ink-soft)',
            marginTop: 4,
          }}
        >
          The Coder Team · Nirman
        </div>

      </div>

    </div>
  )
}

/* =========================================================
   PROJECTS
========================================================= */

function Projects() {

  const projects = [

    {
      number: '01',

      title: 'Fake News Detection System',

      description:
        'A machine learning web application developed during a 3-month college AI internship at Nirman. The project was developed by a 4-member team and is designed to classify news as Fake or Real.',

      tech: [
        'Python',
        'Flask',
        'Machine Learning',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'GitHub',
      ],

      internship: true,

      github: LINKS.fakeNewsGithub,

      link: LINKS.fakeNewsDemo,
    },

    {
      number: '02',

      title: 'Personal Portfolio',

      description:
        'A modern responsive developer portfolio built with React, animations, interactive UI and a personal AI assistant.',

      tech: [
        'React',
        'JavaScript',
        'CSS',
        'Framer Motion',
      ],

      link: '#home',
    },

    {
      number: '03',

      title: 'Web Applications',

      description:
        'Responsive web interfaces focused on usability, clean structure, practical functionality and modern frontend development.',

      tech: [
        'HTML',
        'CSS',
        'JavaScript',
      ],

      link: null,
    },

  ]

  return (
    <section id="projects">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="projects.jsx"
            title="Projects"
            subtitle="Selected work, internship project and projects from my development journey."
          />

        </motion.div>

        <div className="focus-grid">

          {projects.map((project, index) => (

            <motion.div
              className="focus-card"
              key={project.number}
              {...reveal(index * 0.08)}
            >

              <span className="focus-num">
                {project.number}
              </span>

              {project.internship && (
                <ProjectBranding />
              )}

              <h3>
                {project.title}
              </h3>

              {project.internship && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    marginTop: 10,
                    marginBottom: 12,
                    flexWrap: 'wrap',
                  }}
                >

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      color: 'var(--yellow)',
                      fontWeight: 600,
                    }}
                  >
                    <BriefcaseBusiness size={14} />
                    College AI Internship
                  </div>

                  <span
                    style={{
                      color: 'var(--ink-faint)',
                    }}
                  >
                    ·
                  </span>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      color: 'var(--ink-soft)',
                    }}
                  >
                    <Users size={14} />
                    4-Member Team
                  </div>

                </div>
              )}

              <p>
                {project.description}
              </p>

              <div className="about-tags">

                {project.tech.map((technology) => (

                  <span
                    className="about-tag"
                    key={technology}
                  >
                    {technology}
                  </span>

                ))}

              </div>

              {project.internship && (
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    flexWrap: 'wrap',
                    marginTop: 18,
                  }}
                >

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-yellow"
                    style={{
                      display: 'inline-flex',
                    }}
                  >
                    Live Demo
                    <ExternalLink size={15} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{
                      display: 'inline-flex',
                    }}
                  >
                    GitHub
                    <Github size={15} />
                  </a>

                </div>
              )}

              {project.title === 'Personal Portfolio' && (
                <a
                  href="#home"
                  className="btn btn-outline"
                  style={{
                    marginTop: 18,
                    display: 'inline-flex',
                  }}
                >
                  View Portfolio
                  <ArrowRight size={15} />
                </a>
              )}

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  )
}

/* =========================================================
   EXPERIENCE
========================================================= */

function Experience() {
  return (
    <section id="experience">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="experience.json"
            title="Experience"
            subtitle="Internship experience and practical development journey."
          />

        </motion.div>

        <motion.div
          className="focus-card"
          {...reveal(0.1)}
        >

          <span className="focus-num">
            01
          </span>

          {/* Internship Logos */}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 20,
              flexWrap: 'wrap',
            }}
          >

            <div
              style={{
                width: 95,
                height: 75,
                borderRadius: 14,
                background: '#fff',
                border: '1px solid var(--border)',
                padding: 7,
                overflow: 'hidden',
              }}
            >
              <img
                src="/Coder_logo.jpeg"
                alt="The Coder Team"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            <div
              style={{
                width: 95,
                height: 75,
                borderRadius: 14,
                background: '#000',
                border: '1px solid var(--border)',
                padding: 7,
                overflow: 'hidden',
              }}
            >
              <img
                src="/Nirman_logo.jpeg"
                alt="Nirman"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

          </div>

          <h3>
            AI Internship — Nirman
          </h3>

          <p
            style={{
              color: 'var(--yellow)',
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            3-Month College Internship · Completed August 2026
          </p>

          <p>
            Completed a 3-month AI internship as part of my
            college internship program at Nirman. During the
            internship, I worked with a 4-member team on
            developing a machine learning based web application
            for fake news detection.
          </p>

          <p>
            Our project, Fake News Detection System, was built
            using Python, Flask, Machine Learning, MySQL,
            HTML, CSS and JavaScript. GitHub was used for
            project version control and collaboration.
          </p>

          <p>
            My contribution involved working on the prediction
            interface, database integration, testing,
            documentation, GitHub management and coordination
            with the team during the project development
            process.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              marginBottom: 14,
              color: 'var(--ink-soft)',
              fontSize: 13,
            }}
          >
            <Users size={15} />
            <span>
              Project developed by a 4-member team
            </span>
          </div>

          <div className="about-tags">

            <span className="about-tag">
              Python
            </span>

            <span className="about-tag">
              Flask
            </span>

            <span className="about-tag">
              Machine Learning
            </span>

            <span className="about-tag">
              MySQL
            </span>

            <span className="about-tag">
              HTML
            </span>

            <span className="about-tag">
              CSS
            </span>

            <span className="about-tag">
              JavaScript
            </span>

            <span className="about-tag">
              GitHub
            </span>

          </div>

          {/* Project Links */}

          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              marginTop: 20,
            }}
          >

            <a
              href={LINKS.fakeNewsDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yellow"
              style={{
                display: 'inline-flex',
              }}
            >
              View Live Project
              <ExternalLink size={15} />
            </a>

            <a
              href={LINKS.fakeNewsGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{
                display: 'inline-flex',
              }}
            >
              View GitHub
              <Github size={15} />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

/* =========================================================
   ASK AI
========================================================= */

function AskAI() {

  const [question, setQuestion] = useState('')

  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text:
        "Hi! I'm Ashutosh's AI assistant. Ask me about Ashutosh, his skills, internship, projects, learning journey, portfolio, or contact information.",
    },
  ])

  function getPersonalAnswer(input) {

    const text = input
      .toLowerCase()
      .trim()

    if (
      text.includes('who is ashutosh') ||
      text.includes('who is ashutosh pradhan') ||
      text.includes('about ashutosh') ||
      text.includes('tell me about ashutosh') ||
      text.includes('tell me about him')
    ) {

      return `${PROFILE.name} is a ${PROFILE.role}. ${PROFILE.about} ${PROFILE.focus}`

    }

    if (
      text.includes('internship') ||
      text.includes('intern') ||
      text.includes('nirman')
    ) {

      return `Ashutosh completed a 3-month college AI internship at Nirman in August 2026. During the internship, he worked with a 4-member team on a Fake News Detection System using Python, Flask, Machine Learning, MySQL, HTML, CSS, JavaScript and GitHub.`

    }

    if (
      text.includes('fake news') ||
      text.includes('fake news detection') ||
      text.includes('machine learning project')
    ) {

      return `Ashutosh worked with a 4-member team on a Fake News Detection System during his AI internship at Nirman. The project uses Python, Flask, Machine Learning, MySQL, HTML, CSS, JavaScript and GitHub to build a web application for classifying news as Fake or Real.

Live Demo: ${LINKS.fakeNewsDemo}

GitHub Repository: ${LINKS.fakeNewsGithub}`

    }

    if (
      text.includes('skill') ||
      text.includes('skills') ||
      text.includes('technology') ||
      text.includes('tech stack') ||
      text.includes('what can he do')
    ) {

      return `Ashutosh's current skills include:

Frontend: ${PROFILE.skills.frontend.join(', ')}.

Backend / Full-Stack: ${PROFILE.skills.backend.join(', ')}.

Database: ${PROFILE.skills.database.join(', ')}.

Data / ML: ${PROFILE.skills.dataML.join(', ')}.

Tools: ${PROFILE.skills.tools.join(', ')}.`

    }

    if (
      text.includes('learn') ||
      text.includes('learning') ||
      text.includes('currently doing') ||
      text.includes('focus')
    ) {

      return PROFILE.focus

    }

    if (
      text.includes('email') ||
      text.includes('contact') ||
      text.includes('how can i contact') ||
      text.includes('hire') ||
      text.includes('phone') ||
      text.includes('number')
    ) {

      return `You can contact Ashutosh by email at ${LINKS.email}. You can also connect with him through LinkedIn or GitHub.`

    }

    if (text.includes('github')) {

      return `Ashutosh's GitHub profile is: ${LINKS.github}`

    }

    if (text.includes('linkedin')) {

      return `Ashutosh's LinkedIn profile is: ${LINKS.linkedin}`

    }

    if (
      text.includes('website') ||
      text.includes('portfolio') ||
      text.includes('this site')
    ) {

      return `This is Ashutosh Pradhan's personal developer portfolio. It showcases his frontend development skills, internship experience, projects, technologies, learning journey and contact information.`

    }

    if (text.includes('react')) {

      return `React is one of Ashutosh's frontend technologies. He is using React to improve his component-based frontend development skills.`

    }

    if (text.includes('javascript')) {

      return `JavaScript is one of Ashutosh's core frontend technologies. He is working on strengthening JavaScript fundamentals and modern React development.`

    }

    if (
      text.includes('team') ||
      text.includes('team members') ||
      text.includes('how many people')
    ) {

      return `The Fake News Detection System was developed by Ashutosh and a team of 4 members during the college AI internship.`

    }

    return null
  }

  async function askAI(event) {

    event.preventDefault()

    const cleanQuestion = question.trim()

    if (!cleanQuestion || loading) {
      return
    }

    setMessages((previous) => [
      ...previous,
      {
        role: 'user',
        text: cleanQuestion,
      },
    ])

    setQuestion('')

    setLoading(true)

    try {

      const personalAnswer =
        getPersonalAnswer(cleanQuestion)

      if (personalAnswer) {

        await new Promise(
          (resolve) => setTimeout(resolve, 400)
        )

        setMessages((previous) => [
          ...previous,
          {
            role: 'assistant',
            text: personalAnswer,
          },
        ])

        return
      }

      const response = await fetch(
        '/api/chat',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            question: cleanQuestion,

            profile: PROFILE,

            links: LINKS,

            system: `
You are Ashutosh Pradhan's personal portfolio AI assistant.

You can answer general questions helpfully.

For questions about Ashutosh, ONLY use the supplied profile.

Never invent:
- phone numbers
- addresses
- jobs
- companies
- project details
- education details
- experience
- personal information

Ashutosh completed a 3-month college AI internship at Nirman in August 2026.

During the internship he worked with a 4-member team on a Fake News Detection System using:

Python, Flask, Machine Learning, MySQL, HTML, CSS, JavaScript and GitHub.

Project GitHub:
https://github.com/Ashu8297/Fake-News-Detector

Project deployment:
https://fake-news-detector-1-dyz0.onrender.com

If information about Ashutosh is not supplied,
say that the portfolio does not provide that information.

Be friendly, concise and professional.
            `,
          }),
        }
      )

      if (!response.ok) {
        throw new Error(
          `Server returned ${response.status}`
        )
      }

      const data = await response.json()

      const answer =
        data.answer ||
        data.message ||
        data.response

      if (!answer) {
        throw new Error(
          'No answer received from AI server'
        )
      }

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: answer,
        },
      ])

    } catch (error) {

      console.error(
        'Ask AI error:',
        error
      )

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text:
            "I can answer questions about Ashutosh's profile, internship, projects, skills and contact information. General AI questions need the /api/chat LLM backend to be connected.",
        },
      ])

    } finally {

      setLoading(false)

    }
  }

  function quickAsk(text) {
    setQuestion(text)
  }

  return (
    <section id="ask-ai">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="assistant.ai"
            title="Ask My AI Assistant"
            subtitle="Ask about Ashutosh, his internship, projects, skills, learning journey, portfolio, or contact information."
          />

        </motion.div>

        <motion.div
          className="ai-card"
          {...reveal(0.1)}
        >

          <div className="ai-header">

            <div className="ai-title">

              <div className="ai-icon">
                <Bot size={20} />
              </div>

              <div>
                <strong>
                  Ashutosh AI
                </strong>

                <span>
                  Personal portfolio assistant
                </span>
              </div>

            </div>

            <div className="ai-status">
              <span></span>
              Online
            </div>

          </div>

          <div className="ai-messages">

            {messages.map(
              (message, index) => (

                <div
                  key={index}
                  className={`ai-message ${
                    message.role === 'user'
                      ? 'user-message'
                      : 'assistant-message'
                  }`}
                >

                  <div className="message-icon">

                    {message.role === 'user' ? (
                      <User size={15} />
                    ) : (
                      <Sparkles size={15} />
                    )}

                  </div>

                  <div className="message-text">
                    {message.text}
                  </div>

                </div>
              )
            )}

            {loading && (

              <div className="ai-message assistant-message">

                <div className="message-icon">
                  <Sparkles size={15} />
                </div>

                <div className="typing">

                  <span></span>
                  <span></span>
                  <span></span>

                </div>

              </div>

            )}

          </div>

          <form
            className="ai-input-area"
            onSubmit={askAI}
          >

            <input
              type="text"
              value={question}
              onChange={(event) =>
                setQuestion(event.target.value)
              }
              placeholder="Ask me about Ashutosh..."
              disabled={loading}
              aria-label="Ask AI a question"
            />

            <button
              type="submit"
              className="ai-send"
              disabled={
                loading ||
                !question.trim()
              }
              aria-label="Send question"
            >
              <Send size={17} />
            </button>

          </form>

          <div className="ai-suggestions">

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  'Who is Ashutosh Pradhan?'
                )
              }
            >
              Who is Ashutosh?
            </button>

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  "What are Ashutosh's skills?"
                )
              }
            >
              His skills
            </button>

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  'Tell me about Ashutosh internship'
                )
              }
            >
              Internship
            </button>

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  'Tell me about the Fake News Detection project'
                )
              }
            >
              Fake News Project
            </button>

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  'How many team members worked on the project?'
                )
              }
            >
              Team
            </button>

            <button
              type="button"
              onClick={() =>
                quickAsk(
                  'How can I contact Ashutosh?'
                )
              }
            >
              Contact
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

/* =========================================================
   FOOTER / CONTACT
========================================================= */

function Footer() {

  return (
    <footer id="contact">

      <div
        className="wrap"
        style={{
          borderTop:
            '1px solid var(--border)',

          paddingTop: 32,

          display: 'flex',

          flexWrap: 'wrap',

          gap: 16,

          justifyContent:
            'space-between',

          alignItems: 'center',
        }}
      >

        <div>

          <div
            style={{
              fontFamily:
                'Sora, sans-serif',

              fontWeight: 700,

              fontSize: 16,
            }}
          >
            Ashutosh Pradhan
          </div>

          <div
            style={{
              fontSize: 13,

              color:
                'var(--ink-soft)',

              marginTop: 4,
            }}
          >
            Frontend Developer · Growing
            toward Full-Stack Development
          </div>

          <div
            style={{
              marginTop: 12,

              display: 'flex',

              flexDirection: 'column',

              gap: 6,

              fontSize: 13,
            }}
          >

            <a
              href={`mailto:${LINKS.email}`}
              style={{
                color:
                  'var(--ink-soft)',
              }}
            >
              {LINKS.email}
            </a>

          </div>

        </div>

        <div
          style={{
            display: 'flex',
            gap: 10,
          }}
        >

          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-icon"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>

          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-icon"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>

          <a
            href={`mailto:${LINKS.email}`}
            className="btn-icon"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>

        </div>

      </div>

      <div
        className="wrap"
        style={{
          marginTop: 20,
          fontSize: 12.5,
          color: 'var(--ink-faint)',
        }}
      >
        © 2026 Ashutosh Pradhan.
        All rights reserved.
      </div>

    </footer>
  )
}