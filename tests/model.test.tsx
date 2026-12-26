import { it, expect, beforeEach, describe } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import { runway, projection, economics, access } from '../src/core/model'
import {
  useStore,
  patch,
  invite,
  respond,
  current,
  upgrade,
  reset,
  set,
} from '../src/store'
import { Check } from '../src/ui'
beforeEach(() => {
  reset()
  Object.defineProperty(crypto, 'randomUUID', {
    configurable: true,
    value: () => '00000001',
  })
})
import { begin, advance, hint, status } from '../src/features/drill'
import { metrics, interval } from '../src/features/pilot'
describe('family drill', () => {
  it('starts before purchase', () => {
    expect(status(current())).toContain('Not started')
    begin()
    expect(current().owned).toBe(false)
  })
  it('tracks retries and assistance separately', () => {
    begin()
    advance(1, false)
    hint()
    expect(current()).toMatchObject({
      retries: 1,
      hints: 1,
      assisted: true,
      step: 1,
    })
  })
  it('prevents duplicate events', () => {
    begin()
    for (let i = 1; i <= 5; i++) {
      advance(i)
      advance(i)
    }
    expect(current().sessions).toBe(1)
  })
  it('disables test hints', () => {
    begin(true)
    hint()
    expect(current().hints).toBe(0)
  })
  it('keeps commercial actions separate', () => {
    patch({ quote: true, paid: true })
    expect(current().step).toBe(0)
  })
  it('migrates legacy data without invented outcomes', () => {
    const old = {
      ...useStore.getState(),
      accounts: [{ ...current(), ids: [1], step: 5, budget: 700 }],
    }
    const a = upgrade(old).accounts[0]
    expect(a.budget).toBe(700)
    expect(a.step).toBe(0)
    expect(a).not.toHaveProperty('ids')
  })
  it('uses all visitors', () =>
    expect(metrics(useStore.getState().pilot)).toMatchObject({
      delta: 2,
      relative: 25,
      control: 500,
      treatment: 460,
      extra: 300,
    }))
  it('handles no conversion', () =>
    expect(metrics([100, 0, 0, 0, 1, 45, 55]).extra).toBeNull())
  it('bounds uncertainty', () => {
    expect(interval(55)[0]).toBeCloseTo(45.24, 1)
    expect(metrics(useStore.getState().pilot).ci[0]).toBeLessThan(0)
  })
})
it('calculates runway without a payout', () =>
  expect(runway(60000, 15000)).toBe(4))
it('handles zero expense and invalid amounts', () => {
  expect(runway(1, 0)).toBeNull()
  expect(runway(-1, 2)).toBeNull()
})
it('starts with year zero prices', () =>
  expect(projection(100, 2, 10)).toBe(2520))
it('requires opt in and honours scope, expiry and revocation', () => {
  invite()
  expect(access(current().invite, 'policy')).toBe(false)
  respond('accepted')
  expect(access(current().invite, 'policy')).toBe(true)
  expect(access(current().invite, 'money')).toBe(false)
  expect(access(current().invite, 'policy', Date.now() + 8 * 86400000)).toBe(
    false,
  )
  respond('revoked')
  respond('accepted')
  expect(access(current().invite, 'policy')).toBe(false)
})
it('remembers settings in localStorage and resets', () => {
  set({ hi: true, dark: true })
  expect(JSON.parse(localStorage.getItem('bharosa-v1')!).state).toMatchObject({
    hi: true,
    dark: true,
  })
  reset()
  expect(useStore.getState()).toMatchObject({ hi: false, dark: false })
})
it('requires affirmative consent', () => {
  let value = false
  render(
    <Check value={false} change={(v) => (value = v)}>
      Allow
    </Check>,
  )
  const box = screen.getByRole('checkbox') as HTMLInputElement
  expect(box.checked).toBe(false)
  fireEvent.click(box)
  expect(value).toBe(true)
})
it('computes percentage points, marginal cost and savings independently', () => {
  expect(economics([200, 45, 55, 50000, 120, 30, 20, 80])).toMatchObject({
    delta: 10,
    extra: 10,
    per: 5000,
    saved: 1200,
  })
})
it.each([45, 35])('avoids a misleading cost at %i percent', (rate) => {
  const result = economics([200, 45, rate, 1000, 20, 10, 15, 50])
  expect(result.per).toBeNull()
  expect(result.saved).toBe(-100)
  expect(result.extra).toBe(rate - 45)
})
