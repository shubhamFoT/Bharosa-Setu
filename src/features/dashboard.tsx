import { motion } from 'framer-motion'
import {
  Play,
  ShieldCheck,
  CalendarClock,
  UsersRound,
  ArrowUpRight,
  ChevronRight,
  Check,
  BookOpen,
  HeartHandshake,
  FileCheck2,
  UserCheck,
  ClipboardCheck,
  Activity,
  CalendarDays,
} from 'lucide-react'
import { useApp, go, money } from '../store'
import { runway, score, groups, checks, access } from '../core/model'
import { Link, actions, stages, routes, Title } from '../ui'
export function Ring() {
  const { a } = useApp(),
    n = score(a.ids)
  return (
    <div className="meter">
      <svg viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="43"
          fill="none"
          stroke="var(--line)"
          strokeWidth="9"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="43"
          stroke="#008abd"
          fill="none"
          strokeLinecap="round"
          strokeWidth="9"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: n / 100 }}
          transition={{ duration: 0.65 }}
        />
      </svg>
      <b>
        {n}
        <small>/100</small>
      </b>
    </div>
  )
}
export function Band() {
  const { t, a } = useApp()
  return (
    <span className="pill">
      {t(
        [
          'Getting started|शुरुआत',
          'Building awareness|समझ बढ़ रही है',
          'Making progress|प्रगति जारी है',
          'Well prepared|अच्छी तैयारी',
          'All learning checks complete|सभी अभ्यास पूरे',
        ][[40, 60, 80, 100, 101].findIndex((x) => score(a.ids) < x)],
      )}
    </span>
  )
}
export function Dashboard({ start }: { start: () => void }) {
  const { a, p, t } = useApp(),
    [income, expense, savings, , cover] = a.values,
    m = runway(savings, expense)
  const done = [
    a.started,
    a.compared,
    !!a.callback || a.issued,
    a.reminder || a.support || a.paid || !!a.review,
    a.sessions > 0,
  ]
  const tasks = [
    'Understand|समझें',
    'Compare|तुलना',
    'Get started|शुरू करें',
    'Stay covered|जारी रखें',
    'Practise a claim|क्लेम अभ्यास',
  ]
  return (
    <>
      <section className="hero" id="intro">
        <div>
          <div className="eyebrow">
            <i />{' '}
            {t('First earner • New Delhi|पहली आय • नई दिल्ली').split(' •')[0]} ·{' '}
            {p[2]}
          </div>
          <h1>
            {t('Namaste|नमस्ते')}, {p[0].split(' ')[0]}!
          </h1>
          <p>
            {t(
              'From the first salary to a financially prepared family.|पहली तनख्वाह से परिवार की आर्थिक तैयारी तक।',
            )}
          </p>
          <button className="pink" onClick={start}>
            <Play size={16} fill="currentColor" />
            {t('Start Guided Demo|गाइडेड डेमो शुरू करें')}
          </button>
        </div>
        <div className="sky" />
        <img alt="" src={import.meta.env.BASE_URL + 'family.png'} />
      </section>
      <div className="row">
        <h2>{t('Your protection journey|आपका बीमा सफ़र')}</h2>
        <button className="text" onClick={() => go('profile')}>
          {money(income)}
          {t(' / month| / माह')} <ChevronRight size={16} />
        </button>
      </div>
      <div className="three summary">
        {[ShieldCheck, CalendarClock, UsersRound].map((Icon, i) => (
          <section key={i} id={['explore', 'retain', 'learning'][i]}>
            <div className="flex items-center gap-3">
              <span className="tile">
                <Icon />
              </span>
              <h3>{t(actions[i])}</h3>
            </div>
            {i === 0 ? (
              <div className="metric">
                <div>
                  <small>{t('Family runway|परिवार का खर्च')}</small>
                  <strong>
                    {m === null ? '—' : +m.toFixed(2)} {t('months|महीने')}
                  </strong>
                  <p>
                    {money(a.budget)} {t('monthly budget|मासिक बजट')}
                  </p>
                </div>
                <svg width="86" height="54" viewBox="0 0 86 54" aria-hidden>
                  {Array.from({ length: 7 }, (_, j) => (
                    <rect
                      key={j}
                      x={j * 12}
                      y={46 - j * 6}
                      width="8"
                      rx="2"
                      height={8 + j * 6}
                      fill={j < (m ?? 0) ? '#1386cc' : '#d6eafe'}
                    />
                  ))}
                </svg>
              </div>
            ) : i === 1 ? (
              <div className="metric">
                <div>
                  <small>
                    {t('Existing policy • Time jump|मौजूदा पॉलिसी • आगे का समय')}
                  </small>
                  <strong>
                    ₹600 <em>{t('/ month|/ माह')}</em>
                  </strong>
                  <span className={a.paid ? 'pill' : 'warn'}>
                    {t(
                      a.paid
                        ? 'Paid in simulation|भुगतान अभ्यास पूरा'
                        : 'Due in 5 days|5 दिन में देय',
                    )}
                  </span>
                </div>
                <div className="date">
                  {t('DEC|दिस')}
                  <b>15</b>
                </div>
              </div>
            ) : (
              <div className="metric">
                <div>
                  <small>{t('Family Readiness Score|परिवार तैयारी स्कोर')}</small>
                  <Band />
                  <button className="text" onClick={() => go('score')}>
                    {t('View breakdown|विवरण देखें')} <ChevronRight size={14} />
                  </button>
                </div>
                <Ring />
              </div>
            )}
            <Link to={['runway', 'track', 'passport'][i]} kind="cardlink">
              {t(
                [
                  'Explore cover|बीमा विकल्प देखें',
                  'Plan premium|प्रीमियम योजना',
                  'Open Family Passport|परिवार पासपोर्ट',
                ][i],
              )}
            </Link>
          </section>
        ))}
      </div>
      <section className="stages">
        <div className="row">
          <h3>{t('Five steps to protection|सुरक्षा के पाँच कदम')}</h3>
          <small>
            {done.filter(Boolean).length}/5 {t('complete|पूरे')}
          </small>
        </div>
        <div className="steps">
          {stages.map((s, i) => (
            <button
              key={s}
              className={
                done[i] ? 'done' : i === done.indexOf(false) ? 'now' : ''
              }
              onClick={() => go(routes[i])}
            >
              <span>{done[i] ? <Check size={18} /> : '0' + (i + 1)}</span>
              <div>
                {t(s)}
                <small>{t(tasks[i])}</small>
              </div>
            </button>
          ))}
        </div>
      </section>
      <div className="two">
        <section>
          <div className="row">
            <h3>
              <UsersRound />
              {t('Family preparedness|परिवार की तैयारी')}
            </h3>
            <button className="text" onClick={() => go('passport')}>
              {t('Manage|प्रबंधन')}
              <ArrowUpRight size={16} />
            </button>
          </div>
          <p>
            Rajesh Mishra · {t('Recorded nominee|दर्ज नॉमिनी')} ·{' '}
            {t(
              access(a.invite, 'policy') && a.invite?.member === 0
                ? 'Connected|जुड़े हैं'
                : 'Policy not shared|पॉलिसी साझा नहीं',
            )}
          </p>
          <Link to="practice" kind="outline">
            {t('Practise a claim|क्लेम अभ्यास')}
          </Link>
        </section>
        <section>
          <h3>
            <CalendarDays />
            {t('Annual protection review|वार्षिक समीक्षा')}
          </h3>
          <p>
            12 Nov 2027 · {money(cover)} {t('existing cover|मौजूदा बीमा')}
          </p>
          <Link to="track" kind="text">
            {t('Review my cover|समीक्षा करें')}
          </Link>
        </section>
      </div>
      <section>
        <h3>
          <Activity />
          {t('Recent activity|हाल की गतिविधि')}
        </h3>
        <History limit={4} />
      </section>
    </>
  )
}
export function History({ limit = 100, points = false }) {
  const { a, t } = useApp()
  return (
    <>
      {a.events.slice(0, limit).map((e, i) => (
        <div key={i} className="item">
          <b>{t(e.title)}</b>
          <small>
            {e.time} {points && ' · ' + e.value + '/100'}
          </small>
        </div>
      ))}
    </>
  )
}
export function Score() {
  const { a, t } = useApp()
  return (
    <>
      <Title
        title="Family Readiness Score|परिवार तैयारी स्कोर"
        sub="Learning only. This score cannot determine underwriting, eligibility, premiums, creditworthiness, claim acceptance or financial adequacy.|सिर्फ सीखने का माप। इससे जोखिम, पात्रता, प्रीमियम, ऋण क्षमता, क्लेम या आर्थिक पर्याप्तता तय नहीं होती।"
      />
      <section className="flex items-center gap-5">
        <Ring />
        <div>
          <Band />
          <p>
            {t('5 points per completed check • Remaining|प्रति जाँच 5 अंक • बाकी')}{' '}
            {100 - score(a.ids)}
          </p>
        </div>
      </section>
      <div className="two">
        {groups.map((g, i) => {
          const Icon = [
            BookOpen,
            UserCheck,
            HeartHandshake,
            FileCheck2,
            ClipboardCheck,
          ][i]
          const n = a.ids.filter((x) => Math.floor(x / 4) === i).length
          return (
            <section key={g}>
              <div className="row">
                <h3>
                  <Icon />
                  {t(g)}
                </h3>
                <b>{n * 5}/20</b>
              </div>
              {checks.slice(i * 4, i * 4 + 4).map((c, j) => (
                <div className="item" key={c}>
                  {t(c)}
                  {a.ids.includes(i * 4 + j) ? <Check color="#16875b" /> : '+5'}
                </div>
              ))}
              {n < 4 && (
                <Link
                  kind="text"
                  to={
                    i === 0
                      ? 'passport'
                      : i === 2 && a.ids.includes(10)
                        ? 'passport'
                        : 'practice'
                  }
                >
                  {t(
                    i === 0
                      ? 'Take quiz|प्रश्न हल करें'
                      : i === 2 && a.ids.includes(10)
                        ? 'Share with family|परिवार से साझा करें'
                        : 'Practise|अभ्यास',
                  )}
                </Link>
              )}
            </section>
          )
        })}
      </div>
      <section>
        <h3>{t('Progress history|प्रगति इतिहास')}</h3>
        <History points />
      </section>
    </>
  )
}
