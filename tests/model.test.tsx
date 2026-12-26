import { it, expect, beforeEach, describe } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import { runway, score, projection, economics, access } from '../src/core/model'
import {
  useStore,
  patch,
  invite,
  respond,
  current,
  answer,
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
const points = () => score(current().ids)
describe('learning', () => {
  it('starts at 65 from 13 checks', () => expect(points()).toBe(65))
  it('rejects wrong answers and hints', () => {
    patch({ step: 2 })
    answer(2)
    answer(-1)
    expect(points()).toBe(65)
    expect(current().helped).toEqual([2])
  })
  it('grants the correct four checks once', () => {
    for (const n of [75, 85]) {
      patch({ step: 2 })
      answer(1)
      expect(points()).toBe(n)
      answer(1)
      expect(points()).toBe(85)
    }
    expect(
      [0, 1, 2, 3, 4].map((i) =>
        score(current().ids.filter((x) => Math.floor(x / 4) === i)),
      ),
    ).toEqual([15, 20, 15, 20, 15])
  })
  it('keeps commercial events outside learning', () => {
    patch({ callback: 'Hindi', reminder: true, paid: true, issued: true })
    invite()
    expect(points()).toBe(65)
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
  expect(economics(useStore.getState().pilot)).toMatchObject({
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
