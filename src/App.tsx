import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Command,
  Database,
  Download,
  ExternalLink,
  Globe2,
  Layers3,
  Link2,
  Mail,
  Menu,
  Moon,
  MousePointer2,
  Phone,
  Play,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import './App.css'

const navigation = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
] as const

const skillGroups = [
  {
    number: '01',
    title: 'Frontend development',
    icon: Code2,
    items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Backend engineering',
    icon: Server,
    items: ['Java', 'Spring Boot', 'REST APIs', 'Spring Security', 'JWT Authentication'],
  },
  {
    number: '03',
    title: 'Data & persistence',
    icon: Database,
    items: ['MySQL', 'MariaDB', 'SQL', 'Database design'],
  },
  {
    number: '04',
    title: 'Cloud & delivery',
    icon: Globe2,
    items: ['AWS', 'Docker', 'Hostinger VPS', 'Vercel', 'Linux', 'Git & GitHub'],
  },
  {
    number: '05',
    title: 'Payments & services',
    icon: Zap,
    items: ['Razorpay', 'Firebase', 'LiveKit', 'Third-party APIs'],
  },
  {
    number: '06',
    title: 'Tools & workflow',
    icon: Command,
    items: ['Git', 'GitHub', 'REST clients', 'Responsive design', 'Production deployment'],
  },
]

const skillMarks: Record<string, string> = {
  'React.js': '✳',
  TypeScript: 'TS',
  JavaScript: 'JS',
  HTML5: '5',
  CSS3: '3',
  'Tailwind CSS': 'TW',
  Java: 'J',
  'Spring Boot': 'S',
  'REST APIs': '{}',
  'Spring Security': 'SS',
  'JWT Authentication': 'JWT',
  MySQL: 'SQL',
  MariaDB: 'DB',
  SQL: 'SQL',
  'Database design': 'DB',
  AWS: 'aws',
  Docker: 'D',
  'Hostinger VPS': 'VPS',
  Vercel: 'V',
  Linux: 'L',
  'Git & GitHub': 'GH',
  Razorpay: 'R',
  Firebase: 'F',
  LiveKit: 'LK',
  'Third-party APIs': 'API',
  Git: 'G',
  GitHub: 'GH',
  'REST clients': '↗',
  'Responsive design': 'RWD',
  'Production deployment': 'PD',
}

const skillDescriptions: Record<string, string> = {
  'React.js': 'Component-driven interfaces for interactive web products.',
  TypeScript: 'Typed JavaScript for clear, maintainable frontend code.',
  JavaScript: 'The language powering interactive web experiences.',
  HTML5: 'Accessible, semantic structure for the web.',
  CSS3: 'Responsive layouts, visual systems, and interaction styling.',
  'Tailwind CSS': 'Utility-first styling for consistent interface development.',
  Java: 'A strongly typed language used for backend application development.',
  'Spring Boot': 'A framework for production-ready Java applications and services.',
  'REST APIs': 'Resource-based endpoints that connect products and services.',
  'Spring Security': 'Authentication and access control for Spring applications.',
  'JWT Authentication': 'Token-based authentication for API integrations.',
  MySQL: 'Relational data storage and SQL-powered application queries.',
  MariaDB: 'Open-source relational database used across project backends.',
  SQL: 'Querying and managing structured relational data.',
  'Database design': 'Structuring application data and its relationships.',
  AWS: 'Cloud services and integrations for application delivery.',
  Docker: 'Container tooling for repeatable application environments.',
  'Hostinger VPS': 'Virtual server hosting for deployed applications.',
  Vercel: 'Deployment and hosting for frontend applications.',
  Linux: 'Command-line environments and server operations.',
  'Git & GitHub': 'Version control and collaborative code workflows.',
  Razorpay: 'Payment gateway integration for online transactions.',
  Firebase: 'Managed services used for application integrations.',
  LiveKit: 'Real-time audio/video integration for interactive products.',
  'Third-party APIs': 'External services connected to application workflows.',
  Git: 'Version history and change management for source code.',
  GitHub: 'Hosted repositories and collaboration around source code.',
  'REST clients': 'Tools for exercising and validating API endpoints.',
  'Responsive design': 'Layouts adapted for phone, tablet, and desktop screens.',
  'Production deployment': 'Publishing applications to live environments.',
}

