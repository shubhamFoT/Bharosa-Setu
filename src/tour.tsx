import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react'
import {
  answer,
  defaults,
  begin,
  finish,
  go,
  invite,
  patch,
  reset,
  respond,
  seed,
  set,
  useApp,
  useStore,
} from './store'
const steps = [
  [
    '',
    'intro',
    'Aarav earns ₹30,000. How can he start cover, keep paying and prepare his parents?',
  ],
  ['runway', 'salary', 'His employer invites him to explore privately.'],
  ['runway', 'calc', '₹60,000 ÷ ₹15,000 gives four months without a salary.'],
  ['cover', 'budget', 'Compare three illustrations against ₹800 a month.'],
  [
    'start',
    'callback',
    'Opt in and tap Request callback, or continue without a lead. No policy is issued.',
  ],
  [
    'track',
    'gap',
    'Time jump to existing cover. Salary arrives five days after ₹600 is due.',
  ],
  [
    'track',
    'gap',
    'Choose Remind me on 14 Dec and request support. Neither changes the due date.',
  ],
  [
    'passport',
    'invite',
    'Family learning starts at 65. Invite Papa in Hindi with policy and folder access only.',
  ],
  [
    'family',
    'accept',
    'Switch roles. As Papa, choose whether to accept this sample invitation.',
  ],
  [
    'family',
    '',
    'Papa sees the policy in Hindi. Salary and savings stay private.',
  ],
  [
    'family-practice',
    'task',
    'Use a separate fictional case. This guided run is assisted.',
  ],
  ['family-practice', 'task', 'Papa chooses क्लेम in the service menu.'],
  ['family-practice', 'task', '75 points. Try बैंक विवरण, the wrong document.'],
  [
    'family-practice',
    'task',
    'No points for errors. Setu Assist explains the difference. Choose मृत्यु प्रमाण पत्र.',
  ],
  [
    'family-practice',
    'task',
    '85 points. Review the sample checklist. Real cases vary.',
  ],
  [
    'family-practice',
    'task',
    'Both tasks complete. This practice stays outside the trial.',
  ],
  [
    '',
    'learning',
    'Aarav sees 85. No scores for leads, reminders or invitations.',
  ],
  [
    'pilot',
    'pilot',
    'Separate funnels. Test a +10 percentage point lift among 200 existing pairs.',
  ],
]
export function jump(n: number) {
  const state = useStore.getState()
  if (n < 0 || n >= steps.length) {
    set({ ...state.backup, backup: null, tour: -1 })
    go('')
    return
  }
  set({
    ...defaults(),
    dark: state.dark,
    small: state.small,
    backup: state.backup ?? {
      accounts: state.accounts,
      index: state.index,
      hi: state.hi,
      pilot: state.pilot,
      actual: state.actual,
    },
    accounts: state.accounts.map((_, i) => seed(i)),
    index: 0,
    tour: n,
    hi: (state.backup?.hi ?? state.hi) || (n >= 8 && n <= 15),
  })
  if (n >= 2) patch({ started: true })
  if (n >= 4) patch({ compared: true })
  if (n >= 5 && state.accounts[0].callback)
    patch({ callback: state.accounts[0].callback }, 'Adviser consent simulated')
  if (n >= 7)
    patch(
      {
        reminder: state.accounts[0].reminder,
        support: state.accounts[0].support,
      },
      'Reminder & support simulated',
    )
  if (n >= 8) invite()
  if (n >= 9) respond('accepted')
  if (n >= 10) begin()
  if (n >= 11) patch({ step: 2 })
  if (n >= 12) answer(1)
  if (n >= 13) answer(0)
  if (n >= 14) answer(1)
  if (n >= 15) {
    finish()
    patch({ helped: [2, 3] })
  }
  go(steps[n][0])
}
export function Tour({ page }: { page: string }) {
  const { tour, a, backup } = useApp()
  const blocked = tour === 8 && a.invite?.status !== 'accepted'
  useEffect(() => {
    if (tour < 0) return
    const key = (e: KeyboardEvent) => {
      if (
        ['INPUT', 'SELECT', 'TEXTAREA'].includes(
          (e.target as HTMLElement)?.tagName,
        )
      )
        return
      if (e.key === 'Escape') jump(-1)
      if (e.key === 'ArrowRight' && !blocked) jump(tour + 1)
      if (e.key === 'ArrowLeft' && tour) jump(tour - 1)
    }
    window.addEventListener('keydown', key)
    const el =
      document.getElementById(steps[tour][1]) ?? document.querySelector('main')
    el?.classList.add('highlight')
    if (!steps[tour][1]) window.scrollTo(0, 0)
    else
      el?.scrollIntoView({
        block: el.clientHeight > innerHeight * 0.7 ? 'start' : 'center',
      })
    return () => {
      el?.classList.remove('highlight')
      window.removeEventListener('keydown', key)
    }
  }, [tour, page, blocked])
  if (tour < 0) return null
  const hindi = backup?.hi
  const guideHindi = [
    'आरव ₹30,000 कमाते हैं। बीमा कैसे लें, जारी रखें और परिवार को तैयार करें?',
    'कंपनी ने पहली तनख्वाह पर निमंत्रण दिया।',
    '₹60,000 की बचत चार महीने चलेगी।',
    '₹800 मासिक बजट से विकल्प मिलाएँ।',
    'कॉल के लिए सहमति दें या आगे बढ़ें। इससे पॉलिसी जारी नहीं होगी।',
    'आगे का समय। वेतन प्रीमियम की तारीख से पाँच दिन बाद आएगा।',
    '14 दिसम्बर का रिमाइंडर चुनें और मदद माँगें।',
    '65 अंक। पापा को सिर्फ पॉलिसी और फाइल दिखाएँ।',
    'पापा के रूप में अनुमति पढ़ें और स्वीकार करें।',
    'वेतन और बचत निजी हैं।',
    'अलग उदाहरण। यह मदद वाला अभ्यास है।',
    'क्लेम चुनें।',
    '75 अंक। गलत जवाब बैंक विवरण आज़माएँ।',
    'गलती पर अंक नहीं। मृत्यु प्रमाण पत्र चुनें।',
    '85 अंक। दस्तावेज़ सूची देखें।',
    'दोनों काम पूरे। यह परीक्षा नहीं है।',
    'आरव को 85 अंक दिखते हैं।',
    '200 जोड़े। लक्ष्य 10 प्रतिशत अंक का अंतर।',
  ]
  return (
    <aside className="guide">
      <div>
        <b>
          {hindi ? 'गाइडेड डेमो' : 'Guided Demo'} · {tour + 1} / {steps.length}
        </b>{' '}
        {hindi ? guideHindi[tour] : steps[tour][2]}
      </div>
      <div className="buttons">
        <button
          title="Restart demo"
          aria-label="Restart demo"
          onClick={() => jump(0)}
        >
          <RotateCcw size={17} />
        </button>
        <button
          onClick={() => {
            if (confirm('Reset all demo data?')) {
              reset()
              go('')
            }
          }}
        >
          Reset Demo
        </button>
        <button disabled={!tour} onClick={() => jump(tour - 1)}>
          <ArrowLeft size={16} /> {hindi ? 'पीछे' : 'Previous'}
        </button>
        <button
          className="pink"
          disabled={blocked}
          onClick={() => jump(tour + 1)}
        >
          {tour === steps.length - 1
            ? hindi
              ? 'समाप्त'
              : 'Finish'
            : hindi
              ? 'आगे'
              : 'Next'}{' '}
          <ArrowRight size={16} />
        </button>
        <button
          aria-label="Skip demo"
          title="Skip demo"
          onClick={() => jump(-1)}
        >
          <X size={18} />
        </button>
      </div>
    </aside>
  )
}
