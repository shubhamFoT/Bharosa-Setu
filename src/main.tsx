import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { HashRouter, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import {
  LayoutDashboard,
  UsersRound,
  ChartNoAxesCombined,
  ShieldCheck,
  CalendarClock,
  BookOpenCheck,
  ClipboardCheck,
  LockKeyhole,
  Sparkles,
  RotateCcw,
  PanelLeftClose,
  Globe,
  Moon,
  Sun,
  ChevronDown,
  Menu,
  X,
  UserRound,
  FileHeart,
  HeartHandshake,
} from 'lucide-react'
import { go, reset, set, useApp } from './store'
import { actions, modes } from './ui'
import { Dashboard } from './features/dashboard'
import { Runway, Cover, Start, Track } from './features/protection'
import { Passport, Family } from './features/family'
import { Settings } from './features/settings'
import { Practice, Annual, Invite, Plan, Sample } from './features/drill'
import { Research } from './features/research'
import { Pilot, Discovery } from './features/pilot'
import { jump, Tour } from './tour'
import '@fontsource-variable/plus-jakarta-sans'
import './style.css'
function Brand() {
  return (
    <div className="brand">
      <svg width="42" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M3 10 22 3l19 7v10Q41 33 22 42 3 33 3 20Z" fill="#15296c" />
        <path d="M3 10 22 3v38Q3 33 3 20Z" fill="#007dbb" />
        <path
          d="M5 27Q22 7 39 27M11 30v-7m6 11V19m10 15V19m6 11v-7"
          stroke="white"
          strokeWidth="2.6"
        />
        <circle cx="22" cy="12" r="4" fill="#ff548d" />
      </svg>
      <span>
        Bharosa <b>Setu</b>
      </span>
    </div>
  )
}
export function App() {
  const page = useLocation().pathname.slice(1),
    { a, p, index, t, small, dark, hi, tour } = useApp(),
    [menu, open] = useState(false)
  const family =
      page.startsWith('family') ||
      page === 'help' ||
      page === 'research' ||
      page === 'assessment',
    mode = family ? 1 : page === 'pilot' ? 2 : 0
  const [clock, tick] = useState(0)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.lang = hi ? 'hi' : 'en'
  }, [dark, hi])
  useEffect(() => {
    open(false)
    if (tour < 0) window.scrollTo(0, 0)
    window.speechSynthesis?.cancel()
  }, [page, tour])
  useEffect(() => {
    if (!a.invite) return
    const remaining = a.invite.expires - Date.now()
    if (remaining > 0) {
      const id = setTimeout(
        () => tick((x) => x + 1),
        Math.min(remaining + 10, 2147483647),
      )
      return () => clearTimeout(id)
    }
  }, [a.invite, clock])
  function clear() {
    if (
      confirm(
        t('Clear all demo progress and restore defaults?|सारी प्रगति हटाएँ?'),
      )
    ) {
      reset()
      go('')
      open(false)
    }
  }
  const nav = [
    ['', modes[0], LayoutDashboard],
    ['practice', 'Family Safety Drill|सुरक्षा अभ्यास', ClipboardCheck],
    ['invite', 'Invite family|निमंत्रण', UsersRound],
    ['annual', 'Annual Family Check|वार्षिक जाँच', FileHeart],
    ['plan', 'Document plan|दस्तावेज़ योजना', BookOpenCheck],
    ['runway', actions[0], ShieldCheck],
    ['cover', 'Compare options|तुलना करें', BookOpenCheck],
    ['start', 'Pehla Kavach|पहला कवच', HeartHandshake],
    ['track', actions[1], CalendarClock],
    ['passport', 'Family Passport|परिवार पासपोर्ट', UsersRound],

    ['assist', 'Setu Assist|सेतु सहायक', Sparkles],
    ['privacy', 'Privacy & consent|गोपनीयता', LockKeyhole],
    ['profile', 'Demo profiles|डेमो प्रोफ़ाइल', UserRound],
  ] as const
  const side = (
    <>
      <div className="row">
        <Brand />
        <button
          className="navtoggle"
          aria-label="Toggle sidebar"
          onClick={() => {
            open(false)
            set({ small: !small })
          }}
        >
          {menu ? <X /> : <PanelLeftClose size={19} />}
        </button>
      </div>
      {nav.map(([key, label, Icon], i) => (
        <div key={key}>
          {[1, 5, 10].includes(i) && (
            <div className="group">
              {t(
                (
                  {
                    1: 'Family|परिवार',
                    4: 'Retain|जारी रखें',
                    5: 'Insurance|बीमा',
                    10: 'Tools|सुविधाएँ',
                  } as Record<number, string>
                )[i],
              )}
            </div>
          )}
          <button
            className={page === key ? 'selected' : ''}
            title={t(label)}
            onClick={() => {
              go(key)
              open(false)
            }}
          >
            <Icon size={19} />
            <span>{t(label)}</span>
          </button>
        </div>
      ))}
      <button className="reset" title="Reset Demo" onClick={clear}>
        <RotateCcw size={18} />
        <span>{t('Reset Demo|डेमो रीसेट')}</span>
      </button>
    </>
  )
  const views: Record<string, React.ReactNode> = {
    '': <Dashboard start={() => jump(0)} />,
    annual: <Annual />,
    invite: <Invite />,
    plan: <Plan />,
    sample: <Sample />,
    research: <Research />,
    discovery: <Discovery />,
    quote: <Discovery quote />,
    'family-quote': <Discovery quote family />,
    assessment: <Practice />,
    runway: <Runway />,
    cover: <Cover />,
    start: <Start />,
    track: <Track />,
    passport: <Passport />,
    family: <Family />,
    'family-practice': <Family practice />,
    practice: <Practice />,
    pilot: <Pilot />,
  }
  return (
    <div
      className={[
        'shell',
        small ? 'mini' : '',
        family ? 'parent' : '',
        tour >= 0 ? 'touring' : '',
      ].join(' ')}
    >
      {!family && (
        <>
          <nav className={menu ? 'open' : ''}>{side}</nav>
          {menu && (
            <button
              className="veil"
              aria-label="Close menu"
              onClick={() => open(false)}
            />
          )}
        </>
      )}
      <header>
        <div className="mobilebrand">
          <Brand />
        </div>
        <div className="tabs">
          {[LayoutDashboard, UsersRound, ChartNoAxesCombined].map((Icon, i) => (
            <button
              key={i}
              className={i === mode ? 'active' : ''}
              onClick={() => {
                if (i === 1) set({ hi: a.invite?.hi ?? true })
                else if (family) set({ hi: false })
                go(['', 'family', 'pilot'][i])
              }}
            >
              <Icon size={17} />
              {t(modes[i])}
            </button>
          ))}
        </div>
        <div className="controls">
          <button aria-label="Language" onClick={() => set({ hi: !hi })}>
            <Globe size={18} />
            {hi ? 'English' : 'हिंदी'}
          </button>
          <button aria-label="Dark mode" onClick={() => set({ dark: !dark })}>
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          {!family && (
            <button className="profile" onClick={() => go('profile')}>
              <span className="avatar">{p[0][0]}M</span>
              <span>{p[0]}</span>
              <ChevronDown size={15} />
            </button>
          )}
        </div>
      </header>
      <main key={index + '-' + page}>
        {views[page] ?? <Settings page={page} clear={clear} />}
        <footer>
          {t(
            'Independent competition prototype by Team Hope-Insured. All policies, personal information and transactions are simulated.|टीम होप-इंश्योर्ड का स्वतंत्र प्रतियोगिता नमूना। सभी पॉलिसी, निजी जानकारी और लेनदेन काल्पनिक हैं।',
          )}
          <br />
          SBI Life IdeationX 3.0 · Smart Care concept · Faculty of Technology,
          University of Delhi
        </footer>
      </main>
      {!family && (
        <div className="bottom">
          {[0, 1, 8, 9].map((i, j) => {
            const [key, , Icon] = nav[i]
            return (
              <button
                key={i}
                className={page === key ? 'text' : ''}
                onClick={() => go(key)}
              >
                <Icon size={20} />
                {t(
                  [
                    'Home|होम',
                    'Drill|अभ्यास',
                    'Premium|प्रीमियम',
                    'Prepare|तैयारी',
                  ][j],
                )}
              </button>
            )
          })}
          <button onClick={() => open(true)}>
            <Menu size={20} />
            {t('More|अन्य')}
          </button>
        </div>
      )}
      <Tour page={page} />
    </div>
  )
}
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <HashRouter>
      <App />
    </HashRouter>
  </MotionConfig>,
)