const projects = [
  {
    number: '01',
    name: 'Dream Spex',
    category: 'E-COMMERCE · EYEWEAR',
    description:
      'A premium eyewear shopping experience with the tools to take customers from browsing to their perfect pair.',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'MariaDB'],
    features: ['Virtual try-on', 'Prescription management', 'Membership & admin'],
    url: 'https://www.dreamspex.in/',
    art: 'dreamspex',
    preview: 'A clearer view of you.',
  },
  {
    number: '02',
    name: 'Bidzo Auction',
    category: 'MARKETPLACE · LIVE VIDEO',
    description:
      'An online auction marketplace connecting buyers and vendors through live bidding and video experiences.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'MariaDB'],
    features: ['Live auctions', 'Vendor management', 'Live video integration'],
    url: 'https://www.bidzo.auction',
    art: 'bidzo',
    preview: 'The next bid is yours.',
  },
  {
    number: '03',
    name: 'UrbanHeros',
    category: 'WEB · MOBILE ECOSYSTEM',
    description:
      'A connected web and mobile app ecosystem for customer and service-related experiences.',
    technologies: ['Laravel', 'Flutter', 'Firebase', 'AWS'],
    features: ['Customer experience', 'Mobile application', 'Cloud integrations'],
    art: 'urban',
    preview: 'People-powered services.',
  },
  {
    number: '04',
    name: 'Dhanvitha HomeFoods',
    category: 'E-COMMERCE · FOOD',
    description:
      'A warm, responsive storefront bringing traditional homemade food to an easy online ordering experience.',
    technologies: ['React', 'Responsive UI', 'WhatsApp ordering'],
    features: ['Shopping cart', 'WhatsApp ordering'],
    planned: ['Payment integration', 'Admin functionality'],
    art: 'dhanvitha',
    preview: 'Made at home, shared with love.',
  },
  {
    number: '05',
    name: 'Ganesh Rest House',
    category: 'HOSPITALITY · BOOKINGS',
    description:
      'A hotel and room booking website built to make finding and booking a stay feel effortless.',
    technologies: ['React', 'Spring Boot', 'MySQL', 'AWS', 'Razorpay'],
    features: ['Room booking', 'Online payments', 'Live deployment'],
    url: 'https://ganeshresthouse.online/',
    art: 'ganesh',
    preview: 'A stay worth remembering.',
  },
]

const services = [
  { icon: Layers3, title: 'Full Stack Web Development', detail: 'Complete web products, built end to end.' },
  { icon: Braces, title: 'Java Backend Development', detail: 'Scalable services with Java and Spring Boot.' },
  { icon: ArrowRight, title: 'REST API Development', detail: 'Clear, reliable APIs for connected products.' },
  { icon: Globe2, title: 'E-commerce Development', detail: 'Thoughtful storefronts built to convert.' },
  { icon: Smartphone, title: 'Admin Dashboard Development', detail: 'Useful interfaces for the people behind the product.' },
  { icon: Database, title: 'Database Design', detail: 'Structured data foundations that grow with you.' },
  { icon: Zap, title: 'Deployment & Cloud Integration', detail: 'A considered path from local build to live product.' },
]

