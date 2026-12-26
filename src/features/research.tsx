import { useState } from 'react'
import { Check, Title } from '../ui'
import { useApp } from '../store'
const fields = [
  'Adult age bracket|आयु वर्ग',
  'Aware of existing cover?|बीमा की जानकारी?',
  'Can locate policy?|पॉलिसी खोज सकते हैं?',
  'Know how to start a claim?|क्लेम शुरू करना जानते हैं?',
  'Willing to participate?|भाग लेना चाहेंगे?',
  'Felt uncomfortable?|असहज लगे?',
  'Preferred language|भाषा',
  'Optional comment • Select a phrase only|वैकल्पिक टिप्पणी चुनें',
]
export function Research() {
  const { t, tour } = useApp(),
    [ok, agree] = useState(false),
    [rows, save] = useState<string[][]>(() =>
      JSON.parse(localStorage.getItem('anonymous13') || '[]'),
    )
  function write(next: string[][]) {
    localStorage.setItem('anonymous13', JSON.stringify(next))
    save(next)
  }
  if (tour >= 0) return <p>Exit demo to record feedback.</p>
  return (
    <section>
      <Title
        title="Anonymous parent feedback|गुमनाम प्रतिक्रिया"
        sub="Adults only. Voluntary local research. No personal or policy details. Separate from demo reset.|केवल वयस्क। स्वैच्छिक स्थानीय शोध। कोई निजी विवरण नहीं। डेमो रीसेट से अलग।"
      />
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (ok) {
            write([
              ...rows,
              Array.from(new FormData(e.currentTarget).values(), String),
            ])
            agree(false)
            e.currentTarget.reset()
          }
        }}
      >
        <Check value={ok} change={agree}>
          {t(
            'I am 18+ and consent to anonymous storage and CSV export.|मैं वयस्क हूँ और गुमनाम संग्रह व निर्यात से सहमत हूँ।',
          )}
        </Check>
        {fields.map((l, i) => (
          <label key={l}>
            {t(l)}
            <select name={String(i)} required={i !== 7}>
              <option value="">—</option>
              {(i === 0
                ? ['18–34', '35–54', '55+']
                : i === 6
                  ? ['Hindi', 'English']
                  : i === 7
                    ? [
                        'More examples|और उदाहरण',
                        'Larger text|बड़े अक्षर',
                        'Clear instructions|स्पष्ट निर्देश',
                      ]
                    : ['Yes|हाँ', 'No|नहीं', 'Unsure|पता नहीं']
              ).map((v) => (
                <option key={v} value={v.split('|')[0]}>
                  {t(v)}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button className="primary" disabled={!ok}>
          {t('Save response|दर्ज करें')}
        </button>
      </form>
      <a
        className="outline"
        download="anonymous.csv"
        href={
          'data:text/csv;charset=utf-8,' +
          encodeURIComponent(
            [fields.map((x) => x.split('|')[0]), ...rows]
              .map((r) => r.join(','))
              .join('\n'),
          )
        }
      >
        CSV · {rows.length}
      </a>
      {rows.map((r, i) => (
        <div className="item" key={i}>
          {r.join(' · ')}
          <button onClick={() => write(rows.filter((_, j) => j !== i))}>
            {t('Delete|हटाएँ')}
          </button>
        </div>
      ))}
    </section>
  )
}
