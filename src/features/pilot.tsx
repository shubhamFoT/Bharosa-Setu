import { useState } from 'react'
import { go, money, patch, useApp, set } from '../store'
import { plans } from '../core/model'
import { Link, Title, Field, Check } from '../ui'
import { begin } from './drill'
export function interval(x: number, n = 100) {
  const z = 1.96,
    p = x / n,
    d = 1 + (z * z) / n,
    m = (p + (z * z) / (2 * n)) / d,
    w = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d
  return [Math.max(0, m - w) * 100, Math.min(1, m + w) * 100]
}
export function metrics([n, c, i, b, k, r, s]: number[]) {
  const diff = i - c,
    lo = interval(s)[0],
    hi = interval(s)[1],
    l = interval(r)[0],
    h = interval(r)[1]
  return {
    delta: (100 * diff) / n,
    relative: c ? (100 * diff) / c : null,
    control: c ? b / c : null,
    treatment: i ? k / i : null,
    extra: diff > 0 ? (k - b) / diff : null,
    ci: [s - r - Math.hypot(s - lo, h - r), s - r + Math.hypot(hi - s, r - l)],
  }
}
export function Discovery({
  quote = false,
  family = false,
}: {
  quote?: boolean
  family?: boolean
}) {
  const { a, t, hi } = useApp(),
    [ok, agree] = useState(false)
  return (
    <>
      <Title
        title="Explore life insurance|जीवन बीमा देखें"
        sub="Experiment A • Fictional terms • No purchase|प्रयोग A • काल्पनिक • खरीद नहीं"
      />
      {!quote && (
        <>
          <div className="buttons">
            <button
              className="outline"
              onClick={() => {
                const assigned =
                  a.assigned < 0
                    ? crypto.getRandomValues(new Uint8Array(1))[0] % 2
                    : a.assigned
                patch({ assigned, arm: assigned })
              }}
            >
              {t(
                a.assigned < 0
                  ? 'Randomly assign demo profile|यादृच्छिक समूह चुनें'
                  : 'Restore assignment|आवंटन वापस देखें',
              )}
            </button>
            {['Standard|सामान्य', 'Optional drill|वैकल्पिक अभ्यास'].map((x, i) => (
              <button
                key={x}
                className={a.arm === i ? 'primary' : 'outline'}
                onClick={() => patch({ arm: i })}
              >
                {t(x)}
              </button>
            ))}
          </div>
          <div className="three">
            {plans.map((p) => (
              <section key={p[0]}>
                <h3>{p[+hi]}</h3>
                <strong>{money(p[2])}</strong>
                {money(p[3])} / {t('month|माह')} · {p[4]} {t('years|वर्ष')}
              </section>
            ))}
          </div>
        </>
      )}
      <section>
        <h3>{t('Optional quote request|वैकल्पिक कोट अनुरोध')}</h3>
        {!a.quote ? (
          <Check value={ok} change={agree}>
            {t(
              'I agree to simulate one quote request. No contact or purchase.|एक काल्पनिक अनुरोध के लिए सहमत हूँ। कोई संपर्क या खरीद नहीं।',
            )}
          </Check>
        ) : (
          <p>{t('Request recorded once|अनुरोध दर्ज हुआ')}</p>
        )}
        <div className="buttons">
          <button
            className="outline"
            disabled={!ok || a.quote}
            onClick={() => patch({ quote: true }, 'Quote requested|कोट अनुरोध')}
          >
            {t('Request quote|कोट माँगें')}
          </button>
          <Link kind="outline" to={family ? 'family' : ''}>
            {t('Exit without purchase|बिना खरीद बाहर जाएँ')}
          </Link>
        </div>
      </section>
      {!quote && a.arm === 1 && (
        <button
          className="primary"
          onClick={() => {
            patch({ acceptedDrill: true, owned: false })
            go('practice')
          }}
        >
          {t('Try the optional Family Safety Drill|परिवार अभ्यास आज़माएँ')}
        </button>
      )}
    </>
  )
}
const labels = [
  'Assigned per arm|प्रति समूह',
  'Standard quotes|सामान्य कोट',
  'Drill arm quotes|अभ्यास समूह कोट',
  'Standard cost ₹|सामान्य खर्च',
  'Drill arm cost ₹|अभ्यास समूह खर्च',
  'Control successes|नियंत्रण सफल',
  'Intervention successes|अभ्यास सफल',
  'Pilot extra cost ₹|अतिरिक्त खर्च',
  'Drill acceptances|स्वीकृति',
  'Quote → application %|आवेदन %',
  'Support cost per call ₹|कॉल खर्च',
  'Control calls|सामान्य कॉल',
  'Drill calls|अभ्यास कॉल',
  'Drill completions|अभ्यास पूरे',
]
export function allocatePairs() {
  const arms = Array.from({ length: 200 }, (_, j) => Number(j >= 100))
  for (let j = arms.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1))
    ;[arms[j], arms[k]] = [arms[k], arms[j]]
  }
  return arms
}
export function Pilot() {
  const [arms, assign] = useState<number[]>([]),
    [pair, select] = useState(1)
  const { t, pilot: v, accounts } = useApp(),
    [n, c, i, , , r, s, k, x, y, u, f, g] = v,
    m = metrics(v)
  const [privacy, p] = useState(false),
    [accessible, h] = useState(false)
  const cost = (v: number | null) => (v === null ? 'N/A' : money(v))
  const bounds = (v: number[]) => v.map((x) => x.toFixed(1)).join(' to ')
  return (
    <>
      <Title
        title="Business decisions|कारोबारी निर्णय"
        sub="Simulation only • No measured results|केवल अनुमान • वास्तविक परिणाम नहीं"
      />
      <div className="two">
        <section>
          <div className="eyebrow">A · {t('ACQUIRE|ACQUIRE · नए ग्राहक')}</div>
          <small>{t('Simulation only|केवल अनुमान')}</small>
          <h2>{t('Do more ask for a quote?|क्या अधिक लोग कोट माँगते हैं?')}</h2>
          <strong>
            {((100 * c) / n).toFixed(1)}% → {((100 * i) / n).toFixed(1)}%
          </strong>
          <span className="pill">
            {m.delta.toFixed(2)} pp ·{' '}
            {m.relative === null
              ? 'N/A'
              : m.relative.toFixed(1) + '% ' + t('relative|सापेक्ष')}
          </span>
          <small>
            95% CI · {bounds(interval(c, n))}% → {bounds(interval(i, n))}%
          </small>
          <p>
            {c} / {n} → {i} / {n} ·{' '}
            {t(
              'Unique quote requests within 7 days / all assigned participants. No sales implied.|7 दिन में कोट माँगने वाले / सभी आवंटित प्रतिभागी। बिक्री नहीं।',
            )}
          </p>
          <p>
            {t('Drill accepted|अभ्यास स्वीकार')} {x}/{n} ·{' '}
            {t('Applications|आवेदन')} {(c * y) / 100} → {(i * y) / 100}
          </p>
          <p>
            {t(
              'Uninsured Gen Z students, first earners and gig workers. Random 1∶1 assignment. Same terms and prices, only intervention sees an optional drill.|बिना बीमा वाले विद्यार्थी, पहली नौकरी और गिग कर्मी। यादृच्छिक 1∶1 बाँट। समान शर्तें और कीमत, केवल एक समूह को अभ्यास प्रस्ताव।',
            )}
          </p>
          <p>
            {t('Drill completions|अभ्यास पूरे')} {v[13]}/{n}
          </p>
          <Link to="discovery">{t('Compare discovery arms|दोनों समूह देखें')}</Link>
        </section>
        <section>
          <div className="eyebrow">
            B · {t('PREPARE|PREPARE · नॉमिनी तैयारी')}
          </div>
          <small>{t('Simulation only|केवल अनुमान')}</small>
          <h2>{t('Can they do it on day 30?|क्या वे दिन 30 पर कर पाएँगे?')}</h2>
          <small>
            {t(
              '200 consenting buyer–parent or nominee pairs · Randomised 1∶1|200 सहमत जोड़े · यादृच्छिक 1∶1',
            )}
          </small>
          <strong>
            {r}% → {s}%
          </strong>
          <span className="pill">
            {s - r} pp · 95% CI {bounds(m.ci)} pp
          </span>
          <p>
            {t(
              'Exploratory • 100 pairs per arm. Same coded policy, baseline, storage instructions and follow-up. Only intervention practises.|प्रारंभिक • 100 जोड़े प्रति समूह। समान प्रति, निर्देश और जाँच। अभ्यास एक समूह में।',
            )}
          </p>
          <p>
            {t(
              'Success requires independent retrieval and practice claim initiation. Track correct number, time, errors and assistance requests. No hints in either test.|सफलता के लिए बिना मदद पॉलिसी खोजना और अभ्यास क्लेम शुरू करना है। सही नंबर, समय, गलतियाँ और मदद अनुरोध गिनें। दोनों परीक्षाओं में संकेत बंद।',
            )}
          </p>
          <small>
            95% CI · {bounds(interval(r))}% → {bounds(interval(s))}%
          </small>
          <div className="buttons">
            {['Control|नियंत्रण', 'Intervention|अभ्यास'].map((l) => (
              <button
                className="outline"
                key={l}
                onClick={() => {
                  begin(true, t(l))
                  go('assessment')
                }}
              >
                {t(l)} · {t('Test|परीक्षा')}
              </button>
            ))}
          </div>
        </section>
      </div>
      <details>
        <summary>
          {t(
            'PREPARE · Simulate random assignment|PREPARE · यादृच्छिक आवंटन अभ्यास',
          )}
        </summary>
        <section>
          <p>
            {t(
              'Baseline for both arms · Store coded policy 6831 in Family folder / Documents. Use the copy to find the policy number and initiate a practice claim on day 30.|दोनों समूह · प्रति 6831 परिवार फोल्डर / दस्तावेज़ में रखें। दिन 30 पर नंबर खोजकर अभ्यास क्लेम शुरू करें।',
            )}
          </p>
          <button className="outline" onClick={() => assign(allocatePairs())}>
            {t('Shuffle 200 fictional pairs|200 काल्पनिक जोड़े बाँटें')}
          </button>
          {arms.length > 0 && (
            <>
              <Field
                label={t('Pair|जोड़ा')}
                value={pair}
                min={1}
                max={200}
                onChange={select}
              />
              {arms[pair - 1] ? (
                <Link to="practice">
                  {t(
                    'Intervention · Family Safety Drill|अभ्यास समूह · परिवार अभ्यास',
                  )}
                </Link>
              ) : (
                t('Control · Baseline only|नियंत्रण · केवल मूल जानकारी')
              )}
            </>
          )}
        </section>
      </details>
      <div className="two">
        <section>
          <h3>{t('Operating costs|संचालन खर्च')}</h3>
          {[
            [
              'Cost per quote|प्रति कोट',
              cost(m.control) + ' → ' + cost(m.treatment),
            ],
            ['Incremental / extra quote|अतिरिक्त कोट', cost(m.extra)],
            [
              'Per extra nominee|अतिरिक्त नॉमिनी',
              cost(s > r ? k / (s - r) : null),
            ],
            ['Support|सहायता', money(f * u) + ' → ' + money(g * u)],
          ].map(([l, x]) => (
            <div className="item" key={l}>
              {t(l)}
              <b>{x}</b>
            </div>
          ))}
        </section>
        <section>
          <h3>{t('Expansion readiness • Proposed|विस्तार • प्रस्ताव')}</h3>
          <p>
            {i > c ? '✓' : '—'} {t('Higher request rate|अधिक अनुरोध')}
            <br />
            {m.control !== null &&
            m.treatment !== null &&
            m.treatment <= m.control
              ? '✓'
              : '—'}{' '}
            {t('No higher cost per quote|प्रति कोट खर्च न बढ़े')}
            <br />
            {s > r ? '✓' : '—'}{' '}
            {t('More independent completions|अधिक स्वतंत्र परिणाम')}
          </p>
          <Check value={privacy} change={p}>
            {t('Assume privacy review passed|गोपनीयता जाँच मानें')}
          </Check>
          <Check value={accessible} change={h}>
            {t('Assume accessibility review passed|सुलभता जाँच मानें')}
          </Check>
          <span className="pill">
            {t(
              privacy &&
                accessible &&
                i > c &&
                m.control !== null &&
                m.treatment !== null &&
                m.treatment <= m.control &&
                s > r
                ? 'Scenario meets proposed criteria only|केवल अनुमान में मानदंड पूरे'
                : 'Further review needed|समीक्षा आवश्यक',
            )}
          </span>
        </section>
      </div>
      <section>
        <h3>{t('Sensitivity • Edit assumptions|अनुमान बदलें')}</h3>
        <div className="three">
          {labels.map((l, j) => (
            <Field
              key={l}
              label={t(l)}
              min={j ? 0 : 1}
              max={
                [
                  10000,
                  n,
                  n,
                  500000,
                  500000,
                  100,
                  100,
                  500000,
                  n,
                  100,
                  1000,
                  500,
                  500,
                  x,
                ][j]
              }
              value={v[j]}
              onChange={(num) => {
                const pilot = [...v]
                pilot[j] = num
                for (const a of [1, 2, 8])
                  pilot[a] = Math.min(pilot[a], pilot[0])
                pilot[13] = Math.min(pilot[13], pilot[8])
                set({ pilot })
              }}
            />
          ))}
        </div>
        <p>
          {t(
            'Extra cost per nominee at ±20% budget|±20% बजट पर प्रति नॉमिनी खर्च',
          )}{' '}
          ·{' '}
          {[0.8, 1, 1.2]
            .map((j) => cost(s > r ? (k * j) / (s - r) : null))
            .join(' / ')}
        </p>
        <p>
          {t(
            'Illustrative B • Retrieval seconds 95 → 70, incorrect attempts 40 → 28, assistance requests 16 → 10, withdrawals 4% → 3%, missing follow-ups 6 → 5. No proof of effectiveness.|उदाहरण B • खोज सेकंड 95 → 70, गलतियाँ 40 → 28, मदद 16 → 10, वापसी 4% → 3%, अनुपस्थित 6 → 5। प्रभाव प्रमाणित नहीं।',
          )}
        </p>
        <small>
          {t(
            'Local demo only • Quotes / accepted invitations / payments|स्थानीय अभ्यास • कोट / अभ्यास / भुगतान',
          )}{' '}
          {accounts.filter((a) => a.quote).length} /{' '}
          {accounts.filter((a) => a.acceptedDrill).length} /{' '}
          {accounts.filter((a) => a.paid).length}
        </small>
      </section>
      <section>
        <h3>{t('Proposed expansion|प्रस्तावित विस्तार')}</h3>
        {t(
          'SBI Life Smart Care · More Indian languages · Branch-supported family practice · Employer onboarding · College awareness programmes · Proposed official WhatsApp delivery|SBI Life Smart Care · अन्य भारतीय भाषाएँ · शाखा में अभ्यास · नौकरी की शुरुआत · कॉलेज जागरूकता · प्रस्तावित आधिकारिक WhatsApp',
        )}
      </section>
      <Link to="research">
        {t('Anonymous parent feedback|गुमनाम प्रतिक्रिया')}
      </Link>
    </>
  )
}
