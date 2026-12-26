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
import { advance, begin } from './features/drill'
const scenes = [
  [
    '',
    'Meet Aarav, a first earner. Could Papa find the policy and start a claim alone?',
  ],
  ['practice', 'A voluntary drill, like a fire drill. No policy needed.'],
  ['sample', 'Find the fictional reference 4172.'],
  ['invite', 'Next simulates inviting Papa to practise only.'],
  ['family', 'As Papa, opt in in Hindi. Decline or pause anytime.'],
  ['family-practice', 'Locate जीवन पॉलिसी.pdf in the family folder.'],
  ['family-practice', 'Identify 4172 on the sample copy.'],
  ['family-practice', 'Choose क्लेम from the service menu.'],
  ['family-practice', 'Enter 4172. This guided walkthrough is assisted.'],
  ['family-practice', 'Start a practice claim. Nothing is submitted.'],
  [
    'family-practice',
    'Review the actual steps. Guided outcomes are excluded from research.',
  ],
  ['quote', 'A quote is optional. Exiting is equally easy.'],
  [
    'plan',
    'After purchase, agree on storage and invite Papa to confirm retrieval.',
  ],
  ['annual', 'Each year check access, changes and whether to repeat.'],
  [
    'pilot',
    'A compares seven-day quote rates. B tests independent retrieval and claim initiation on day 30.',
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
    hi: n >= 4 && n <= 10,
  })
  if (n >= 4) invite(0, true, false, false)
  if (n >= 5) {
    respond('accepted')
    begin(false, 'Rajesh Mishra', true)
    for (let j = 1; j <= Math.min(5, n - 5); j++) advance(j)
  }
  if (n >= 12) patch({ owned: true })
  go(scenes[n][0])
}
export function Tour({ page }: { page: string }) {
  const { tour, a } = useApp(),
    blocked = tour === 4 && a.invite?.status !== 'accepted'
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
