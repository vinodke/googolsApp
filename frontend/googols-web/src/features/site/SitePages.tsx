import { useMutation } from '@tanstack/react-query'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../app/Icons'
import { GalaxyStarfield } from './GalaxyStarfield'
import { api, errorMessage, fieldErrors } from '../../core/api/client'

// ---------- shared pieces

interface Feature { icon: IconName; tint: string; title: string; text: string }

const FEATURES: Feature[] = [
  { icon: 'sparkles', tint: 'tint-indigo', title: 'AI-Powered Personal Teacher', text: 'Ask any doubt in Malayalam or English and get patient, step-by-step explanations at your class level.' },
  { icon: 'target', tint: 'tint-teal', title: 'Personalized Learning', text: 'Lessons follow your board, class and language, so every chapter feels made for you.' },
  { icon: 'bolt', tint: 'tint-amber', title: 'Interactive Quizzes', text: 'Short chapter quizzes with instant feedback that turns every mistake into progress.' },
  { icon: 'chart', tint: 'tint-sky', title: 'Progress Tracking', text: 'See what you have learned, what is next and where a little more practice will help.' },
  { icon: 'trophy', tint: 'tint-rose', title: 'Gamified Learning', text: 'Earn XP, unlock badges and keep a daily streak for real effort, not just screen time.' },
  { icon: 'globe', tint: 'tint-lime', title: 'Learn Anytime, Anywhere', text: 'Study at your own pace on any device, day or night, in the language you love.' },
]

