import { useState, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { go, useApp } from './store'
export function Link({
  to,
  children,
  kind = 'primary',
}: {
  to: string
  children: ReactNode
  kind?: string
}) {
  return (
    <button className={kind} onClick={() => go(to)}>
      {children}
      <ArrowRight size={17} />
    </button>
  )
}
export function Field({
  label,
  value,
  max,
  min = 0,
  onChange,
}: {
  label: string
  value: number
  max: number
  min?: number
  onChange: (n: number) => void
}) {
  const { t } = useApp()
  const [invalid, error] = useState<string | null>(null)
  return (
    <div className="field">
      <label>
        {label}
        <input
          type="number"
          min={min}
          max={max}
          value={invalid ?? value}
          aria-invalid={invalid !== null}
          onChange={(e) => {
            const v = e.target.value,
              n = Number(v)
            if (!v || n < min || n > max || !Number.isInteger(n)) error(v)
            else {
              error(null)
              onChange(n)
            }
          }}
        />
      </label>
      {invalid !== null && (
        <small role="alert">
          {t(
            'Use whole numbers. Last valid value retained.|पूर्ण संख्या दें। पिछला सही मान लागू है।',
          )}{' '}
          {min}–{max}
        </small>
      )}
      <input
        aria-label={label + ' slider'}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          error(null)
          onChange(+e.target.value)
        }}
      />
    </div>
  )
}
export function Check({
  children,
  value,
  change,
}: {
  children: ReactNode
  value: boolean
  change: (v: boolean) => void
}) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => change(e.target.checked)}
      />
      {children}
    </label>
  )
}
export function Title({ title, sub }: { title: string; sub?: string }) {
  const { t } = useApp()
  return (
    <div>
      <h1>{t(title)}</h1>
      {sub && <p>{t(sub)}</p>}
    </div>
  )
}
export const modes = [
  'My Dashboard|मेरा डैशबोर्ड',
  'Family View|परिवार',
  'Pilot Analytics|पायलट विश्लेषण',
]
export const actions = [
  'Explore cover|बीमा विकल्प देखें',
  'Keep cover on track|बीमा जारी रखें',
  'Prepare my family|परिवार तैयार करें',
]
export const routes = ['runway', 'cover', 'start', 'track', 'practice']
export const stages = [
  'Samjho|समझो',
  'Chuno|चुनो',
  'Judo|जुड़ो',
  'Saath|साथ',
  'Taiyaar|तैयार',
]
