import { useMutation } from '@tanstack/react-query'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../app/Icons'
import { api, errorMessage, fieldErrors } from '../../core/api/client'

// ---------- shared pieces

export { HomePage } from './HomePage'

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

const STUDENT_STEPS = [
  { title: 'Sign up', text: 'Create a free account with your email or Google.' },
  { title: 'Pick your class', text: 'Choose your board, academic year, class and learning language.' },
  { title: 'Learn and ask', text: 'Read lessons and ask the AI teacher whenever you are stuck.' },
  { title: 'Practise and grow', text: 'Take chapter quizzes, earn XP and badges, and keep your streak.' },
]

const STEP_ICONS: IconName[] = ['sparkles', 'grad', 'send', 'trophy']
const STEP_TINTS = ['tint-indigo', 'tint-teal', 'tint-sky', 'tint-amber']

// ---------- Features

function FeatureScene({ kind }: { kind: 'ai' | 'lessons' | 'quizzes' | 'rewards' | 'parents' | 'teachers' }) {
  if (kind === 'ai') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ai-orb" x1="40" y1="30" x2="160" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#c4b5fd"/><stop offset="1" stopColor="#7c3aed"/></linearGradient>
          <linearGradient id="ai-ring" x1="60" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#ddd6fe" stopOpacity=".9"/><stop offset="1" stopColor="#8b5cf6" stopOpacity=".2"/></linearGradient>
          <filter id="ai-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="110" cy="155" rx="52" ry="10" fill="#7c3aed" opacity=".12"/>
        <circle cx="110" cy="82" r="46" fill="url(#ai-orb)" opacity=".18"/>
        <circle cx="110" cy="78" r="34" fill="url(#ai-orb)" filter="url(#ai-glow)"/>
        <ellipse cx="98" cy="66" rx="12" ry="8" fill="white" opacity=".35"/>
        <path d="M110 44c22 0 40 14 40 34s-18 34-40 34-40-14-40-34 18-34 40-34Z" stroke="url(#ai-ring)" strokeWidth="3" opacity=".7"/>
        <path d="M78 78c10-18 54-18 64 0" stroke="white" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="96" cy="74" r="5" fill="white"/><circle cx="124" cy="74" r="5" fill="white"/>
        <circle cx="97" cy="73" r="2.5" fill="#4c1d95"/><circle cx="125" cy="73" r="2.5" fill="#4c1d95"/>
        <path d="M100 90c4 5 16 5 20 0" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <g fill="#c4b5fd"><circle cx="44" cy="52" r="3"/><circle cx="176" cy="46" r="4" opacity=".7"/><circle cx="162" cy="128" r="2.5"/><circle cx="52" cy="132" r="2"/></g>
        <path d="M168 30l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" fill="#ddd6fe"/><path d="M46 38l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#a78bfa" opacity=".7"/>
      </svg>
    )
  }
  if (kind === 'lessons') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="bk-l" x1="70" y1="50" x2="110" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#99f6e4"/><stop offset="1" stopColor="#14b8a6"/></linearGradient>
          <linearGradient id="bk-r" x1="110" y1="50" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4"/><stop offset="1" stopColor="#0d9488"/></linearGradient>
          <linearGradient id="bk-pg" x1="110" y1="45" x2="110" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#ccfbf1"/></linearGradient>
        </defs>
        <ellipse cx="110" cy="152" rx="58" ry="10" fill="#0d9488" opacity=".12"/>
        <path d="M110 58c-10-10-28-14-48-12v86c20-2 38 2 48 12V58Z" fill="url(#bk-l)"/>
        <path d="M110 58c10-10 28-14 48-12v86c-20-2-38 2-48 12V58Z" fill="url(#bk-r)"/>
        <path d="M110 58c-8-8-24-11-42-9v78c18-2 34 2 42 10V58Z" fill="url(#bk-pg)" opacity=".95"/>
        <path d="M110 58c8-8 24-11 42-9v78c-18-2-34 2-42 10V58Z" fill="url(#bk-pg)" opacity=".9"/>
        <path d="M110 58v79" stroke="#0f766e" strokeWidth="2" opacity=".25"/>
        <g stroke="#5eead4" strokeWidth="3" strokeLinecap="round"><path d="M78 72h22M78 82h20M78 92h16"/><path d="M120 72h22M120 82h20M120 92h16"/></g>
        <rect x="34" y="110" width="28" height="36" rx="3" fill="#2dd4bf" opacity=".35" transform="rotate(-12 48 128)"/>
        <rect x="158" y="105" width="26" height="34" rx="3" fill="#99f6e4" opacity=".45" transform="rotate(10 171 122)"/>
        <circle cx="168" cy="42" r="12" fill="#ccfbf1" stroke="#5eead4" strokeWidth="2"/><path d="M164 42l3 3 6-7" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (kind === 'quizzes') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="qz-bolt" x1="90" y1="30" x2="130" y2="130" gradientUnits="userSpaceOnUse"><stop stopColor="#fde68a"/><stop offset="1" stopColor="#f59e0b"/></linearGradient>
          <linearGradient id="qz-card" x1="40" y1="60" x2="120" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#fef3c7"/></linearGradient>
          <filter id="qz-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="112" cy="154" rx="54" ry="10" fill="#f59e0b" opacity=".12"/>
        <rect x="52" y="58" width="76" height="92" rx="10" fill="url(#qz-card)" stroke="#fde68a" strokeWidth="2" transform="rotate(-6 90 104)"/>
        <g transform="rotate(-6 90 104)" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"><path d="M66 78h40M66 90h32M66 102h36"/></g>
        <circle cx="142" cy="72" r="28" fill="#fef3c7" stroke="#fcd34d" strokeWidth="3"/>
        <path d="M142 52l7 14 15 2-11 10 3 15-14-8-14 8 3-15-11-10 15-2 7-14Z" fill="url(#qz-bolt)" filter="url(#qz-glow)"/>
        <g fill="#fde68a"><path d="M42 42l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/><path d="M178 118l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" opacity=".8"/></g>
        <circle cx="176" cy="52" r="4" fill="#fbbf24" opacity=".6"/><circle cx="38" cy="128" r="3" fill="#f59e0b" opacity=".5"/>
      </svg>
    )
  }
  if (kind === 'rewards') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="rw-cup" x1="85" y1="40" x2="135" y2="120" gradientUnits="userSpaceOnUse"><stop stopColor="#fde68a"/><stop offset=".5" stopColor="#fbbf24"/><stop offset="1" stopColor="#d97706"/></linearGradient>
          <linearGradient id="rw-shine" x1="90" y1="45" x2="110" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity=".7"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient>
        </defs>
        <ellipse cx="110" cy="156" rx="50" ry="10" fill="#ec4899" opacity=".1"/>
        <path d="M88 52h44v18c0 18-10 30-22 30s-22-12-22-30V52Z" fill="url(#rw-cup)"/>
        <path d="M88 58H76c-6 0-10 5-10 11s4 11 10 11h14" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round"/>
        <path d="M132 58h12c6 0 10 5 10 11s-4 11-10 11h-14" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round"/>
        <path d="M94 52h14v30c-8-4-14-14-14-24v-6Z" fill="url(#rw-shine)"/>
        <rect x="102" y="100" width="16" height="16" rx="2" fill="#f59e0b"/>
        <rect x="92" y="114" width="36" height="8" rx="4" fill="#fbbf24"/>
        <rect x="86" y="120" width="48" height="10" rx="5" fill="#f59e0b"/>
        <path d="M110 66l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1 4-8Z" fill="#fff7ed"/>
        <g fill="#f9a8d4"><circle cx="46" cy="60" r="4"/><circle cx="176" cy="68" r="3" opacity=".8"/><circle cx="58" cy="126" r="2.5"/></g>
        <g fill="#fde68a"><path d="M170 40l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/><path d="M52 42l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" opacity=".8"/></g>
        <circle cx="160" cy="120" r="10" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="2"/><path d="M156 120l3 3 6-6" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (kind === 'parents') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sh-fill" x1="80" y1="35" x2="140" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient>
          <linearGradient id="sh-in" x1="90" y1="50" x2="130" y2="130" gradientUnits="userSpaceOnUse"><stop stopColor="#e0f2fe"/><stop offset="1" stopColor="#bae6fd"/></linearGradient>
          <filter id="sh-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="110" cy="154" rx="50" ry="10" fill="#0ea5e9" opacity=".12"/>
        <path d="M110 38l46 18v36c0 30-20 52-46 62-26-10-46-32-46-62V56l46-18Z" fill="url(#sh-fill)" filter="url(#sh-glow)" opacity=".95"/>
        <path d="M110 48l36 14v30c0 24-16 42-36 50-20-8-36-26-36-50V62l36-14Z" fill="url(#sh-in)"/>
        <path d="M95 90l11 11 22-24" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M110 48l36 14v30c0 24-16 42-36 50V48Z" fill="white" opacity=".12"/>
        <g fill="#bae6fd"><circle cx="48" cy="56" r="3.5"/><circle cx="170" cy="64" r="4" opacity=".7"/><circle cx="164" cy="128" r="3"/></g>
        <circle cx="52" cy="120" r="12" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" opacity=".8"/><path d="M47 120h10M52 115v10" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round"/>
      </svg>
    )
  }
  return (
    <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tc-cap" x1="70" y1="50" x2="150" y2="110" gradientUnits="userSpaceOnUse"><stop stopColor="#86efac"/><stop offset="1" stopColor="#16a34a"/></linearGradient>
        <linearGradient id="tc-book" x1="130" y1="90" x2="180" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#d9f99d"/><stop offset="1" stopColor="#65a30d"/></linearGradient>
      </defs>
      <ellipse cx="110" cy="154" rx="54" ry="10" fill="#22c55e" opacity=".12"/>
      <path d="M110 50l58 24-58 24-58-24 58-24Z" fill="url(#tc-cap)"/>
      <path d="M110 50l58 24-58 24V50Z" fill="white" opacity=".12"/>
      <path d="M72 83v22c0 0 16 12 38 12s38-12 38-12V83l-38 16-38-16Z" fill="#22c55e" opacity=".9"/>
      <path d="M152 74v34" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="152" cy="112" r="5" fill="#fbbf24"/><path d="M152 112l-5 12h10l-5-12Z" fill="#f59e0b"/>
      <rect x="128" y="110" width="46" height="34" rx="5" fill="url(#tc-book)" opacity=".9"/>
      <path d="M151 110v34" stroke="#4d7c0f" strokeWidth="2" opacity=".3"/>
      <g stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity=".7"><path d="M136 120h10M136 127h8"/></g>
      <g fill="#bbf7d0"><circle cx="44" cy="58" r="3.5"/><circle cx="176" cy="50" r="3"/><circle cx="48" cy="130" r="2.5"/></g>
      <path d="M50 46l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#86efac" opacity=".8"/>
    </svg>
  )
}

