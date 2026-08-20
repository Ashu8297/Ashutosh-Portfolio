import { useEffect, useRef, useState } from 'react'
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
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react'

/* =========================================================
   PERSONAL DATA
========================================================= */

const LINKS = {
  github: 'https://github.com/Ashu8297',

  linkedin:
    'https://www.linkedin.com/in/ashutosh-pradhan-75bb613b2/',

  email: 'ashutoshpradhan1089@gmail.com',

  fakeNewsGithub:
    'https://github.com/Ashu8297/Fake-News-Detector',

  fakeNewsDemo:
    'https://fake-news-detector-1-dyz0.onrender.com',
}

const RESUME_FILE = '/RESUME_ASHU.pdf'

const PROFILE = {
  name: 'Ashutosh Pradhan',
  role: 'Frontend Developer',
  about:
    'Ashutosh Pradhan is a Computer Science Engineering (CSE) B.Tech student from Ranpur Block, Nayagarh District, Odisha. He is currently in 4th year, 7th semester, with a current CGPA of 7.84 after completing 6 semesters.',
  focus:
    'His main interests are frontend development, backend development, full-stack development and data analytics. He is strengthening frontend skills while learning toward full-stack development.',
  education: {
    degree: 'B.Tech in Computer Science Engineering (CSE)',
    year: '4th Year',
    semester: '7th Semester',
    completedSemesters: 6,
    cgpa: '7.84',
    location: 'Ranpur Block, Nayagarh District, Odisha',
  },
  dob: '13/03/2006',
  skills: {
    frontend: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
    ],
    backend: [
      'Python',
      'Node.js',
      'Flask',
      'FastAPI',
    ],
    database: [
      'SQL',
      'MySQL',
      'SQLite',
    ],
    dataML: [
      'Python',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
    ],
    tools: [
      'Git',
      'GitHub',
      'MS Office',
      'MS Word',
      'MS Excel',
    ],
  },
  interests: [
    'Frontend Development',
    'Backend Development',
    'Full-Stack Development',
    'Data Analytics',
    'Machine Learning',
  ],
  experience: {
    aiInternship: {
      company: 'Nirman',
      duration: '3 Months',
      completed: 'August 2026',
      project: 'Fake News Detection',
      teamSize: 4,
      technologies: [
        'Python',
        'Flask',
        'Machine Learning',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
      ],
    },
    codeAlphaInternship: {
      company: 'CodeAlpha',
      project: 'E-commerce Website',
      description:
        'Built a normal e-commerce website as an assigned internship project with product display, add-to-cart, buy, login and logout functionality.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
      ],
    },
  },
  projects: [
    {
      title: 'Fake News Detection',
      description:
        'A fake news detection project developed during a 3-month college AI internship.',
      technologies: [
        'Python',
        'Flask',
        'Machine Learning',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
      ],
    },
    {
      title: 'Digital Clock',
      description:
        'A digital clock project built during 2nd year.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
      ],
    },
    {
      title: 'E-commerce Website',
      description:
        'An assigned CodeAlpha internship project with product display, add-to-cart, buy, login and logout functionality.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
      ],
    },
  ],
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
      <div
        className="circuit-bg"
        aria-hidden="true"
      />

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
    return `#${item
      .toLowerCase()
      .replaceAll(' ', '-')}`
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
            initial={{
              x: '100%',
            }}
            animate={{
              x: 0,
            }}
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
              style={{
                marginTop: 16,
              }}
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
  const [soundOn, setSoundOn] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)

  /* =======================================================
     VIDEO REF
  ======================================================= */

  const videoRef = useRef(null)

  /* =======================================================
     SOUND TOGGLE
  ======================================================= */

  const toggleSound = async () => {
    const video = videoRef.current

    if (!video) return

    try {
      if (video.muted) {
        video.muted = false
        video.volume = 1

        setSoundOn(true)

        if (video.paused) {
          await video.play()
          setIsPlaying(true)
        }
      } else {
        video.muted = true

        setSoundOn(false)
      }
    } catch (error) {
      console.log('Sound toggle error:', error)
    }
  }

  /* =======================================================
     PLAY / PAUSE
  ======================================================= */

  const togglePlay = async () => {
    const video = videoRef.current

    if (!video) return

    try {
      if (video.paused) {
        await video.play()

        setIsPlaying(true)
      } else {
        video.pause()

        setIsPlaying(false)
      }
    } catch (error) {
      console.log('Video play error:', error)
    }
  }

  /* =======================================================
     UPDATE PLAY STATE
  ======================================================= */

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    const handlePlay = () => {
      setIsPlaying(true)
    }

    const handlePause = () => {
      setIsPlaying(false)
    }

    video.addEventListener(
      'play',
      handlePlay
    )

    video.addEventListener(
      'pause',
      handlePause
    )

    return () => {
      video.removeEventListener(
        'play',
        handlePlay
      )

      video.removeEventListener(
        'pause',
        handlePause
      )
    }
  }, [])

  return (
    <header
      className="hero"
      id="home"
    >

      <div className="wrap hero-grid">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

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

            building modern, responsive
            and user-focused web experiences
            — currently expanding into
            full-stack development and
            machine learning.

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

            <a
              href={RESUME_FILE}
              download
              className="btn btn-outline"
              title="Download Ashutosh Pradhan Resume"
            >
              Download Resume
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

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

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

          {/* =================================================
              CIRCULAR VIDEO CARD
          ================================================= */}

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
            style={{
              width: 'min(430px, 78vw)',
              height: 'min(430px, 78vw)',
              maxWidth: 430,
              maxHeight: 430,
              minWidth: 260,
              minHeight: 260,
              borderRadius: '50%',
              overflow: 'hidden',
              position: 'relative',
              border:
                '2px solid rgba(255, 193, 7, 0.45)',
              boxShadow:
                '0 0 0 1px rgba(255,193,7,0.08), 0 0 60px rgba(255,193,7,0.10)',
              background: '#07111f',
            }}
          >

            {/* =================================================
                PROFILE VIDEO

                FILE:
                public/ashutosh_intro.mp4
            ================================================= */}

            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/ashutosh.jpeg"
              aria-label="Ashutosh Pradhan introduction video"
              className="avatar-image"

              onLoadedData={() => {
                const video = videoRef.current

                if (video) {
                  video.muted = true

                  video
                    .play()
                    .then(() => {
                      setIsPlaying(true)
                    })
                    .catch(() => {
                      setIsPlaying(false)
                    })
                }
              }}

              style={{
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                borderRadius: '50%',
              }}
            >

              {/* =================================================
                  IMPORTANT:
                  VIDEO FILE NAME = ashutosh_intro.mp4
              ================================================= */}

              <source
                src="/ashutosh_intro.mp4"
                type="video/mp4"
              />

              Your browser does not support
              the video tag.

            </video>

            {/* =================================================
                DARK OVERLAY
            ================================================= */}

            <div
              className="avatar-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                pointerEvents: 'none',
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0.04), rgba(0,0,0,0.12))',
              }}
            />

            {/* =================================================
                VIDEO FILE CAPTION
            ================================================= */}

            <span
              className="avatar-caption"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 18,
                transform: 'translateX(-50%)',
                zIndex: 5,
                whiteSpace: 'nowrap',
              }}
            >
              // ashutosh_intro.mp4
            </span>

            {/* =================================================
                VIDEO CONTROLS
            ================================================= */}

            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 55,
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                zIndex: 10,
              }}
            >

              {/* =================================================
                  PLAY / PAUSE BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={togglePlay}
                aria-label={
                  isPlaying
                    ? 'Pause video'
                    : 'Play video'
                }
                title={
                  isPlaying
                    ? 'Pause video'
                    : 'Play video'
                }
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border:
                    '1px solid rgba(255,193,7,0.55)',
                  background:
                    'rgba(5,12,24,0.88)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter:
                    'blur(10px)',
                  transition:
                    'all 0.2s ease',
                }}
              >
                {isPlaying ? (
                  <Pause size={17} />
                ) : (
                  <Play size={17} />
                )}
              </button>

              {/* =================================================
                  SOUND ON / OFF BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={toggleSound}
                aria-label={
                  soundOn
                    ? 'Turn sound off'
                    : 'Turn sound on'
                }
                title={
                  soundOn
                    ? 'Turn sound off'
                    : 'Turn sound on'
                }
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border:
                    '1px solid rgba(255,193,7,0.55)',
                  background:
                    'rgba(5,12,24,0.88)',
                  color: 'var(--yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter:
                    'blur(10px)',
                  transition:
                    'all 0.2s ease',
                }}
              >

                {soundOn ? (
                  <Volume2 size={18} />
                ) : (
                  <VolumeX size={18} />
                )}

              </button>

            </div>

          </motion.div>

          {/* =================================================
              FLOATING SKILL CHIPS
          ================================================= */}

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

