import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../app/Icons'
import { GalaxyStarfield } from './GalaxyStarfield'
import './home.css'

/** Photos are AI-generated illustrations of places and adults; see the note at the foot of the page. */
const PHOTO = {
  hero: '/images/home/hero.jpg',
  classroom: '/images/home/classroom.png',
  family: '/images/home/family.jpg',
  young: '/images/home/young.jpg',
  teacher: '/images/home/teacher.jpg',
} as const

const SPACE = {
  moon: '/images/space/moon-kids.png',
  rocket: '/images/space/rocket-kids.png',
  stars: '/images/space/star-kids.png',
  saturn: '/images/space/saturn.png',
  jupiter: '/images/space/jupiter.png',
} as const

const LEFT_LEARN_ICONS: ReadonlyArray<{ name: IconName; label: string }> = [
  { name: 'grad', label: 'SCERT lesson' },
  { name: 'pen', label: 'Practice' },
  { name: 'sparkles', label: 'AI help' },
]

const RIGHT_LEARN_ICONS: ReadonlyArray<{ name: IconName; label: string }> = [
  { name: 'book', label: 'Malayalam' },
  { name: 'globe', label: 'English' },
  { name: 'trophy', label: 'Rewards' },
]

const REWARDS = [
  ['XP', 'for every lesson, chapter and quiz'],
  ['Badges', 'like Bookworm and Full marks'],
  ['Streaks', 'and levels for showing up daily'],
] as const

const FACTS = [
  ['Kerala SCERT', 'Lessons follow your textbook, chapter by chapter'],
  ['Class 1 to 3', 'Live now, with higher classes on the way'],
  ['മലയാളം & English', 'Both mediums, in text, voice and AI answers'],
  ['Free, no ads', 'Learn every day without paying or being sold to'],
] as const

const CONTENT = [
  ['Lessons from your own textbook', 'Every chapter of the Kerala SCERT syllabus, rewritten as short, clear lessons for your class and medium. No guessing which app topic matches which textbook page.'],
  ['Picture lessons and narrated videos', 'Each lesson comes with hand-made pictures, and from Class 2 a narrated video in Malayalam or English, with short animated clips in selected lessons for ideas that are easier to see than to read.'],
  ['An AI teacher that answers from your lessons', 'Ask a doubt at any hour. Googols answers from the approved lesson first, explains at your level, and shows which lesson it used.'],
  ['Chapter quizzes with explanations', 'Short quizzes at the end of every chapter, marked instantly, with the reason behind each right answer.'],
  ['Progress that families can see', 'Lessons completed, quiz scores, streaks and rewards, visible to the student, the parent and the teacher.'],
] as const

const DIFFERENT = [
  ['Built for Kerala classrooms', 'Googols starts from the Kerala State syllabus and its textbooks, not a national course adapted afterwards. What your child learns here is what the class teacher teaches tomorrow.'],
  ['Malayalam is a first language, not a translation', 'Malayalam-medium students get Malayalam lessons, Malayalam narration and Malayalam answers, with English always one tap away.'],
  ['Honest, grounded AI', 'The AI teacher works from approved lesson text and labels anything that goes beyond it. It never presents AI writing as a textbook quote.'],
  ['Safety decided by parents', 'Students under 18 use the AI teacher only after a parent gives consent, which can be withdrawn at any time. Personal details are blocked from chats.'],
] as const

