import { create } from 'zustand'
import { services } from './services/demo'
import { createJSONStorage, persist } from 'zustand/middleware'
import { profiles, initial, score, type Invite } from './core/model'

export function seed(index: number) {
  const [, , , , income, expense, savings, budget, cover] = profiles[index]
  return {
    values: [income, expense, savings, 0, cover, 2, 10, 5],
    budget: Number(budget),
    plan: 1,
    ids: [...initial],
    invite: null as Invite | null,
    compared: false,
    started: false,
    reminder: false,
    support: false,
    paid: false,
    assist: true,
    issuedPlan: 1,
    issued: false,
    callback: '',
    review: '',
    sessions: 0,
    step: 0,
    start: 0,
    seconds: 0,
    helped: [] as number[],
    wrong: false,
    hint: false,
    events: [
      {
        title: 'Family review completed|परिवार की समीक्षा पूरी',
        value: score(initial),
        time: '12 Nov 2026',
      },
    ],
  }
}
export type Account = ReturnType<typeof seed>
type State = {
  index: number
  accounts: Account[]
  hi: boolean
  dark: boolean
  small: boolean
  tour: number
  pilot: number[]
  actual: string[]
  backup: {
    accounts: Account[]
    index: number
    hi: boolean
    pilot: number[]
    actual: string[]
  } | null
}
export const defaults = (): State => ({
  index: 0,
  accounts: profiles.map((_, i) => seed(i)),
  hi: false,
  dark: false,
  small: false,
  tour: -1,
  pilot: [200, 45, 55, 50000, 120, 30, 20, 80, 300, 60, 160, 128],
  actual: ['', ''],
  backup: null,
})
export const useStore = create<State>()(
  persist(defaults, {
    name: 'bharosa-v1',
    storage: createJSONStorage(() => services.storage),
  }),
)
export const set = useStore.setState
export function reset() {
  set(defaults())
}
export function patch(
  changes: Partial<Account>,
  title = '',
  awards: number[] = [],
) {
  set((s) => {
    const a = s.accounts[s.index],
      ids = [...new Set([...a.ids, ...awards])]
    const events = title
      ? [
          {
            title,
            value: score(ids),
            time: new Date().toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            }),
          },
          ...a.events,
        ]
      : a.events
    return {
      accounts: s.accounts.map((b) =>
        a === b ? { ...a, ...changes, ids, events } : b,
      ),
    }
  })
}
export function current() {
  const s = useStore.getState()
  return s.accounts[s.index]
}
export function invite(
  member = 0,
  hi = true,
  policy = true,
  docs = true,
  money = false,
  days = 7,
) {
  patch(
    {
      invite: {
        member,
        hi,
        policy,
        docs,
        money,
        status: 'pending',
        token: services.invitationToken(),
        expires: Date.now() + days * 86400000,
      },
    },
    'Invitation created|निमंत्रण बना',
  )
}
export function respond(status: 'accepted' | 'revoked') {
  const i = current().invite
  if (
    i &&
    i.status !== 'revoked' &&
    (status === 'revoked' || (i.status === 'pending' && i.expires > Date.now()))
  )
    patch(
      { invite: { ...i, status } },
      status === 'accepted'
        ? 'Family opted in|परिवार की सहमति मिली'
        : 'Sharing revoked|साझा करना बंद',
    )
}
export function begin() {
  patch({ step: 1, start: Date.now(), wrong: false, hint: false, helped: [] })
}
export function answer(choice: number) {
  const { step, helped } = current()
  if (step !== 2 && step !== 3) return
  if (choice !== 1) {
    patch({
      wrong: choice >= 0,
      hint: choice < 0,
      helped: [...new Set([...helped, step])],
    })
    return
  }
  patch(
    { step: step + 1, wrong: false, hint: false },
    step === 2
      ? 'Claims section found|क्लेम अनुभाग मिला'
      : 'Death certificate identified|मृत्यु प्रमाण पत्र पहचाना',
    step === 2 ? [15, 17] : [10, 18],
  )
}
export function finish() {
  const { step, sessions, start } = current()
  if (step === 4)
    patch(
      {
        step: 5,
        sessions: sessions + 1,
        seconds: Math.round((Date.now() - start) / 1000),
      },
      'Practice completed|अभ्यास पूरा',
    )
}
export function useApp() {
  const s = useStore(),
    a = s.accounts[s.index]
  const hi = s.hi
  return {
    ...s,
    a,
    p: profiles[s.index],
    t: (v: string) => v.split('|')[+hi] || v.split('|')[0],
  }
}
export const money = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
export const go = (page: string) => {
  window.location.hash = '/' + page
}
