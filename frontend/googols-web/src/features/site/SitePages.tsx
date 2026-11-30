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