const AUDIENCES = [
  {
    photo: PHOTO.young, alt: 'A study table with a lesson video playing on a phone, headphones and a slate',
    who: 'For students', title: 'Understand it, then remember it',
    points: ['Lessons for your exact class and medium', 'Narrated videos you can replay as often as you like', 'An AI teacher for doubts, day or night', 'Quizzes, XP, badges and a daily streak'],
    cta: { to: '/register', label: 'Start learning free' },
  },
  {
    photo: PHOTO.family, alt: 'A mother smiling at her child’s learning progress on her phone',
    who: 'For parents', title: 'Stay close to your child’s learning',
    points: ['Link your account with a one-time code', 'Give or withdraw consent for AI features', 'See lessons completed, streaks and rewards', 'No ads, and personal data is never sold'],
    cta: { to: '/parent/link', label: 'Link your child' },
  },
  {
    photo: PHOTO.teacher, alt: 'A teacher reviewing her class progress on a laptop in a staff room',
    who: 'For teachers', title: 'Know where your class needs help',
    points: ['Create a classroom with a six-letter join code', 'Lesson and quiz progress for every student', 'Chapters with the lowest scores highlighted', 'Content that matches the textbook you teach'],
    cta: { to: '/contact', label: 'Bring Googols to your school' },
  },
] as const

const FAQ = [
  ['Is Googols free?', 'Yes. Students can read lessons, watch videos, take quizzes and ask the AI teacher every day for free. Premium adds more AI teacher questions per day.'],
  ['Which classes are available?', 'Classes 1, 2 and 3 of the Kerala SCERT syllabus are live in both Malayalam and English medium. Higher classes are being added one by one, and the NCERT (CBSE) syllabus is coming soon.'],
  ['Can my child learn in Malayalam?', 'Yes. Choose Malayalam or English medium and switch at any time. Lessons, narration and AI answers follow the language you pick.'],
  ['Does the AI teacher make things up?', 'It answers from approved lesson text first and shows the lesson it used. When a question goes beyond the lessons, the answer is clearly labelled as a general explanation.'],
  ['How do parents give consent?', 'The student creates a one-time code on the Family page. The parent signs in with their own account, enters the code and accepts the consent notice.'],
] as const

/** Adds .is-in to [data-reveal] elements as they scroll into view (all at once when IntersectionObserver is missing). */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (typeof IntersectionObserver === 'undefined') { items.forEach(el => el.classList.add('is-in')); return }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 })
    items.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