const journey = [
  {
    index: '01',
    title: 'Building the foundations',
    detail: 'Developing a strong base in programming, web technologies, and the craft of building for the web.',
    tags: ['Continuous learning', 'Problem solving'],
  },
  {
    index: '02',
    title: 'Growing into Java backend',
    detail: 'Working with Java, Spring Boot, relational databases, API design, security, and integrations.',
    tags: ['Java', 'Spring Boot', 'REST APIs'],
  },
  {
    index: '03',
    title: 'Bringing full stack products to life',
    detail: 'Connecting modern frontend experiences with dependable backends and production-ready data.',
    tags: ['React', 'TypeScript', 'MariaDB'],
  },
  {
    index: '04',
    title: 'Freelance work & production',
    detail: 'Taking real-world ideas through implementation, client collaboration, integrations, and deployment.',
    tags: ['Client projects', 'Deployment', 'Cloud'],
  },
]

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'dineshnaidu009@gmail.com'
const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || '9949735181'
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() ?? ''
const githubUrl = import.meta.env.VITE_GITHUB_URL?.trim() ?? ''
const linkedInUrl = import.meta.env.VITE_LINKEDIN_URL?.trim() || 'https://www.linkedin.com/in/dinesh-bellamkonda-a44366256/'
const currentYear = new Date().getFullYear()

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string
  title: string
  accent?: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title} {accent && <span className="text-gradient">{accent}</span>}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function CursorAura() {
  const reducedMotion = useReducedMotion() ?? false
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { stiffness: 190, damping: 26, mass: 0.3 })
  const y = useSpring(pointerY, { stiffness: 190, damping: 26, mass: 0.3 })
  const [overInteractive, setOverInteractive] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      const target = event.target
      setOverInteractive(target instanceof Element && Boolean(target.closest('a, button, [role="button"]')))
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [pointerX, pointerY, reducedMotion])

  if (reducedMotion) return null
  return (
    <motion.div className={`cursor-aura ${overInteractive ? 'cursor-aura-active' : ''}`} style={{ x, y }} aria-hidden="true">
      <span />
    </motion.div>
  )
}

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className={`project-preview preview-${project.art}`} aria-label={`Illustrative artwork for ${project.name}; not a website screenshot`} role="img">
      <div className="project-art-topline"><span>PROJECT {project.number} <i> / </i> VISUAL STUDY</span><ArrowUpRight size={15} /></div>
      <div className="project-art-copy">
        <span>{project.category}</span>
        <strong>{project.preview}</strong>
        <small>ILLUSTRATIVE PREVIEW · NOT A PRODUCT SCREENSHOT</small>
      </div>
      <div className="preview-artwork" aria-hidden="true">
        {project.art === 'dreamspex' && <div className="glasses-shape"><i /><i /></div>}
        {project.art === 'bidzo' && <div className="auction-shape"><span>LIVE</span><strong>01:24</strong><i>↗</i></div>}
        {project.art === 'urban' && <div className="urban-shape"><span>UH</span><i /><i /><i /></div>}
        {project.art === 'dhanvitha' && <div className="food-shape"><span>✳</span><i /><i /><i /></div>}
        {project.art === 'ganesh' && <div className="hotel-shape"><span>G</span><i /><i /><i /></div>}
      </div>
      <span className="project-art-index">DN — {project.number}</span>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [formSent, setFormSent] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [activeSection, setActiveSection] = useState('#home')
  const reducedMotion = useReducedMotion() ?? false
  const roles = ['Full Stack Developer', 'Java Backend Developer', 'Creative Problem Solver', 'Freelance Developer']

  useEffect(() => {
    if (reducedMotion) return
    const interval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 3400)
    return () => window.clearInterval(interval)
  }, [reducedMotion, roles.length])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting)
        if (visibleSections.length > 0) setActiveSection(`#${visibleSections[0].target.id}`)
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    )
    navigation.forEach(([, href]) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 5000)
  }

  const handleProjectTilt = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const x = (event.clientY - bounds.top) / bounds.height
    const y = (event.clientX - bounds.left) / bounds.width
    card.style.setProperty('--tilt-x', `${(0.5 - x) * 3}deg`)
    card.style.setProperty('--tilt-y', `${(y - 0.5) * 3}deg`)
  }

  const resetProjectTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactEmail) {
      showNotice('Contact is not connected yet. Add VITE_CONTACT_EMAIL to your .env file to enable email.')
      return
    }
    const formData = new FormData(event.currentTarget)
    const subject = String(formData.get('subject') ?? '')
    const body = [
      `Name: ${String(formData.get('name') ?? '')}`,
      `Email: ${String(formData.get('email') ?? '')}`,
      '',
      String(formData.get('message') ?? ''),
    ].join('\n')
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormSent(true)
  }

  const handleResumeDownload = async () => {
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' })
      if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) {
        showNotice('Add your actual PDF as public/resume.pdf to enable the download.')
        return
      }
      const link = document.createElement('a')
      link.href = '/resume.pdf'
      link.download = 'Dinesh-Naidu-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      showNotice('Could not check for a resume PDF. Please try again later.')
    }
  }

  const handleWhatsApp = () => {
    if (!whatsappNumber) {
      showNotice('WhatsApp is not configured yet. Add VITE_WHATSAPP_NUMBER to your .env file.')
      return
    }
    window.open(`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`, '_blank', 'noopener,noreferrer')
  }

  const moveToNextRole = () => setRoleIndex((current) => (current + 1) % roles.length)

  return (
    <div className={`site-shell theme-${theme}`}>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Dinesh Naidu home">
          <span className="brand-mark">d<span>.</span></span>
          <span className="brand-name">Dinesh Naidu<span className="brand-sub">DEVELOPER PORTFOLIO</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} aria-current={activeSection === href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-toggle icon-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <motion.div className="availability" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.5 }}>
              <span className="availability-dot" /> OPEN TO SELECT OPPORTUNITIES
            </motion.div>
            <motion.p className="hero-pretitle" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.08, duration: reducedMotion ? 0 : 0.55 }}>
              Hi, I’m <span>Dinesh Naidu</span>
            </motion.p>
            <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.16, duration: reducedMotion ? 0 : 0.65 }}>
              Building ideas<br />into <span className="text-gradient">reality.</span>
            </motion.h1>
            <div className="hero-role-row">
              <span className="role-indicator"><i /></span>
              <button className="role-switch" onClick={moveToNextRole} aria-label="Change developer role">
                <motion.span
                  key={roles[roleIndex]}
                  initial={reducedMotion ? false : { opacity: 0, y: 5, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: reducedMotion ? 0 : 0.28 }}
                >
                  {roles[roleIndex]}
                </motion.span>
                <ChevronDown size={14} />
              </button>
              <span className="role-hint">tap to explore</span>
            </div>
            <motion.p className="hero-description" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.25, duration: reducedMotion ? 0 : 0.6 }}>
              I turn thoughtful ideas into real-world digital products — from polished interfaces to scalable Java backends and production-ready applications.
            </motion.p>
            <motion.div className="hero-actions" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.34, duration: reducedMotion ? 0 : 0.6 }}>
              <a className="button button-primary" href="#projects">View projects <ArrowUpRight size={16} /></a>
              <a className="button button-quiet" href="#contact">Contact me <ArrowRight size={15} /></a>
            </motion.div>
            <div className="hero-social">
              {githubUrl
                ? <a href={githubUrl} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ExternalLink size={11} /></a>
                : <button onClick={() => showNotice('Add VITE_GITHUB_URL to your .env file to link your profile.')}><Code2 size={16} /> GitHub <span className="profile-unset">add link</span></button>}
              <span className="social-divider" />
              {linkedInUrl
                ? <a href={linkedInUrl} target="_blank" rel="noreferrer"><Link2 size={16} /> LinkedIn <ExternalLink size={11} /></a>
                : <button onClick={() => showNotice('Add VITE_LINKEDIN_URL to your .env file to link your profile.')}><Link2 size={16} /> LinkedIn <span className="profile-unset">add link</span></button>}
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.22, duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="visual-glow" />
            <div className="hero-image-frame">
              <img
                className="hero-workstation-image"
                src="/hero-workstation.jpg"
                alt="Developer working at a dual-monitor coding workstation"
                width="1536"
                height="1024"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-image-overlay" aria-hidden="true">
                <span className="hero-image-status"><i /> DEVELOPER WORKSPACE</span>
                <span className="hero-image-caption">
                  <strong>BUILDING IDEAS INTO REALITY</strong>
                  <small>Full stack · Java · Cloud</small>
                </span>
              </div>
            </div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={13} /></a>
          <span className="hero-index">001 — 006</span>
        </section>

        <section className="about-section section-pad" id="about">
          <Reveal className="about-layout">
            <div className="about-photo-wrap">
              <div className="about-photo">
                <div className="photo-grid" />
                <img
                  className="profile-photo"
                  src="/profile-photo.jpg"
                  alt="Dinesh Naidu"
                  width="1103"
                  height="1426"
                  loading="lazy"
                  decoding="async"
                />
                <div className="photo-caption"><span className="caption-dot" /> DINESH NAIDU · PROFILE</div>
                <div className="photo-index">FIG. 01</div>
              </div>
              <div className="about-photo-note"><Sparkles size={14} /> Full Stack Developer · Java Backend</div>
            </div>
            <div className="about-content">
              <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering meets" accent="intention." />
              <p className="about-lead">I’m a Full Stack Developer who loves transforming ideas into digital products people genuinely enjoy using.</p>
              <p className="about-copy">I work across the full journey: shaping responsive interfaces, building dependable Java and Spring Boot backends, connecting databases and third-party services, and getting applications ready for the real world.</p>
              <p className="about-copy">From e-commerce and live integrations to booking experiences and mobile ecosystems, I enjoy untangling complex problems and learning the next thing that helps me build better.</p>
              <div className="about-pill-row"><span><Code2 size={13} /> Product-minded</span><span><MousePointer2 size={13} /> Detail-oriented</span><span><ArrowDownRight size={13} /> Always learning</span></div>
              <a href="#journey" className="text-link">A bit more about my journey <ArrowRight size={15} /></a>
            </div>
          </Reveal>
        </section>

        <section className="expertise-section section-pad" id="expertise">
          <div className="section-topline">
            <SectionHeading eyebrow="MY TOOLKIT" title="The right tools for" accent="the job." description="A practical toolkit across the whole stack — chosen to solve real problems, not fill a checklist." />
            <span className="section-side-note">TOOLS I WORK WITH <ArrowDownRight size={15} /></span>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon
              return (
                <Reveal key={group.number} delay={index * 0.06}>
                  <article className="skill-card">
                    <div className="skill-card-top"><span className="skill-number">{group.number}</span><Icon size={17} strokeWidth={1.6} /></div>
                    <h3>{group.title}</h3>
                    <div className="skill-list">{group.items.map((skill) => (
                      <span className="skill-token" key={skill} tabIndex={0}>
                        <i aria-hidden="true">{skillMarks[skill]}</i>
                        <span>{skill}</span>
                        <span className="skill-tooltip" role="tooltip">{skillDescriptions[skill]}</span>
                      </span>
                    ))}</div>
                    <div className="skill-card-bottom"><span>TOOLS & TECHNOLOGIES</span><ArrowUpRight size={13} /></div>
                  </article>
                </Reveal>
              )
            })}
          </div>
          <div className="skills-footnote"><span className="footnote-line" /> A growing toolkit, always evolving with the work.</div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-topline">
            <SectionHeading eyebrow="SELECTED WORK" title="Ideas, meet" accent="execution." description="A selection of real-world projects across commerce, marketplaces, services, and hospitality." />
            <a className="project-index-link" href="#contact">HAVE A PROJECT IN MIND? <ArrowUpRight size={14} /></a>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal key={project.number} className="project-reveal" delay={index % 2 ? 0.1 : 0}>
                <article className="project-card" onMouseMove={handleProjectTilt} onMouseLeave={resetProjectTilt}>
                  <ProjectPreview project={project} />
                  <div className="project-details">
                    <div className="project-meta"><span>{project.category}</span><span>PROJECT {project.number}</span></div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-feature-list">
                      {project.features.map((feature) => <span key={feature}><Check size={12} />{feature}</span>)}
                    </div>
                    {project.planned && <p className="planned-features"><span>PLANNED</span> {project.planned.join(' · ')}</p>}
                    <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    <div className="project-actions">
                      {project.url
                        ? <a href={project.url} target="_blank" rel="noreferrer" className="project-live">Visit live site <ArrowUpRight size={14} /></a>
                        : <span className="project-private">Project details <ArrowRight size={13} /></span>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="projects-bottom"><span>05 SELECTED PROJECTS</span><span>BUILT WITH CURIOSITY <Sparkles size={12} /></span></div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <div className="section-topline journey-topline">
            <SectionHeading eyebrow="THE JOURNEY SO FAR" title="Progress over" accent="pedigree." description="A snapshot of the work, learning, and problem-solving that keep me moving forward." />
            <span className="section-side-note">NO SHORTCUTS, JUST THE WORK <ArrowDownRight size={15} /></span>
          </div>
          <div className="journey-list">
            {journey.map((step, index) => (
              <Reveal key={step.index} delay={index * 0.07}>
                <article className="journey-item">
                  <div className="journey-mark"><span>{step.index}</span><i /></div>
                  <div className="journey-body"><h3>{step.title}</h3><p>{step.detail}</p><div className="journey-tags">{step.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                  <span className="journey-date">ONGOING</span>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="journey-note"><span>NOTE</span> Add your specific employment dates and company details here when ready.</p>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-topline">
            <SectionHeading eyebrow="HOW I CAN HELP" title="From first sketch to" accent="production." description="The skills to take a product from a rough idea to a dependable, deployed experience." />
            <span className="section-side-note">BUILT AROUND YOUR NEEDS <ArrowDownRight size={15} /></span>
          </div>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.title} delay={index * 0.035}>
                  <article className="service-card">
                    <span className="service-icon"><Icon size={18} strokeWidth={1.6} /></span>
                    <div><h3>{service.title}</h3><p>{service.detail}</p></div>
                    <ArrowUpRight className="service-arrow" size={15} />
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>

        <section className="resume-section section-pad" id="resume">
          <div className="resume-card">
            <div className="resume-decoration" aria-hidden="true"><div /><div /><div /></div>
            <div className="resume-content">
              <span className="eyebrow"><span className="eyebrow-dot" /> THE ONE-PAGE VERSION</span>
              <h2>Good work speaks.<br /><span className="text-gradient">A resume helps it travel.</span></h2>
              <p>Want the focused version? Add your actual PDF and it’ll be ready to download here.</p>
              <button className="button button-primary" onClick={handleResumeDownload}>Download resume <Download size={15} /></button>
            </div>
            <div className="resume-file" aria-label="Resume PDF placeholder">
              <div className="file-top"><span /><span /><span /></div>
              <div className="file-page"><span className="file-label">CURRICULUM VITAE</span><i /><i /><i /><i /><div className="file-placeholder"><Download size={18} /><span>YOUR RESUME PDF</span></div><i /></div>
              <span className="file-extension">PDF · TO BE ADDED</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <SectionHeading eyebrow="LET'S BUILD SOMETHING" title="Have a good one?" accent="Let's talk." description="A product to build, a tricky problem to solve, or just want to say hello? My inbox is open." />
              <div className="contact-details">
                <div className="contact-detail"><span className="contact-detail-icon"><Mail size={16} /></span><div><span>EMAIL</span>{contactEmail ? <a className="contact-value" href={`mailto:${contactEmail}`}>{contactEmail}</a> : <p>Add your email address</p>}</div></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Phone size={16} /></span><div><span>PHONE</span>{phoneNumber ? <a className="contact-value" href={`tel:${phoneNumber.replace(/[^\d+]/g, '')}`}>{phoneNumber}</a> : <p>Add your phone number</p>}</div></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Link2 size={16} /></span><div><span>LINKEDIN</span><p>{linkedInUrl ? 'Connect with me' : 'Add your LinkedIn profile'}</p></div>{linkedInUrl && <a href={linkedInUrl} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile"><ArrowUpRight size={15} /></a>}</div>
                <div className="contact-detail"><span className="contact-detail-icon"><Code2 size={16} /></span><div><span>GITHUB</span><p>{githubUrl ? 'Explore my code' : 'Add your GitHub profile'}</p></div>{githubUrl && <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="Open GitHub profile"><ArrowUpRight size={15} /></a>}</div>
              </div>
              <button className="whatsapp-button" onClick={handleWhatsApp}><span className="whatsapp-mark">◉</span> Say hello on WhatsApp <ArrowUpRight size={14} /></button>
              <span className="contact-response-note"><span className="availability-dot" /> A real person. A thoughtful reply.</span>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-topline"><span>DROP A NOTE</span><span>NO SPAM, EVER <Check size={12} /></span></div>
              <div className="form-row">
                <label>Your name<input name="name" type="text" placeholder="How should I call you?" autoComplete="name" required /></label>
                <label>Your email<input name="email" type="email" placeholder="you@somewhere.com" autoComplete="email" required /></label>
              </div>
              <label>Subject<input name="subject" type="text" placeholder="What’s on your mind?" required /></label>
              <label>Your message<textarea name="message" rows={4} placeholder="A little context goes a long way..." required /></label>
              <button className="button button-primary form-submit" type="submit">{formSent ? 'Email draft opened' : 'Send a message'} {formSent ? <Check size={15} /> : <Send size={14} />}</button>
              <p className="form-disclaimer">Your email app will open with your message ready to send. No data is stored on this site.</p>
            </form>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-rule" />
          <div className="closing-content">
            <span>THAT'S THE SHORT VERSION</span>
            <p>Have an idea? <a href="#contact">Let’s make it real <ArrowUpRight size={15} /></a></p>
          </div>
          <a href="#home" className="back-top" aria-label="Back to top"><ArrowDown size={14} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-brand"><span className="brand-mark">d<span>.</span></span> DINESH NAIDU</a>
        <span>DESIGNED WITH INTENTION · BUILT WITH CODE</span>
        <span>© {currentYear} · ALL RIGHTS RESERVED</span>
      </footer>

      <div className={`notice ${notice ? 'notice-visible' : ''}`} role="status" aria-live="polite">
        <span><Play size={11} fill="currentColor" /></span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button>
      </div>
      <CursorAura />
    </div>
  )
}

export default App
