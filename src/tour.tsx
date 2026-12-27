import { useEffect } from 'react'
import {
  defaults,
  go,
  set,
  useStore,
  useApp,
  invite,
  respond,
  patch,
  reset,
} from './store'
import { people } from './core/model'
import { advance, begin } from './features/drill'
const scenes = [
  ['', "You've insured your family. But have you prepared them?"],
  ['', 'Meet Aarav, a fictional Gen Z first earner supporting a household.'],
  ['runway', 'Pause My Salary · Explore a month without earnings.'],
  ['runway', '₹40,000 in savings ÷ ₹20,000 monthly essentials = 2 months.'],
  [
    'runway',
    'Two illustrative 30-day months. Move the day slider to see savings decline.',
  ],
  ['', 'Never Told · No Number · Never Tried. Which step needs practice?'],
  [
    'practice',
    'TRY · A voluntary rehearsal with a fictional family. Next simulates inviting Papa.',
  ],
  [
    'family',
    'As Papa, choose whether to accept in Hindi. You can decline or exit.',
  ],
  ['family-practice', 'Locate जीवन पॉलिसी.pdf in the family folder.'],
  ['family-practice', 'Identify 4172 on the fictional copy.'],
  [
    'family-practice',
    'Guided example after choosing Claims and entering 4172. Select the pink button to start a practice claim.',
  ],
  [
    'hissa',
    'KEEP · Find the reference and document location on the HISSA CARD.',
  ],
  [
    'whatsapp',
    'Proposed official WhatsApp integration · Preview only. Nothing leaves this device.',
  ],
  [
    'annual',
    'REVISIT · Still works? Check access after a move or a phone change.',
  ],
  [
    'pilot',
    'ACQUIRE tests seven-day quote requests. PREPARE tests independent success on day 30. All figures are illustrative.',
  ],
]
export function jump(n: number) {
  const s = useStore.getState()
  if (n < 0 || n >= scenes.length) {
    set({ ...s.backup, backup: null, tour: -1 })
    go('')
    return
  }
  set({
    ...defaults(),
    dark: s.dark,
    backup: s.backup ?? {
      accounts: s.accounts,
      index: s.index,
      hi: s.hi,
      pilot: s.pilot,
      actual: s.actual,
    },
    tour: n,
    hi: n >= 7 && n <= 10,
  })
  if (n >= 7 && n <= 10) invite(0, true, false, false)
  if (n === 4) patch({ paused: true })
  if (n >= 8 && n <= 10) {
    respond('accepted')
    begin(false, people[0], true)
    for (let j = 1; j <= (n === 10 ? 4 : n - 8); j++) advance(j)
  }
  if (n >= 11) patch({ owned: true })
  go(scenes[n][0])
}
export function Tour({ page }: { page: string }) {
  const { tour, a } = useApp(),
    blocked =
      tour >= 7 && tour <= 10 && (a.later || a.invite?.status !== 'accepted')
  useEffect(() => {
    if (tour < 0) return
    const key = (e: KeyboardEvent) => {
      if (['INPUT', 'SELECT'].includes((e.target as HTMLElement).tagName))
        return
      if (e.key === 'Escape') jump(-1)
      if (e.key === 'ArrowRight' && !blocked) jump(tour + 1)
      if (e.key === 'ArrowLeft' && tour) jump(tour - 1)
    }
    window.scrollTo(0, 0)
    if (window.innerWidth < 800) {
      const selector = (
        { 4: '#calc', 5: '.gaps', 12: '.keeper details' } as Record<
          number,
          string
        >
      )[tour]
      if (selector) document.querySelector(selector)?.scrollIntoView()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [tour, blocked, page])
  if (tour < 0) return null
  return (
    <aside className="guide">
      <div>
        <b>Family Safety Drill · {tour + 1} / 15</b>
        {scenes[tour][1]}
      </div>
      <div className="buttons">
        <button onClick={() => jump(0)}>Restart demo</button>
        <button disabled={!tour} onClick={() => jump(tour - 1)}>
          Previous
        </button>
        <button
          className="pink"
          disabled={blocked}
          onClick={() => jump(tour + 1)}
        >
          {tour === 14 ? 'Finish' : 'Next'}
        </button>
        <button onClick={() => jump(-1)}>Skip demo</button>
        <button
          onClick={() => {
            if (confirm('Reset demo?')) {
              reset()
              go('')
            }
          }}
        >
          Reset
        </button>
      </div>
    </aside>
  )
}