function Section({ id, eyebrow, title, intro, children, tone, scene, className }: { id?: string; eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode; tone?: 'soft' | 'space'; scene?: ReactNode; className?: string }) {
  return (
    <section id={id} className={`site-section${className ? ` ${className}` : ''}${scene ? ' with-scene' : ''}${tone ? ` ${tone}` : ''}`}>
      {scene}
      <div className="site-container">
        <header className="section-head">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2>{title}</h2>
          {intro && <p className="muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="feature-grid">
      {items.map(f => (
        <article key={f.title} className="card feature">
          <span className={`icon-tile lg ${f.tint}`}><Icon name={f.icon} /></span>
          <h3>{f.title}</h3>
          <p className="muted">{f.text}</p>
        </article>
      ))}
    </div>
  )
}

function Steps({ steps, colorful = false }: { steps: { title: string; text: string }[]; colorful?: boolean }) {
  return (
    <ol className="steps-row">
      {steps.map((s, i) => (
        <li key={s.title} className={`card step${colorful ? ' step-colorful' : ''}`}>
          {colorful && <span className="step-sheen" aria-hidden="true" />}
          <span className="step-no">{i + 1}</span>
          <span className={`step-icon ${STEP_TINTS[i % STEP_TINTS.length]}`}><Icon name={STEP_ICONS[i % STEP_ICONS.length]} size={20} /></span>
          <h3>{s.title}</h3>
          <p className="muted small">{s.text}</p>
          {colorful && (
            <span className="step-visual" aria-hidden="true">
              <span className="step-visual-track"><span /></span>
              <span className="step-visual-spark"><Icon name="star" size={13} /></span>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function CtaBand() {
  return (
    <section className="site-section">
      <div className="site-container">
        <div className="cta-band">
          <div className="cta-deco" aria-hidden="true">
            <span className="cta-deco-icon cta-sparkles"><Icon name="sparkles" size={20} /></span>
            <span className="cta-deco-icon cta-book"><Icon name="book" size={20} /></span>
            <span className="cta-deco-icon cta-trophy"><Icon name="trophy" size={20} /></span>
            <span className="cta-deco-icon cta-star"><Icon name="star" size={20} /></span>
          </div>
          <div>
            <h2>Start learning with Googols today</h2>
            <p>Free to start. Set up your syllabus and class in a minute.</p>
          </div>
          <div className="row">
            <Link to="/register" className="btn btn-light">Sign up free</Link>
            <Link to="/how-it-works" className="btn btn-glass">See how it works</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Homepage-only call to action, keeping the shared CtaBand for the other pages. */
function HomeCta() {
  return (
    <section className="site-section">
      <div className="site-container">
        <div className="cta-band home-cta">
          <div className="cta-deco" aria-hidden="true">
            <span className="cta-deco-icon cta-sparkles"><Icon name="sparkles" size={20} /></span>
            <span className="cta-deco-icon cta-book"><Icon name="book" size={20} /></span>
            <span className="cta-deco-icon cta-trophy"><Icon name="trophy" size={20} /></span>
            <span className="cta-deco-icon cta-star"><Icon name="star" size={20} /></span>
          </div>
          <div>
            <h2>Your Learning Journey Starts Here!</h2>
            <p>Join us and make every learning moment count.</p>
          </div>
          <div className="row">
            <Link to="/register" className="btn btn-light">Get Started for Free <Icon name="chevron" size={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function AssistantShowcase() {
  return (
    <div className="assistant-showcase" aria-hidden="true">
      <div className="assistant-top">
        <span className="assistant-avatar"><Icon name="sparkles" size={22} /></span>
        <div>
          <strong>Googols AI Teacher</strong>
          <span className="assistant-status"><i /> Online now</span>
        </div>
        <span className="assistant-more">•••</span>
      </div>
      <div className="assistant-chat">
        <div className="chat-bubble student">How do I find the area of a triangle?</div>
        <div className="chat-bubble ai">
          Of course! Area = ½ × base × height. Let’s try one together with your lesson example.
          <span className="chat-source"><Icon name="book" size={12} /> From your lessons</span>
        </div>
        <div className="chat-bubble student">ലളിതമായി പറയൂ</div>
        <div className="chat-bubble ai">
          Think of it as half of a rectangle. See the highlighted part?
          <span className="typing"><i /><i /><i /></span>
        </div>
      </div>
      <div className="assistant-suggestions">
        <span>Explain simply</span>
        <span>Give an example</span>
        <span>Test me</span>
      </div>
    </div>
  )
}

const STUDENT_STEPS = [
  { title: 'Sign up', text: 'Create a free account with your email or Google.' },
  { title: 'Pick your class', text: 'Choose your board, academic year, class and learning language.' },
  { title: 'Learn and ask', text: 'Read lessons and ask the AI teacher whenever you are stuck.' },
  { title: 'Practise and grow', text: 'Take chapter quizzes, earn XP and badges, and keep your streak.' },
]

const HOME_STEPS = [
  { title: 'Sign Up', text: 'Create a free account using email or Google.' },
  { title: 'Pick Your Class', text: 'Choose your board, academic year, class, and learning language.' },
  { title: 'Learn and Ask', text: 'Read lessons and ask the AI teacher whenever you get stuck.' },
  { title: 'Practise and Grow', text: 'Take chapter quizzes, earn XP and badges, and maintain your learning streak.' },
]

const STEP_ICONS: IconName[] = ['sparkles', 'grad', 'send', 'trophy']
const STEP_TINTS = ['tint-indigo', 'tint-teal', 'tint-sky', 'tint-amber']

/** Space illustrations used in the homepage hero. */
const SPACE = {
  jupiter: '/images/space/jupiter.png',
  moon: '/images/space/moon-kids.png',
  rocket: '/images/space/rocket-kids.png',
  satellite: '/images/space/satellite.png',
  saturn: '/images/space/saturn.png',
  stars: '/images/space/star-kids.png',
} as const

type LearningScene = 'hero' | 'features' | 'steps' | 'audience' | 'safety'
type LearningIcon = { name: IconName; className: string }

const LEARNING_ICONS: Record<LearningScene, readonly LearningIcon[]> = {
  hero: [
    { name: 'book', className: 'learn-book' },
    { name: 'grad', className: 'learn-grad' },
    { name: 'pen', className: 'learn-pen' },
  ],
  features: [
    { name: 'trophy', className: 'learn-trophy' },
    { name: 'target', className: 'learn-target' },
    { name: 'clipboard', className: 'learn-clipboard' },
  ],
  steps: [
    { name: 'sparkles', className: 'learn-steps-sparkles' },
    { name: 'school', className: 'learn-steps-school' },
    { name: 'chart', className: 'learn-steps-chart' },
    { name: 'clock', className: 'learn-steps-clock' },
  ],
  audience: [
    { name: 'users', className: 'learn-audience-users' },
    { name: 'shield', className: 'learn-audience-shield' },
    { name: 'star', className: 'learn-audience-star' },
    { name: 'globe', className: 'learn-audience-globe' },
  ],
  safety: [
    { name: 'shield', className: 'learn-safety-shield' },
    { name: 'check', className: 'learn-safety-check' },
    { name: 'star', className: 'learn-safety-star' },
    { name: 'users', className: 'learn-safety-users' },
  ],
}

/** Small learning-themed decorations drifting behind the page content. */
function LearningIcons({ scene }: { scene: LearningScene }) {
  return (
    <div className={`learning-icons learning-icons-${scene}`} aria-hidden="true">
      {LEARNING_ICONS[scene].map(({ name, className }) => (
        <span key={className} className={`learning-deco ${className}`}><Icon name={name} size={22} /></span>
      ))}
    </div>
  )
}

// ---------- Home

export function HomePage() {
  return (
    <>
      <section className="hero hero-space home-hero">
        <GalaxyStarfield seed={17} />
        <SpaceScene />
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><Icon name="sparkles" size={14} /> Your AI learning companion</span>
            <h1>Learning Made <span className="grad-text">Smarter, Easier</span> &amp; More Fun!</h1>
            <p className="lead">Your personal AI-powered learning companion. Learn at your own pace, ask questions, practice lessons, and achieve your academic goals.</p>
            <div className="row">
              <Link to="/register" className="btn btn-primary">Start Learning <Icon name="chevron" size={18} /></Link>
              <Link to="/how-it-works" className="btn btn-ghost">Explore How It Works</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={16} /> Follows your syllabus and class</li>
              <li><Icon name="check" size={16} /> മലയാളം &amp; English</li>
              <li><Icon name="check" size={16} /> No ads, parent-approved</li>
            </ul>
          </div>
          <HeroMock />
        </div>
      </section>

      <section className="trust home-trust">
        <div className="site-container trust-row">
          <span><Icon name="book" size={18} /> Kerala SCERT syllabus</span>
          <span><Icon name="globe" size={18} /> Malayalam and English</span>
          <span><Icon name="shield" size={18} /> Parental consent built in</span>
          <span><Icon name="star" size={18} /> Free plan available</span>
        </div>
      </section>

      <Section className="home-features" eyebrow="Why Googols" title="Why Choose Our Platform?" intro="Everything you need to learn with confidence, all in one friendly place." tone="space" scene={<><GalaxyStarfield seed={43} /><FeatureSpaceScene /></>}>
        <FeatureGrid items={FEATURES} />
        <p style={{ textAlign: 'center', marginTop: 'var(--space-5)' }}><Link to="/features" className="btn btn-ghost">See all features <Icon name="chevron" size={16} /></Link></p>
      </Section>

      <Section id="how-it-works" className="home-steps" eyebrow="How it works" title="How It Works – Four Simple Steps" intro="A clear path from signing up to celebrating every small win." tone="soft" scene={<LearningIcons scene="steps" />}>
        <Steps steps={HOME_STEPS} colorful />
      </Section>

      <Section className="home-audience" eyebrow="For everyone" title="Built for Everyone" intro="One platform, designed around the way students, parents and teachers learn together." scene={<LearningIcons scene="audience" />}>
        <div className="audience-grid">
          <Audience icon="grad" tint="tint-indigo" title="Students" visual={['book', 'star', 'trophy']} points={['Lessons for your exact class', 'AI teacher for doubts, day or night', 'Quizzes, XP, badges and streaks']} />
          <Audience icon="shield" tint="tint-teal" title="Parents" visual={['shield', 'check', 'users']} points={['Link your child with a one-time code', 'Give or withdraw consent anytime', 'See lessons completed, streaks, and rewards']} />
          <Audience icon="layers" tint="tint-amber" title="Teachers" visual={['book', 'school', 'chart']} points={['Create classrooms with a join code', 'See each student\'s progress', 'Spot chapters that need attention']} />
        </div>
      </Section>

      <Section className="home-assistant" eyebrow="AI learning assistant" title="Never Get Stuck While Learning Again!" intro="Ask in Malayalam or English, get a clear explanation from your lessons, and keep going with confidence.">
        <>
          <div className="assistant-points">
            <div><span className="assistant-point-icon tint-indigo"><Icon name="sparkles" size={18} /></span><span><strong>Patient answers</strong><small>Step by step, at your class level</small></span></div>
            <div><span className="assistant-point-icon tint-teal"><Icon name="book" size={18} /></span><span><strong>From your lessons</strong><small>Clear sources, no invented quotes</small></span></div>
            <div><span className="assistant-point-icon tint-amber"><Icon name="globe" size={18} /></span><span><strong>Your language</strong><small>Switch between Malayalam and English</small></span></div>
          </div>
          <AssistantShowcase />
        </>
      </Section>

      <Section className="home-safety" eyebrow="Safety first" title="A safe place for children to learn" tone="soft" scene={<LearningIcons scene="safety" />}>
        <div className="safety-grid">
          {[
            ['Parental consent', 'Under-18 students use the AI teacher only after a parent agrees.'],
            ['Private by design', 'Phone numbers and email addresses are blocked from AI chats, and classmates only see a first name.'],
            ['Careful answers', 'Every answer is screened, and anyone who mentions self-harm gets a caring reply with a helpline number.'],
            ['No ads, ever', 'We never show advertising and never sell personal data.'],
          ].map(([t, d]) => (
            <div key={t} className="safety-item"><span className="icon-tile tint-teal"><Icon name="check" /></span><div><strong>{t}</strong><p className="muted small">{d}</p></div></div>
          ))}
        </div>
      </Section>

      <Section className="home-faq" eyebrow="Questions" title="Frequently asked questions">
        <div className="faq">
          {[
            ['Is Googols free?', 'Yes. You can learn, take quizzes and use the AI teacher for free every day. Premium adds more AI teacher questions per day.'],
            ['Which syllabus does it follow?', 'Googols is built around the Kerala State (SCERT) syllabus, organised by academic year, class and subject. More boards can be added.'],
            ['Can I learn in Malayalam?', 'Yes. Choose Malayalam or English, and switch at any time. The AI teacher replies in the language you pick.'],
            ['Does the AI teacher make things up?', 'It answers from approved lesson text first and shows the lesson it used. When a question goes beyond the lessons, the answer is clearly labelled as a general explanation.'],
            ['How do parents give consent?', 'The student creates a one-time code on the Family page. The parent signs in with their own account, enters the code and accepts the consent notice.'],
          ].map(([q, a]) => (
            <details key={q} className="card faq-item"><summary>{q}</summary><p className="muted">{a}</p></details>
          ))}
        </div>
      </Section>

      <HomeCta />
    </>
  )
}

/** Decorative space artwork, positioned to match the supplied home-page mock-up. */
function SpaceScene() {
  return (
    <div className="space-scene" aria-hidden="true">
      <img className="space-deco space-moon" src={SPACE.moon} alt="" />
      <img className="space-deco space-jupiter" src={SPACE.jupiter} alt="" />
      <img className="space-deco space-satellite" src={SPACE.satellite} alt="" />
      <img className="space-deco space-stars" src={SPACE.stars} alt="" />
      <LearningIcons scene="hero" />
    </div>
  )
}

/** Saturn and rocket grouped in the dark Features section. */
function FeatureSpaceScene() {
  return (
    <div className="feature-space-scene" aria-hidden="true">
      <img className="feature-space-icon feature-space-saturn" src={SPACE.saturn} alt="" />
      <img className="feature-space-icon feature-space-rocket" src={SPACE.rocket} alt="" />
      <LearningIcons scene="features" />
    </div>
  )
}

/** Playful student + AI companion illustration built from lightweight CSS art. */
function HeroMock() {
  return (
    <div className="hero-mock" aria-hidden="true">
      <span className="hero-glow hero-glow-one" />
      <span className="hero-glow hero-glow-two" />
      <span className="hero-spark hero-spark-one"><Icon name="sparkles" size={18} /></span>
      <span className="hero-spark hero-spark-two"><Icon name="star" size={16} /></span>

      <div className="student-scene">
        <div className="student-head">
          <span className="student-hair" />
          <span className="student-face"><i /><i /><b /></span>
        </div>
        <div className="student-body"><Icon name="grad" size={20} /></div>
        <span className="student-arm student-arm-left" />
        <span className="student-arm student-arm-right" />
      </div>

      <div className="hero-desk">
        <div className="laptop">
          <div className="laptop-screen">
            <div className="lesson-line lesson-title"><Icon name="book" size={13} /> Science chapter</div>
            <div className="lesson-line" />
            <div className="lesson-line short" />
            <div className="lesson-pills"><span /><span /><span /></div>
          </div>
          <div className="laptop-base"><span /></div>
        </div>
      </div>

      <div className="robot-friend">
        <span className="robot-antenna" />
        <div className="robot-head"><span className="robot-eye" /><span className="robot-eye" /><span className="robot-smile" /></div>
        <div className="robot-body"><Icon name="sparkles" size={17} /></div>
      </div>

      <span className="hero-chip hero-chip-book"><Icon name="book" size={18} /></span>
      <span className="hero-chip hero-chip-trophy"><Icon name="trophy" size={18} /></span>
      <span className="hero-chip hero-chip-pen"><Icon name="pen" size={18} /></span>
      <div className="hero-achievement"><Icon name="star" size={16} /><strong>+45 XP</strong><span>Chapter complete</span></div>
      <div className="hero-streak"><Icon name="flame" size={16} /><strong>7-day streak</strong></div>
    </div>
  )
}

function Audience({ icon, tint, title, points, visual }: { icon: IconName; tint: string; title: string; points: string[]; visual: IconName[] }) {
  return (
    <article className="card audience">
      <span className={`icon-tile lg ${tint}`}><Icon name={icon} /></span>
      <span className="audience-visual" aria-hidden="true">
        {visual.map((name, i) => (
          <span key={name} className={`audience-visual-icon audience-visual-${i + 1}`}><Icon name={name} size={15} /></span>
        ))}
      </span>
      <h3>{title}</h3>
      <ul>{points.map(p => <li key={p}><Icon name="check" size={16} /> {p}</li>)}</ul>
    </article>
  )
}

// ---------- Features

export function FeaturesPage() {
  const detail: { icon: IconName; tint: string; title: string; text: string; points: string[] }[] = [
    { icon: 'sparkles', tint: 'tint-indigo', title: 'AI teacher', text: 'A patient tutor that never gets tired of questions.', points: ['Explains step by step at your class level', 'Malayalam or English replies', 'Quick buttons: explain simply, give an example, test me', 'Chats are saved so you can continue later'] },
    { icon: 'book', tint: 'tint-teal', title: 'Lessons by syllabus', text: 'Clear lessons arranged by subject and chapter.', points: ['Board → year → class → subject → chapter', 'Textbook pages or diagrams to download', 'Mark lessons complete and track progress', 'Shows which lessons are from the textbook and which are teacher notes'] },
    { icon: 'bolt', tint: 'tint-amber', title: 'Quizzes', text: 'Practise every chapter and learn from mistakes.', points: ['Up to 10 questions per quiz', 'Instant marks with explanations', 'Retake to improve your best score', 'Bonus XP for 90% and above'] },
    { icon: 'trophy', tint: 'tint-rose', title: 'Rewards', text: 'Motivation that comes from real learning.', points: ['XP for lessons, chapters and quizzes', 'Levels and daily streaks', 'Badges such as Bookworm and Full marks', 'Class leaderboard (students can hide themselves)'] },
    { icon: 'shield', tint: 'tint-sky', title: 'For parents', text: 'Stay involved without hovering.', points: ['Link with a one-time code from your child', 'Give or withdraw consent for AI features', 'See level, XP, streak and recent rewards', 'Choose a plan for your child'] },
    { icon: 'grad', tint: 'tint-lime', title: 'For teachers', text: 'Know where your class needs help.', points: ['Classrooms with a join code', 'Lessons and quiz averages per student', 'Chapters with the lowest scores highlighted', 'Remove students or close joining any time'] },
  ]
  return (
    <>
      <PageHero eyebrow="Features" title="Everything in Googols" text="Built around how school students actually learn: read, ask, practise and see progress." />
      <section className="site-section">
        <div className="site-container feature-detail">
          {detail.map(d => (
            <article key={d.title} className="card feature-row">
              <span className={`icon-tile lg ${d.tint}`}><Icon name={d.icon} /></span>
              <div>
                <h3>{d.title}</h3>
                <p className="muted">{d.text}</p>
                <ul className="check-list">{d.points.map(p => <li key={p}><Icon name="check" size={16} /> {p}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

// ---------- How it works

export function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How it works" title="Simple for students, parents and teachers" text="Here is what each person does, start to finish." />
      <Section eyebrow="Students" title="Learn in four steps">
        <Steps steps={STUDENT_STEPS} />
      </Section>
      <Section eyebrow="Parents" title="Stay in control" tone="soft">
        <Steps steps={[
          { title: 'Get the code', text: 'Your child opens Family in Googols and taps Create code.' },
          { title: 'Link your account', text: 'Sign up as yourself, open Link a child and enter the code.' },
          { title: 'Give consent', text: 'Read the short notice and agree. The AI teacher switches on for your child.' },
          { title: 'Follow progress', text: 'See lessons, streaks and rewards. Withdraw consent any time.' },
        ]} />
      </Section>
      <Section eyebrow="Teachers" title="Bring your class">
        <Steps steps={[
          { title: 'Get teacher access', text: 'Contact us and we enable teacher access on your account.' },
          { title: 'Create a classroom', text: 'Pick the class and get a six-letter join code.' },
          { title: 'Students join', text: 'Students enter the code on their Family page.' },
          { title: 'See insights', text: 'Track lessons, quiz averages and the chapters that need attention.' },
        ]} />
      </Section>
      <Section eyebrow="Behind the scenes" title="How the AI teacher answers" tone="soft">
        <div className="flow">
          {[
            ['1', 'You ask', 'Your question, your class, subject and chapter.'],
            ['2', 'Safety check', 'Personal details and unsafe content are screened.'],
            ['3', 'Find your lesson', 'Googols looks up the matching approved lesson text.'],
            ['4', 'Teach', 'The AI explains at your level and shows the lesson it used.'],
          ].map(([n, t, d]) => (
            <div key={n} className="flow-item"><span className="step-no">{n}</span><strong>{t}</strong><span className="muted small">{d}</span></div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

// ---------- About

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Every child deserves a patient teacher" text="Googols is a learning platform for school students in Kerala, built to make good explanations available to every child, in their own language, at any hour." />
      <Section title="What we are">
        <div className="about-grid">
          <div className="card">
            <h3>Our mission</h3>
            <p className="muted">Help every student understand their lessons, not just memorise them, by pairing their own syllabus with an AI teacher that explains, checks understanding and encourages.</p>
          </div>
          <div className="card">
            <h3>What makes us different</h3>
            <p className="muted">We start from the student's actual syllabus and class. Answers come from approved lesson text first, and every answer shows whether it came from the lessons or is a general explanation.</p>
          </div>
          <div className="card">
            <h3>Who it's for</h3>
            <p className="muted">Students from Class 1 to 12 and entrance-exam learners, the parents who support them, and the teachers and schools who guide them.</p>
          </div>
        </div>
      </Section>
      <Section title="What we believe" tone="soft">
        <div className="values">
          {([
            ['globe', 'Learn in your language', 'Malayalam and English side by side, so language is never a barrier to understanding.'],
            ['shield', 'Safety and privacy first', 'Parental consent, no ads, no selling data, and careful screening of every AI answer.'],
            ['check', 'Honest AI', 'We show where answers come from and never pass off AI text as a textbook quote.'],
            ['trophy', 'Joy in learning', 'Progress, streaks and badges that reward real effort, not screen time.'],
          ] as [IconName, string, string][]).map(([icon, t, d]) => (
            <div key={t} className="value"><span className="icon-tile lg tint-indigo"><Icon name={icon} /></span><div><h3>{t}</h3><p className="muted small">{d}</p></div></div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

// ---------- Contact

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'general', message: '', website: '' })
  const send = useMutation({ mutationFn: () => api.post('/contact', form) })
  const errs = fieldErrors(send.error)
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [k]: e.target.value }))
  function submit(e: FormEvent) {
    e.preventDefault()
    send.mutate()
  }
  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you" text="Questions about Googols, bringing it to your school, or need help with your account? Send us a message." />
      <section className="site-section">
        <div className="site-container contact-grid">
          <div className="stack">
            <div className="card contact-item"><span className="icon-tile lg tint-indigo"><Icon name="send" /></span><div><strong>Email</strong><a href="mailto:wenothke@gmail.com">wenothke@gmail.com</a></div></div>
            <div className="card contact-item"><span className="icon-tile lg tint-teal"><Icon name="grad" /></span><div><strong>Schools and teachers</strong><span className="muted small">Choose "School or teacher" in the form and tell us about your school.</span></div></div>
            <div className="card contact-item"><span className="icon-tile lg tint-amber"><Icon name="shield" /></span><div><strong>Parents</strong><span className="muted small">Ask about consent, privacy or your child's account.</span></div></div>
          </div>
          <form className="card" onSubmit={submit} noValidate>
            {send.isSuccess ? (
              <div className="empty">
                <span className="icon-tile lg tint-lime"><Icon name="check" /></span>
                <h2>Thank you!</h2>
                <p className="muted">Your message has reached us. We'll reply to {form.email}.</p>
              </div>
            ) : (
              <>
                <h2>Send a message</h2>
                {send.isError && !Object.keys(errs).length && <div className="alert" role="alert">{errorMessage(send.error)}</div>}
                <div className="grid-2-even">
                  <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" className="input" value={form.name} onChange={set('name')} maxLength={100} />{errs.name && <span className="field-error">{errs.name}</span>}</div>
                  <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" className="input" type="email" value={form.email} onChange={set('email')} maxLength={256} />{errs.email && <span className="field-error">{errs.email}</span>}</div>
                  <div className="field"><label htmlFor="c-phone">Phone (optional)</label><input id="c-phone" className="input" type="tel" value={form.phone} onChange={set('phone')} maxLength={20} /></div>
                  <div className="field"><label htmlFor="c-topic">Topic</label>
                    <select id="c-topic" className="input" value={form.topic} onChange={set('topic')}>
                      <option value="general">General question</option>
                      <option value="school">School or teacher</option>
                      <option value="parent">Parent</option>
                      <option value="support">Help with my account</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>
                <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" className="input" rows={6} value={form.message} onChange={set('message')} maxLength={2000} />{errs.message && <span className="field-error">{errs.message}</span>}</div>
                <div className="hp" aria-hidden="true"><label htmlFor="c-web">Website</label><input id="c-web" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></div>
                <button className="btn btn-primary" disabled={send.isPending}><Icon name="send" size={18} /> {send.isPending ? 'Sending…' : 'Send message'}</button>
                <p className="hint" style={{ marginTop: 'var(--space-3)' }}>We use your details only to reply. See our <Link to="/privacy">privacy policy</Link>.</p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-hero">
      <div className="site-container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  )
}