export function FeaturesPage() {
  const detail: { icon: IconName; tint: string; kind: 'ai' | 'lessons' | 'quizzes' | 'rewards' | 'parents' | 'teachers'; title: string; text: string; points: string[] }[] = [
    { icon: 'sparkles', tint: 'tint-indigo', kind: 'ai', title: 'AI teacher', text: 'A patient tutor that never gets tired of questions.', points: ['Explains step by step at your class level', 'Malayalam or English replies', 'Quick buttons: explain simply, give an example, test me', 'Chats are saved so you can continue later'] },
    { icon: 'book', tint: 'tint-teal', kind: 'lessons', title: 'Lessons by syllabus', text: 'Clear lessons arranged by subject and chapter.', points: ['Board → year → class → subject → chapter', 'Textbook pages or diagrams to download', 'Mark lessons complete and track progress', 'Shows which lessons are from the textbook and which are teacher notes'] },
    { icon: 'bolt', tint: 'tint-amber', kind: 'quizzes', title: 'Quizzes', text: 'Practise every chapter and learn from mistakes.', points: ['Up to 10 questions per quiz', 'Instant marks with explanations', 'Retake to improve your best score', 'Bonus XP for 90% and above'] },
    { icon: 'trophy', tint: 'tint-rose', kind: 'rewards', title: 'Rewards', text: 'Motivation that comes from real learning.', points: ['XP for lessons, chapters and quizzes', 'Levels and daily streaks', 'Badges such as Bookworm and Full marks', 'Class leaderboard (students can hide themselves)'] },
    { icon: 'shield', tint: 'tint-sky', kind: 'parents', title: 'For parents', text: 'Stay involved without hovering.', points: ['Link with a one-time code from your child', 'Give or withdraw consent for AI features', 'See level, XP, streak and recent rewards', 'Choose a plan for your child'] },
    { icon: 'grad', tint: 'tint-lime', kind: 'teachers', title: 'For teachers', text: 'Know where your class needs help.', points: ['Classrooms with a join code', 'Lessons and quiz averages per student', 'Chapters with the lowest scores highlighted', 'Remove students or close joining any time'] },
  ]
  return (
    <>
      <PageHero eyebrow="Features" title="Everything in Googols" text="Built around how school students actually learn: read, ask, practise and see progress." />
      <section className="site-section features-showcase">
        <div className="features-showcase-bg" aria-hidden="true">
          <span className="fs-blob fs-blob-a" />
          <span className="fs-blob fs-blob-b" />
          <span className="fs-blob fs-blob-c" />
          <span className="fs-blob fs-blob-d" />
          <span className="fs-sparkle fs-sparkle-a" />
          <span className="fs-sparkle fs-sparkle-b" />
          <span className="fs-sparkle fs-sparkle-c" />
          <span className="fs-sparkle fs-sparkle-d" />
          <span className="fs-sparkle fs-sparkle-e" />
          <span className="fs-sparkle fs-sparkle-f" />
        </div>
        <div className="site-container feature-detail">
          {detail.map(d => (
            <article key={d.title} className={`card feature-row feature-row-${d.kind}`}>
              <div className="feature-card-decor" aria-hidden="true">
                <span className="fd-shape fd-shape-a" />
                <span className="fd-shape fd-shape-b" />
                <span className="fd-shape fd-shape-c" />
              </div>
              <div className="feature-card-scene" aria-hidden="true">
                <FeatureScene kind={d.kind} />
              </div>
              <div className="feature-card-main">
                <div className="feature-card-head">
                  <span className={`icon-tile lg ${d.tint}`}><Icon name={d.icon} /></span>
                  <div>
                    <h3>{d.title}</h3>
                    <p className="muted">{d.text}</p>
                  </div>
                </div>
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
                <button className="btn btn-primary" disabled={send.isPending}><Icon name="send" size={18} /> {send.isPending ? 'SendingÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¦' : 'Send message'}</button>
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
