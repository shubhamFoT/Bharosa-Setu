import { create } from 'zustand'
import { services } from './services/demo'
import { createJSONStorage, persist } from 'zustand/middleware'
import { people, profiles, type Invite } from './core/model'

export function seed(index: number) {
  const [, , , , income, expense, savings, budget, cover] = profiles[index]
  return {
    values: [income, expense, savings, 0, cover, index === 1 ? 0 : 2, 10, 5],
    budget: Number(budget),
    plan: 1,
    owned: false,
    location: -1,
    confirmed: false,
    annual: [] as string[],
    annualDate: '',
    successful: '',
    other: 0,
    paused: false,
    requests: 0,
    cardPractice: false,
    annualReminder: false,
    later: false,
    quote: false,
    arm: 1,
    assigned: -1,
    cardDraft: null as Invite['card'] | null,
    acceptedDrill: false,
    retries: 0,
    hints: 0,
    last: '',
    assisted: false,
    retrieval: 0,
    assessment: false,
    code: '4172',
    actor: '',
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
    events: [] as { title: string; time: string }[],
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
  pilot: [
    1000, 80, 100, 40000, 46000, 45, 55, 50000, 230, 30, 120, 30, 20, 160,
  ],
  actual: ['', ''],
  backup: null,
})
// V1.4 stored only the selected family fixture in actor. Never split free text.
function migrateActor(account: Account): Account {
  const index = people.findIndex((name) => account.actor === name + ' Mishra')
  return index < 0 ? account : { ...account, actor: people[index] }
}

export function upgrade(raw: unknown, version = 0): State {
  const old = raw as State,
    source = old.backup ?? old
  if (version === 14) {
    return {
      ...old,
      accounts: old.accounts.map(migrateActor),
      backup: old.backup && {
        ...old.backup,
        accounts: old.backup.accounts.map(migrateActor),
      },
    }
  }
  return {
    ...defaults(),
    hi: source.hi,
    dark: old.dark,
    index: source.index,
    small: old.small,
    ...(version === 13
      ? { pilot: [...source.pilot.slice(0, 13), 0], actual: source.actual }
      : {}),
    accounts: profiles.map((_, i) => {
      const a = source.accounts[i],
        b = seed(i)
      if (!a) return b
      return {
        ...b,
        ...Object.fromEntries(
          Object.entries(migrateActor(a)).filter(([k]) => k in b),
        ),
        ...(version === 13
          ? {
              annual: a.annual.slice(0, 6),
              annualDate: '',
              assessment: false,
              step: a.assessment ? 0 : a.step,
              sessions: a.sessions,
              start: a.start,
              seconds: a.seconds,
              wrong: a.wrong,
              hint: a.hint,
              helped: a.helped,
            }
          : {}),
        events: a.events
          .filter((e) => e.time !== '12 Nov 2026')
          .map(({ title, time }) => ({ title, time })),
        ...(version !== 13 && {
          step: 0,
          sessions: 0,
          start: 0,
          seconds: 0,
          wrong: false,
          hint: false,
          helped: [],
        }),
      }
    }),
  }
}
export const useStore = create<State>()(
  persist(defaults, {
    name: 'bharosa-v1',
    version: 15,
    migrate: (raw, version) => upgrade(raw, version),
    storage: createJSONStorage(() => services.storage),
  }),
)
export const set = useStore.setState
export function reset() {
  set(defaults())
}
export function patch(changes: Partial<Account>, title = '') {
  set((s) => {
    const a = s.accounts[s.index]
    const events = title
      ? [
          {
            title,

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
        a === b ? { ...a, ...changes, events } : b,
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
  card?: Invite['card'],
) {
  patch(
    {
      confirmed: false,
      later: false,
      ...(current().cardPractice && { step: 0, cardPractice: false }),
      invite: {
        card,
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