export function HomePage() {
  const ref = useReveal()
  return (
    <div className="hp-page" ref={ref}>
      <section className="hp-hero">
        <div className="hp-hero-media"><img className="hp-hero-photo" src={PHOTO.hero} alt="A study desk with a tablet lesson and textbooks on the veranda of a Kerala home" fetchPriority="high" width={1536} height={1024} /></div>
        <div className="hp-hero-shade" aria-hidden="true" />
        <div className="hp-float-wrap" aria-hidden="true">
          <div className="hp-float hp-float-a">
            <span className="hp-float-kicker">Now playing</span>
            <strong>Class 3 · EVS · Narrated lesson</strong>
            <span className="hp-progress"><i /></span>
          </div>
          <div className="hp-float hp-float-b">
            <span className="hp-float-kicker">AI teacher</span>
            <strong>Answered from your lesson</strong>
            <span className="hp-dots"><i /><i /><i /></span>
          </div>
          <div className="hp-float hp-float-c" lang="ml"><strong>മലയാളം</strong><span>·</span><strong>English</strong></div>
        </div>
        <div className="site-container hp-hero-inner">
          <p className="hp-kicker hp-in hp-d1">AI learning for Kerala school students</p>
          <h1 className="hp-in hp-d2">Your textbook, explained patiently, in your own language.</h1>
          <p className="hp-hero-lead hp-in hp-d3">
            Googols turns every chapter of the Kerala SCERT syllabus into clear lessons, narrated videos and quizzes, with an AI teacher that answers doubts from those same lessons, in Malayalam or English.
          </p>
          <div className="hp-actions hp-in hp-d4">
            <Link to="/register" className="hp-btn hp-btn-primary">Get Started for Free</Link>
            <a href="#what-you-get" className="hp-btn hp-btn-outline">See what’s inside</a>
          </div>
          <p className="hp-boards hp-in hp-d4"><span className="hp-board-live">Kerala SCERT · live now</span><span className="hp-board-soon">NCERT (CBSE) · coming soon</span></p>
        </div>
      </section>

      <section className="hp-facts" aria-label="Googols at a glance">
        <div className="site-container hp-facts-row">
          {FACTS.map(([big, small], i) => (
            <div key={big} className="hp-fact hp-in" style={{ animationDelay: `${0.9 + i * 0.12}s` }}><strong>{big}</strong><span>{small}</span></div>
          ))}
        </div>
      </section>

      <section className="hp-space" aria-labelledby="hp-space-title">
        <GalaxyStarfield seed={17} />
        <div className="hp-nebula" aria-hidden="true" />
        <div className="hp-space-art" aria-hidden="true">
          <img className="hp-planet hp-saturn" src={SPACE.saturn} alt="" loading="lazy" />
          <img className="hp-planet hp-jupiter" src={SPACE.jupiter} alt="" loading="lazy" />
          <img className="hp-kids hp-kids-moon" src={SPACE.moon} alt="" loading="lazy" />
          <img className="hp-kids hp-kids-stars" src={SPACE.stars} alt="" loading="lazy" />
          <div className="hp-rocket-path"><img className="hp-kids hp-kids-rocket" src={SPACE.rocket} alt="" loading="lazy" /></div>
        </div>
        <div className="site-container hp-space-inner" data-reveal>
          <p className="hp-label">Learning as an adventure</p>
          <h2 id="hp-space-title">Every chapter is a new world to explore</h2>
          <p className="hp-space-lead">Children stay curious when progress feels like a journey. Googols rewards real effort, not screen time, so every lesson finished takes them a little further.</p>
          <div className="hp-rewards">
            {REWARDS.map(([big, small]) => <div key={big}><strong>{big}</strong><span>{small}</span></div>)}
          </div>
          <Link to="/register" className="hp-btn hp-btn-primary">Start the journey free</Link>
        </div>
      </section>

      <section className="hp-section hp-ink">
        <GalaxyStarfield seed={43} shooting={false} network={false} />
        <div className="hp-learn-decor" aria-hidden="true">
          <div className="hp-learn-photo hp-learn-photo-left">
            <img className="hp-learn-photo-portrait" src="/images/home/hp-learn-left.png" alt="" width={549} height={1061} />
            <span><Icon name="book" size={18} /></span>
          </div>
          <div className="hp-learn-photo hp-learn-photo-right">
            <img src="/images/home/hp-learn-right.svg" alt="" width={480} height={360} />
            <span><Icon name="grad" size={18} /></span>
          </div>
          {LEFT_LEARN_ICONS.map(({ name, label }, i) => (
            <div key={label} className={`hp-learn-chip hp-learn-chip-l${i + 1}`} style={{ '--i': i } as CSSProperties}>
              <Icon name={name} size={20} /><span>{label}</span>
            </div>
          ))}
          {RIGHT_LEARN_ICONS.map(({ name, label }, i) => (
            <div key={label} className={`hp-learn-chip hp-learn-chip-r${i + 1}`} style={{ '--i': i + 3 } as CSSProperties}>
              <Icon name={name} size={20} /><span>{label}</span>
            </div>
          ))}
        </div>
        <div className="site-container">
          <header className="hp-head" data-reveal>
            <p className="hp-label">Why Googols is different</p>
            <h2>Made for the way Kerala students actually learn</h2>
            <p>Most learning apps are built for one national course and one language. Googols was built the other way round.</p>
          </header>
          <div className="hp-diff">
            {DIFFERENT.map(([t, d], i) => (
              <article key={t} data-reveal style={{ '--i': i } as CSSProperties}><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="what-you-get" className="hp-section hp-gradient-band">
        <div className="site-container hp-split">
          <div className="hp-split-photo" data-reveal>
            <img src={PHOTO.classroom} alt="A sunlit Kerala classroom with wooden benches and a lesson on the screen" loading="lazy" width={1536} height={1024} />
          </div>
          <div>
            <p className="hp-label">What you get</p>
            <h2>Everything a chapter needs, in one place</h2>
            <ol className="hp-list">
              {CONTENT.map(([t, d], i) => (
                <li key={t} data-reveal style={{ '--i': i } as CSSProperties}><span className="hp-num">{String(i + 1).padStart(2, '0')}</span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hp-section hp-gradient-band">
        <div className="site-container">
          <header className="hp-head" data-reveal>
            <p className="hp-label">Who it’s for</p>
            <h2>One platform for the whole circle around a child</h2>
          </header>
          <div className="hp-people">
            {AUDIENCES.map((a, i) => (
              <article key={a.who} className="hp-person" data-reveal style={{ '--i': i } as CSSProperties}>
                <div className="hp-person-photo"><img src={a.photo} alt={a.alt} loading="lazy" width={1536} height={1024} /></div>
                <div className="hp-person-body">
                  <p className="hp-label">{a.who}</p>
                  <h3>{a.title}</h3>
                  <ul>{a.points.map(p => <li key={p}>{p}</li>)}</ul>
                  <Link to={a.cta.to} className="hp-text-link">{a.cta.label} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-section hp-gradient-band">
        <div className="site-container hp-split hp-split-reverse">
          <div>
            <p className="hp-label">The AI teacher</p>
            <h2>A patient answer for every doubt</h2>
            <p className="hp-body">Students ask the way they would ask a teacher, in Malayalam or English. Googols finds the matching lesson, explains at the right level, and offers an example or a quick check when it helps.</p>
            <dl className="hp-points">
              <div><dt>Answers from the lesson</dt><dd>Grounded in approved lesson text, with the source shown.</dd></div>
              <div><dt>Explains at your level</dt><dd>Step by step for Class 1, more detail as students grow.</dd></div>
              <div><dt>Screened for safety</dt><dd>Personal details are blocked and every answer is checked.</dd></div>
            </dl>
          </div>
          <div className="hp-chat" aria-hidden="true" data-reveal>
            <div className="hp-chat-top"><strong>Googols AI Teacher</strong><span>Maths</span></div>
            <p className="hp-msg hp-msg-me">How do I find the area of a triangle?</p>
            <p className="hp-msg hp-msg-ai">Area = ½ × base × height. Think of it as half of a rectangle. Shall we try the example from your lesson?<small>From your Maths lesson</small></p>
            <p className="hp-msg hp-msg-me" lang="ml">ലളിതമായി പറയൂ</p>
            <p className="hp-msg hp-typing"><i /><i /><i /></p>
            <p className="hp-msg hp-msg-ai" lang="ml">ഒരു ചതുരം കോണോടുകോൺ മുറിച്ചാൽ രണ്ട് ത്രികോണങ്ങൾ കിട്ടും. ഓരോന്നിനും ചതുരത്തിന്റെ പകുതി വിസ്തീർണം.</p>
          </div>
        </div>
      </section>

      <section className="hp-section hp-gradient-band">
        <div className="site-container hp-faq-wrap">
          <header className="hp-head hp-head-left">
            <p className="hp-label">Questions</p>
            <h2>Frequently asked questions</h2>
            <p>Can’t find your answer? <Link to="/contact">Write to us</Link>.</p>
          </header>
          <div className="hp-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-cta">
        <GalaxyStarfield seed={71} network={false} />
        <div className="site-container hp-cta-inner" data-reveal>
          <h2>Give your child a patient teacher for every chapter.</h2>
          <p>Free to start. Choose your class and medium in under a minute.</p>
          <div className="hp-actions hp-actions-center">
            <Link to="/register" className="hp-btn hp-btn-light">Create a free account</Link>
            <Link to="/how-it-works" className="hp-btn hp-btn-outline">How it works</Link>
          </div>
        </div>
      </section>

      <p className="site-container hp-note">Photographs on this page are AI-generated illustrations.</p>
    </div>
  )
}
