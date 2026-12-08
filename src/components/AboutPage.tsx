import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  HeartHandshake,
  Lightbulb,
  Maximize2,
  RefreshCw,
  SlidersHorizontal,
  Target,
  TrendingUp,
  UsersRound,
} from 'lucide-react'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/about.css'

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })

    if (element.current) observer.observe(element.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={element} className={`about-reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

const values = [
  {
    icon: BrainCircuit,
    title: 'INTELLIGENCE WITH PURPOSE',
    copy: 'We use AI to solve real business problems, not create complexity.',
  },
  {
    icon: Lightbulb,
    title: 'SIMPLICITY OVER COMPLEXITY',
    copy: 'Practical, easy-to-use systems that deliver real value.',
  },
  {
    icon: HeartHandshake,
    title: 'HUMAN-FIRST AUTOMATION',
    copy: 'Technology that empowers people, not replaces them.',
  },
  {
    icon: RefreshCw,
    title: 'CONTINUOUS IMPROVEMENT',
    copy: 'We build, learn and optimize for long-term impact.',
  },
]

const teamPortraits = [
  { src: '/images/avatar-01.jpeg', alt: 'Temporary team portrait placeholder one' },
  { src: '/images/avatar-02.jpeg', alt: 'Temporary team portrait placeholder two' },
  { src: '/images/avatar-03.jpg', alt: 'Temporary team portrait placeholder three' },
  { src: '/images/founder-portrait.jpeg', alt: 'Temporary team portrait placeholder four' },
]

const process = [
  { number: '01', title: 'DISCOVER', copy: 'Understand your goals, workflows and challenges.' },
  { number: '02', title: 'BUILD', copy: 'Design and develop the right automation.' },
  { number: '03', title: 'INTEGRATE', copy: 'Connect with your existing tools and systems.' },
  { number: '04', title: 'OPTIMIZE', copy: 'Monitor, refine and scale for better results.' },
]

const reasons = [
  {
    icon: SlidersHorizontal,
    title: 'CUSTOMIZED SYSTEMS',
    copy: 'Automation shaped around your workflows, goals and tools.',
  },
  {
    icon: Maximize2,
    title: 'SCALABLE SOLUTIONS',
    copy: 'Flexible foundations that grow alongside your business.',
  },
  {
    icon: UsersRound,
    title: 'HUMAN-CENTERED THINKING',
    copy: 'Designed to make work better for the people doing it.',
  },
  {
    icon: TrendingUp,
    title: 'ONGOING OPTIMIZATION',
    copy: 'We keep improving your systems as your needs evolve.',
  },
]

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero architectural-grid" aria-labelledby="about-hero-title">
        <div className="container about-hero-layout">
          <Reveal className="about-hero-copy">
            <div className="about-eyebrow"><span /> / ABOUT ZELVIX</div>
            <h1 id="about-hero-title">BUILT BY HUMANS.<br />POWERED BY<br />INTELLIGENCE.</h1>
            <p>We combine human creativity, strategic thinking and AI automation to help businesses eliminate repetitive work and operate more efficiently.</p>
            <CornerFrame className="about-hero-cta">
              <a className="primary-button" href="#our-story">OUR STORY <ArrowUpRight size={15} /></a>
            </CornerFrame>
          </Reveal>
          <Reveal className="about-hero-art">
            <img src="/images/ai-assistants.jpeg" alt="A human working alongside an intelligent automation interface" />
            <div className="about-art-grid" aria-hidden="true" />
            <span className="art-coordinate">HUMAN INPUT / INTELLIGENT OUTPUT</span>
            <span className="art-index">01 — ZELVIX SYSTEMS</span>
            <span className="art-signal"><i /><i /><i /><i /><i /><i /><i /></span>
            <div className="art-crosshair" aria-hidden="true">+</div>
          </Reveal>
          <div className="about-hero-mark" aria-hidden="true">Z</div>
        </div>
      </section>

      <section className="about-story dark-section" id="our-story" aria-labelledby="story-title">
        <div className="container about-story-layout">
          <Reveal className="about-story-image">
            <img src="/images/workflow-automation.jpeg" alt="A team working together around a table on a shared project" />
            <span>THOUGHTFUL SYSTEMS. MORE HUMAN WORK.</span>
            <i aria-hidden="true" />
          </Reveal>
          <Reveal className="about-story-copy">
            <div className="section-label"><b>+</b> / OUR STORY</div>
            <h2 id="story-title">WE BELIEVE WORK<br />SHOULD WORK BETTER.</h2>
            <p>ZELVIX was created to help businesses break free from repetitive, manual work. We design intelligent automation systems that simplify operations, save time and create more room for people to focus on what truly matters.</p>
            <a className="about-text-link" href="/#services">EXPLORE WHAT WE DO <ArrowUpRight size={14} /></a>
          </Reveal>
        </div>
      </section>

      <section className="about-purpose light-section architectural-grid" aria-label="Our mission and vision">
        <div className="container about-purpose-grid">
          <Reveal className="purpose-column">
            <div className="section-label dark-label"><b>+</b> / MISSION</div>
            <h2>MAKE INTELLIGENT<br />AUTOMATION ACCESSIBLE,<br />PRACTICAL AND IMPACTFUL<br />FOR MODERN BUSINESSES.</h2>
          </Reveal>
          <Reveal className="purpose-column">
            <div className="section-label dark-label"><b>+</b> / VISION</div>
            <h2>A FUTURE WHERE PEOPLE<br />FOCUS ON MEANINGFUL<br />WORK WHILE INTELLIGENT<br />SYSTEMS HANDLE REPETITION.</h2>
          </Reveal>
        </div>
      </section>

      <section className="about-values dark-section architectural-grid" aria-labelledby="values-title">
        <div className="container about-values-layout">
          <Reveal className="about-values-heading">
            <div className="section-label"><b>+</b> / OUR VALUES</div>
            <h2 id="values-title">THE PRINCIPLES<br />THAT GUIDE<br />OUR WORK.</h2>
          </Reveal>
          <div className="about-value-grid">
            {values.map(({ icon: Icon, title, copy }, index) => (
              <Reveal className="about-value-cell" key={title}>
                <span className="about-card-number">0{index + 1}</span>
                <Icon className="about-line-icon" size={23} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team light-section" aria-labelledby="team-title">
        <div className="container about-team-layout">
          <Reveal className="about-team-heading">
            <div className="section-label dark-label"><b>+</b> / OUR TEAM</div>
            <h2 id="team-title">A TEAM OF<br />BUILDERS,<br />THINKERS &amp;<br />AUTOMATORS.</h2>
          </Reveal>
          <div className="about-team-grid">
            {teamPortraits.map((portrait, index) => (
              <Reveal className="about-team-portrait" key={portrait.src}>
                <img src={portrait.src} alt={portrait.alt} />
                <span className="portrait-placeholder">TEMPORARY PORTRAIT / 0{index + 1}</span>
                <i className="portrait-corner portrait-corner-top" aria-hidden="true" />
                <i className="portrait-corner portrait-corner-bottom" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
          <p className="about-team-note">Team photography is a temporary placeholder and does not identify ZELVIX employees.</p>
        </div>
      </section>

      <section className="about-process light-section architectural-grid" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="about-process-heading">
            <div className="section-label dark-label"><b>+</b> / HOW WE WORK</div>
            <h2 id="process-title">A SIMPLE, COLLABORATIVE PROCESS.</h2>
          </Reveal>
          <div className="about-process-grid">
            {process.map((step, index) => (
              <Reveal className="about-process-step" key={step.number}>
                <div className="step-marker">
                  <span>{step.number}</span>
                  {index < process.length - 1 && <ArrowRight size={18} strokeWidth={1.2} aria-hidden="true" />}
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-why dark-section architectural-grid" aria-labelledby="why-title">
        <div className="container">
          <Reveal className="about-why-heading">
            <div className="section-label"><b>+</b> / WHY ZELVIX</div>
            <h2 id="why-title">WHY BUSINESSES<br />CHOOSE US.</h2>
          </Reveal>
          <div className="about-why-grid">
            {reasons.map(({ icon: Icon, title, copy }) => (
              <Reveal className="about-why-card" key={title}>
                <Icon className="about-line-icon" size={23} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-final-cta" aria-labelledby="final-cta-title">
        <div className="about-cta-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="container about-final-layout">
          <Reveal className="about-final-copy">
            <div className="section-label dark-label"><b>+</b> / WHAT'S NEXT</div>
            <h2 id="final-cta-title">LET'S BUILD<br />SOMETHING<br />INTELLIGENT.</h2>
          </Reveal>
          <Reveal className="about-final-action">
            <p>Turn manual work into intelligent systems and unlock what's next for your business.</p>
            <CornerFrame className="about-final-button-frame">
              <a className="primary-button about-final-button" href="/#faq">BOOK A CONSULTATION <ArrowRight size={15} /></a>
            </CornerFrame>
          </Reveal>
        </div>
        <span className="about-cta-cross" aria-hidden="true"><Target size={52} strokeWidth={0.8} /></span>
        <span className="about-cta-word" aria-hidden="true">ZELVIX</span>
      </section>
    </div>
  )
}