function FloatChip({
  label,
  style,
  delay,
}) {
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

      <h2>
        {title}
      </h2>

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
              I am a Computer Science
              Engineering student and aspiring
              software developer with a strong
              interest in frontend development,
              machine learning and modern web
              technologies.
            </p>

            <p className="about-text">
              I enjoy creating responsive,
              interactive and practical web
              applications. My current focus
              is strengthening my frontend
              development skills while
              continuing to build toward
              full-stack web development.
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
                {...reveal(
                  0.08 * index
                )}
              >

                <span className="focus-num">
                  {num}
                </span>

                <h3>
                  {title}
                </h3>

                <p>
                  {desc}
                </p>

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
      items:
        PROFILE.skills.frontend,
    },

    {
      label: 'Backend / Full-Stack',
      icon: Server,
      items:
        PROFILE.skills.backend,
    },

    {
      label: 'Database',
      icon: Database,
      items:
        PROFILE.skills.database,
    },

    {
      label: 'Data / ML',
      icon: BarChart3,
      items:
        PROFILE.skills.dataML,
    },

    {
      label: 'Tools',
      icon: Wrench,
      items:
        PROFILE.skills.tools,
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

        {categories.map(
          (category, index) => {

            const Icon =
              category.icon

            return (

              <motion.div
                className="skills-category"
                key={category.label}
                {...reveal(
                  0.06 * index
                )}
              >

                <div className="skills-cat-label">
                  {category.label}
                </div>

                <div className="skill-chips">

                  {category.items.map(
                    (item) => (

                      <div
                        className="skill-chip"
                        key={item}
                      >

                        <span className="icon-box">
                          <Icon size={15} />
                        </span>

                        {item}

                      </div>

                    )
                  )}

                </div>

              </motion.div>

            )
          }
        )}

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

      {/* CODER LOGO */}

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

      {/* NIRMAN LOGO */}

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

      title:
        'Fake News Detection System',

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

      github:
        LINKS.fakeNewsGithub,

      link:
        LINKS.fakeNewsDemo,
    },

    {
      number: '02',

      title:
        'Personal Portfolio',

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

      title:
        'Web Applications',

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

          {projects.map(
            (project, index) => (

              <motion.div
                className="focus-card"
                key={project.number}
                {...reveal(
                  index * 0.08
                )}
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
                      marginBottom: 12,
                      color:
                        'var(--yellow)',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >

                    <Users size={15} />

                    4 Member Team

                  </div>

                )}

                <p>
                  {project.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 7,
                    marginTop: 18,
                  }}
                >

                  {project.tech.map(
                    (tech) => (

                      <span
                        key={tech}
                        className="about-tag"
                        style={{
                          fontSize: 12,
                        }}
                      >
                        {tech}
                      </span>

                    )
                  )}

                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginTop: 22,
                  }}
                >

                  {project.github && (

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Github size={15} />
                      GitHub
                    </a>

                  )}

                  {project.link && (

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-yellow btn-sm"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>

                  )}

                </div>

              </motion.div>

            )
          )}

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
            filename="experience.jsx"
            title="Experience"
            subtitle="My learning and practical development experience."
          />

        </motion.div>

        <div className="focus-grid">

          <motion.div
            className="focus-card"
            {...reveal(0.1)}
          >

            <span className="focus-num">
              01
            </span>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 12,
              }}
            >

              <BriefcaseBusiness
                size={20}
              />

              <h3
                style={{
                  margin: 0,
                }}
              >
                AI / Machine Learning Internship
              </h3>

            </div>

            <p
              style={{
                color:
                  'var(--yellow)',
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              Nirman · 3 Months
            </p>

            <p>
              Worked as part of a 4-member
              team on a Fake News Detection
              System using Python, Flask,
              machine learning, MySQL and
              frontend technologies.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 7,
                marginTop: 18,
              }}
            >

              {[
                'Python',
                'Flask',
                'Machine Learning',
                'MySQL',
                'HTML',
                'CSS',
                'JavaScript',
              ].map((item) => (

                <span
                  className="about-tag"
                  key={item}
                >
                  {item}
                </span>

              ))}

            </div>

          </motion.div>

          <motion.div
            className="focus-card"
            {...reveal(0.18)}
          >

            <span className="focus-num">
              02
            </span>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 12,
              }}
            >

              <Code2 size={20} />

              <h3
                style={{
                  margin: 0,
                }}
              >
                Frontend Development
              </h3>

            </div>

            <p
              style={{
                color:
                  'var(--yellow)',
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              Current Focus
            </p>

            <p>
              Currently strengthening
              frontend development skills
              with HTML, CSS, JavaScript,
              React and modern UI development
              while continuing toward
              full-stack development.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 7,
                marginTop: 18,
              }}
            >

              {[
                'HTML',
                'CSS',
                'JavaScript',
                'React',
                'Git',
                'GitHub',
              ].map((item) => (

                <span
                  className="about-tag"
                  key={item}
                >
                  {item}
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
   ASK AI
========================================================= */

function AskAI() {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      text:
        "Hi! I'm Ashutosh's AI assistant. You can chat with me normally or ask me about one specific thing about Ashutosh.",
    },
  ])
  const [loading, setLoading] = useState(false)
  const [unknownCount, setUnknownCount] = useState(0)

  const suggestions = [
    'What is Ashutosh\'s experience?',
    'Which college does Ashutosh study at?',
    'What is Ashutosh studying?',
    'What is Ashutosh\'s current CGPA?',
    'What projects has Ashutosh built?',
    'What are Ashutosh\'s skills?',
  ]

  const getAge = () => {
    const birthDate = new Date(2006, 2, 13)
    const today = new Date()

    let age = today.getFullYear() - birthDate.getFullYear()

    const birthdayNotReached =
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate())

    if (birthdayNotReached) age -= 1

    return age
  }

  const getResponse = (q) => {
    const clean = q.trim().toLowerCase()

    // Normal conversation
    if (/^(hi|hii|hiii|hello|hey|hey there|good morning|good afternoon|good evening|good night)[!. ]*$/.test(clean)) {
      return "Hi! I'm Ashutosh's AI assistant. How can I help you?"
    }

    if (
      clean.includes('i am ashutosh') ||
      clean.includes("i'm ashutosh") ||
      clean.includes('my name is ashutosh') ||
      clean.includes('this is ashutosh')
    ) {
      return 'Hi Ashutosh! Nice to meet you. I’m your AI assistant for the portfolio. What would you like to know?'
    }

    if (
      clean === 'thank you' ||
      clean === 'thanks' ||
      clean.includes('thank you') ||
      clean.includes('thanks a lot')
    ) {
      return "You're welcome!"
    }

    if (
      clean === 'ok' ||
      clean === 'okay' ||
      clean === 'alright' ||
      clean === 'got it'
    ) {
      return 'Okay! Feel free to ask me anything about Ashutosh that is covered in this portfolio.'
    }

    if (
      clean.includes('how are you') ||
      clean.includes('how r u') ||
      clean.includes('how are u')
    ) {
      return "I'm doing great, thank you! I'm ready to answer questions about Ashutosh."
    }

    if (
      clean.includes('what can you do') ||
      clean.includes('what do you do') ||
      clean.includes('help me')
    ) {
      return 'I can answer specific questions about Ashutosh’s age, DOB, B.Tech/CSE education, semester, CGPA, location, skills, projects, internships, interests and contact email. I can also chat with you normally.'
    }

    // Contact: only share the Gmail address.
    if (
      clean.includes('email') ||
      clean.includes('gmail') ||
      clean.includes('contact') ||
      clean.includes('contact details') ||
      clean.includes('how can i contact')
    ) {
      return `You can contact Ashutosh at ${LINKS.email}.`
    }

    // Personal details
    if (
      clean.includes('age') ||
      clean.includes('how old') ||
      clean.includes('old is ashutosh')
    ) {
      return `Ashutosh Pradhan is ${getAge()} years old. His date of birth is 13/03/2006.`
    }

    if (
      clean.includes('dob') ||
      clean.includes('date of birth') ||
      clean.includes('birth date') ||
      clean.includes('born')
    ) {
      return 'Ashutosh Pradhan was born on 13/03/2006.'
    }

    if (
      clean.includes('education') ||
      clean.includes('btech') ||
      clean.includes('b.tech') ||
      clean.includes('degree') ||
      clean.includes('study') ||
      clean.includes('studying') ||
      clean.includes('course') ||
      clean.includes('semester') ||
      clean.includes('year of study')
    ) {
      return 'Ashutosh is pursuing B.Tech in Computer Science Engineering (CSE). He is currently in 4th year, 7th semester, and he has completed 6 semesters with a current CGPA of 7.84.'
    }

    if (
      clean.includes('college') ||
      clean.includes('university') ||
      clean.includes('which college')
    ) {
      return 'Ashutosh is pursuing B.Tech in Computer Science Engineering (CSE). His college name has not been provided in the portfolio data yet.'
    }

    if (
      clean.includes('cgpa') ||
      clean.includes('gpa') ||
      clean.includes('marks') ||
      clean.includes('grade')
    ) {
      return 'Ashutosh’s current CGPA is 7.84 after completing 6 semesters.'
    }

    if (
      clean.includes('where is ashutosh') ||
      clean.includes('where from') ||
      clean.includes('location') ||
      clean.includes('from where') ||
      clean.includes('native place') ||
      clean.includes('hometown') ||
      clean.includes('nayagarh') ||
      clean.includes('ranpur')
    ) {
      return 'Ashutosh is from Ranpur Block, Nayagarh District, Odisha.'
    }

    // Experience / internships
    if (
      clean.includes('experience') ||
      clean.includes('work experience') ||
      clean.includes('professional experience')
    ) {
      return 'Ashutosh recently completed a 3-month AI internship at college with Nirman, which ended in August 2026. He worked in a 4-member team on a Fake News Detection project. He also completed a CodeAlpha internship assignment where he built an e-commerce website.'
    }

    if (
      clean.includes('internship') ||
      clean.includes('intern') ||
      clean.includes('interned')
    ) {
      return 'Ashutosh completed a 3-month AI internship at college with Nirman, which ended in August 2026. During it, he worked in a 4-member team on a Fake News Detection project. He also had a CodeAlpha internship assignment for an e-commerce website.'
    }

    if (
      clean.includes('fake news') ||
      clean.includes('fake-news')
    ) {
      return 'Ashutosh built a Fake News Detection project during his 3-month college AI internship. It was developed by a 4-member team using Python, Flask, Machine Learning, MySQL, HTML, CSS and JavaScript.'
    }

    if (
      clean.includes('digital clock') ||
      clean.includes('clock project')
    ) {
      return 'Ashutosh built a Digital Clock project during his 2nd year using HTML, CSS and JavaScript.'
    }

    if (
      clean.includes('ecommerce') ||
      clean.includes('e-commerce') ||
      clean.includes('shopping website') ||
      clean.includes('add to cart') ||
      clean.includes('cart') ||
      clean.includes('codealpha')
    ) {
      return 'Ashutosh built a normal e-commerce website as a CodeAlpha internship assignment. It included product display, add-to-cart, buy, login and logout functionality.'
    }

    if (
      clean === 'project' ||
      clean === 'projects' ||
      clean.includes('what projects') ||
      clean.includes('projects has ashutosh') ||
      clean.includes('project has ashutosh')
    ) {
      return 'Ashutosh has worked on a Fake News Detection project during his AI internship, a Digital Clock project in his 2nd year, and an e-commerce website as a CodeAlpha internship assignment.'
    }

    // Skills / interests
    if (
      clean.includes('frontend') ||
      clean.includes('front end')
    ) {
      return 'Ashutosh is interested in frontend development and works with HTML, CSS, JavaScript and React.'
    }

    if (
      clean.includes('backend') ||
      clean.includes('back end')
    ) {
      return 'Ashutosh is learning backend development. He knows Python and is learning Node.js, along with SQL and database concepts.'
    }

    if (
      clean.includes('full stack') ||
      clean.includes('fullstack')
    ) {
      return 'Ashutosh is interested in full-stack development. He is strengthening frontend skills with HTML, CSS, JavaScript and React, while learning backend development with Python and Node.js and working with SQL.'
    }

    if (
      clean.includes('data analytics') ||
      clean.includes('data analysis') ||
      clean.includes('analytics')
    ) {
      return 'Ashutosh is interested in data analytics and has learned Python, NumPy, Pandas, Matplotlib, SQL and MS Excel.'
    }

    if (
      clean.includes('skill') ||
      clean.includes('technology') ||
      clean.includes('technologies') ||
      clean.includes('tech stack')
    ) {
      return 'Ashutosh has learned HTML, CSS, JavaScript, React, Python, NumPy, Pandas, Matplotlib, Scikit-learn, SQL, MySQL, MS Office, MS Word and MS Excel. He is also learning backend and full-stack development, including Node.js.'
    }

    if (
      clean.includes('interest') ||
      clean.includes('interested in') ||
      clean.includes('what does ashutosh like')
    ) {
      return 'Ashutosh is interested in frontend development, backend development, full-stack development and data analytics.'
    }

    if (
      clean.includes('about ashutosh') ||
      clean === 'who is ashutosh' ||
      clean === 'tell me about ashutosh'
    ) {
      return 'Ashutosh Pradhan is a B.Tech Computer Science Engineering student from Ranpur Block, Nayagarh District, Odisha. He is currently in 4th year, 7th semester with a CGPA of 7.84 and is interested in frontend, backend, full-stack development and data analytics.'
    }

    return null
  }

  const askQuestion = (suggestedQuestion = null) => {
    const userQuestion = (suggestedQuestion || question).trim()

    if (!userQuestion || loading) {
      if (!userQuestion) {
        setMessages((prev) => [
          ...prev,
          {
            type: 'assistant',
            text: 'Please type a message or choose one of the suggested questions below.',
          },
        ])
      }
      return
    }

    const q = userQuestion.toLowerCase()

    setMessages((prev) => [
      ...prev,
      {
        type: 'user',
        text: userQuestion,
      },
    ])

    setQuestion('')
    setLoading(true)

    setTimeout(() => {
      const response = getResponse(q)
      let finalResponse = response

      if (!response) {
        const nextUnknownCount = unknownCount + 1
        setUnknownCount(nextUnknownCount)

        if (nextUnknownCount === 1) {
          finalResponse = "Sorry, I can't help with that yet because it is outside the information I have about Ashutosh. You can ask me about his education, age, CGPA, skills, projects, internship, interests or contact email."
        } else {
          finalResponse = "Sorry, I can't help with that. I have only limited data about Ashutosh in this portfolio, so I don't want to guess or give you incorrect information. For job-related or detailed questions, please talk directly with Ashutosh."
        }
      } else {
        // A valid supported question resets the unknown-question reminder.
        setUnknownCount(0)
      }

      setMessages((prev) => [
        ...prev,
        {
          type: 'assistant',
          text: finalResponse,
        },
      ])

      setLoading(false)
    }, 450)
  }

  return (
    <section id="ask-ai">
      <div className="wrap">
        <motion.div {...reveal()}>
          <SectionHead
            filename="assistant.jsx"
            title="Ask AI"
            subtitle="Chat normally or ask a specific question about Ashutosh."
          />
        </motion.div>

        <motion.div
          className="focus-card"
          {...reveal(0.1)}
          style={{
            maxWidth: 850,
            margin: '0 auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,193,7,0.10)',
                color: 'var(--yellow)',
                border: '1px solid rgba(255,193,7,0.25)',
              }}
            >
              <Bot size={21} />
            </div>

            <div>
              <h3 style={{ margin: 0 }}>Ashutosh AI Assistant</h3>

              <p
                style={{
                  margin: '4px 0 0',
                  fontSize: 13,
                  color: 'var(--ink-soft)',
                }}
              >
                Portfolio assistant · Normal chat supported
              </p>
            </div>
          </div>

          {/* SUGGESTED QUESTIONS */}
          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--ink-soft)',
                marginBottom: 9,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Suggested questions
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => askQuestion(suggestion)}
                  disabled={loading}
                  style={{
                    padding: '8px 11px',
                    borderRadius: 999,
                    border: '1px solid var(--border)',
                    background: 'rgba(255,255,255,0.025)',
                    color: 'var(--ink-soft)',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontFamily: 'inherit',
                    fontSize: 12.5,
                    lineHeight: 1.35,
                    transition: 'all 0.2s ease',
                    opacity: loading ? 0.6 : 1,
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* CHAT HISTORY */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              marginBottom: 18,
              maxHeight: 460,
              overflowY: 'auto',
              paddingRight: 6,
              scrollbarWidth: 'thin',
            }}
          >
            {messages.map((message, index) => (
              <motion.div
                key={`${message.type}-${index}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  justifyContent:
                    message.type === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '84%',
                    padding: '14px 16px',
                    borderRadius:
                      message.type === 'user'
                        ? '14px 14px 4px 14px'
                        : '14px 14px 14px 4px',
                    border: '1px solid var(--border)',
                    background:
                      message.type === 'user'
                        ? 'rgba(255,193,7,0.10)'
                        : 'rgba(255,255,255,0.025)',
                    lineHeight: 1.75,
                    fontSize: 15.5,
                    fontWeight: 400,
                    letterSpacing: '0.005em',
                    color: 'var(--ink)',
                    boxShadow: '0 4px 18px rgba(0,0,0,0.06)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: 'var(--ink-soft)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.09em',
                      }}
                    >
                      {message.type === 'assistant' ? 'Ashutosh AI' : 'You'}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'flex-start',
                      }}
                    >
                      {message.type === 'assistant' ? (
                        <Sparkles
                          size={16}
                          style={{
                            color: 'var(--yellow)',
                            marginTop: 4,
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <User
                          size={16}
                          style={{
                            color: 'var(--yellow)',
                            marginTop: 4,
                            flexShrink: 0,
                          }}
                        />
                      )}

                      <span style={{ whiteSpace: 'pre-wrap' }}>
                        {message.text}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '14px 14px 14px 4px',
                    border: '1px solid var(--border)',
                    background: 'rgba(255,255,255,0.025)',
                    color: 'var(--ink-soft)',
                    fontSize: 14,
                  }}
                >
                  Thinking...
                </div>
              </motion.div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') askQuestion()
              }}
              placeholder="Type a message or ask about Ashutosh..."
              style={{
                flex: 1,
                minWidth: 220,
                padding: '13px 15px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.03)',
                color: 'var(--ink)',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: 14.5,
                lineHeight: 1.5,
              }}
            />

            <button
              onClick={() => askQuestion()}
              className="btn btn-yellow"
              disabled={loading}
            >
              <Send size={16} />
              {loading ? 'Thinking...' : 'Ask'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* =========================================================
   CONTACT
========================================================= */

function Contact() {
  return (
    <section id="contact">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="contact.jsx"
            title="Let's Connect"
            subtitle="Have a project, opportunity or collaboration in mind?"
          />

        </motion.div>

        <motion.div
          className="focus-card"
          {...reveal(0.1)}
          style={{
            maxWidth: 800,
            margin: '0 auto',
            textAlign: 'center',
          }}
        >

          <div
            style={{
              width: 54,
              height: 54,
              margin: '0 auto 18px',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'rgba(255,193,7,0.10)',
              color:
                'var(--yellow)',
              border:
                '1px solid rgba(255,193,7,0.25)',
            }}
          >
            <User size={24} />
          </div>

          <h3>
            Let's build something together.
          </h3>

          <p>
            I'm open to frontend development
            opportunities, projects,
            collaborations and learning
            experiences.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent:
                'center',
              flexWrap: 'wrap',
              gap: 10,
              marginTop: 22,
            }}
          >

            <a
              href={`mailto:${LINKS.email}`}
              className="btn btn-yellow"
            >
              <Mail size={16} />
              Email Me
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Github size={16} />
              GitHub
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  )
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  return (
    <>
      <Contact />

      <footer>

        <div className="wrap">

          <div
            style={{
              display: 'flex',
              justifyContent:
                'space-between',
              alignItems: 'center',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >

            <div>

              <div
                style={{
                  fontWeight: 700,
                  color:
                    'var(--ink)',
                }}
              >
                Ashutosh Pradhan
              </div>

              <div
                style={{
                  fontSize: 13,
                  marginTop: 5,
                }}
              >
                Frontend Developer
              </div>

            </div>

            <div
              style={{
                display: 'flex',
                gap: 9,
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
            style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop:
                '1px solid var(--border)',
              fontSize: 12,
              textAlign: 'center',
            }}
          >
            © {new Date().getFullYear()}
            {' '}
            Ashutosh Pradhan.
            {' '}
            Built with React.
          </div>

        </div>

      </footer>
    </>
  )
}