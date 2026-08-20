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
} from 'lucide-react'

/* =========================================================
   PERSONAL DATA
========================================================= */

const LINKS = {
  github: 'https://github.com/Ashu8297',
  linkedin: 'https://www.linkedin.com/in/ashutosh-pradhan-75bb613b2/',
  email: 'ashutoshpradhan1089@gmail.com',
}

const PROFILE = {
  name: 'Ashutosh Pradhan',
  role: 'Frontend Developer',

  about:
    'Ashutosh Pradhan is a Computer Science Engineering student and aspiring software developer with a strong interest in frontend development and modern web technologies.',

  focus:
    'His current focus is strengthening frontend development skills while continuing toward full-stack web development.',

  skills: {
    frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
    backend: ['Python', 'Flask', 'FastAPI'],
    database: ['SQL', 'SQLite'],
    dataML: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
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
            development.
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

           {/* VIDEO */}
<img
  className="avatar-image"
  src="/ashutosh.jpeg"
  alt="Ashutosh Pradhan"
/>

<div className="avatar-overlay"></div>
            <span className="avatar-caption">
              // intro.mp4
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
              interest in frontend development and modern
              web technologies.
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
      'Full-Stack Development',
      'Currently building toward full-stack development by learning backend APIs, databases and complete web application architecture.',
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
   PROJECTS
========================================================= */

function Projects() {
  const projects = [
    {
      number: '01',
      title: 'Personal Portfolio',
      description:
        'A modern responsive developer portfolio built with React, animations and interactive UI.',
      tech: ['React', 'JavaScript', 'CSS'],
    },

    {
      number: '02',
      title: 'Web Applications',
      description:
        'Responsive web interfaces focused on usability, clean structure and practical functionality.',
      tech: ['HTML', 'CSS', 'JavaScript'],
    },

    {
      number: '03',
      title: 'Learning Projects',
      description:
        'Projects created while strengthening frontend, backend and full-stack development skills.',
      tech: ['React', 'Python', 'Flask'],
    },
  ]

  return (
    <section id="projects">

      <div className="wrap">

        <motion.div {...reveal()}>

          <SectionHead
            filename="projects.jsx"
            title="Projects"
            subtitle="Selected work and projects from my development journey."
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

              <h3>
                {project.title}
              </h3>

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
            title="Experience & Learning"
            subtitle="My current development journey."
          />

        </motion.div>

        <motion.div
          className="focus-card"
          {...reveal(0.1)}
        >

          <span className="focus-num">
            01
          </span>

          <h3>
            Computer Science Engineering Student
          </h3>

          <p>
            Building a strong foundation in programming,
            frontend development, web technologies and
            software development while progressing toward
            full-stack development.
          </p>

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
        "Hi! I'm Ashutosh's AI assistant. Ask me about Ashutosh, his skills, learning journey, portfolio, or contact information.",
    },
  ])

  /* -------------------------------------------------------
     PERSONAL ANSWERS
  ------------------------------------------------------- */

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
      return `This is Ashutosh Pradhan's personal developer portfolio. It showcases his frontend development skills, technologies, learning journey and contact information.`
    }

    if (text.includes('react')) {
      return `React is one of Ashutosh's frontend technologies. He is using React to improve his component-based frontend development skills.`
    }

    if (text.includes('javascript')) {
      return `JavaScript is one of Ashutosh's core frontend technologies. He is working on strengthening JavaScript fundamentals and modern React development.`
    }

    return null
  }

  /* -------------------------------------------------------
     ASK AI
  ------------------------------------------------------- */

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

      /* PERSONAL PORTFOLIO ANSWER */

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

      /* GENERAL AI QUESTION */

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
            "I can answer questions about Ashutosh's profile, skills and contact information. General AI questions need the /api/chat LLM backend to be connected.",
        },
      ])

    } finally {

      setLoading(false)

    }
  }

  /* -------------------------------------------------------
     QUICK QUESTIONS
  ------------------------------------------------------- */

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
            subtitle="Ask about Ashutosh, his skills, learning journey, portfolio, or contact information."
          />

        </motion.div>

        <motion.div
          className="ai-card"
          {...reveal(0.1)}
        >

          {/* HEADER */}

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

          {/* MESSAGES */}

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

            {/* TYPING */}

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

          {/* INPUT */}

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

          {/* SUGGESTIONS */}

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