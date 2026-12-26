import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { economics } from '../core/model'
import { useApp, money, set } from '../store'
import { Field, Title } from '../ui'
export function Pilot() {
  const { t, pilot: v, actual, accounts } = useApp()
  const [
    pairs,
    control,
    treatment,
    cost,
    ,
    ,
    ,
    ,
    starts = 300,
    leads = 60,
    due = 160,
    paid = 128,
  ] = v
  const { delta, per, saved, extra, retained } = economics(v)
  const format = (n: number, d: number) =>
    d ? ((100 * n) / d).toFixed(1) + '%' : '—'
  const data = [
    ['Standard|सामान्य', control],
    ['Practice|अभ्यास', treatment],
  ].map(([l, n]) => ({ name: t(String(l)), rate: n }))
  const labels = [
    'Existing pairs (even)|मौजूदा जोड़े (सम)',
    'Control %|नियंत्रण %',
    'Intervention %|अभ्यास %',
    'Programme cost ₹|कार्यक्रम खर्च',
    'Cost per call ₹|प्रति कॉल खर्च',
    'Standard calls / 100|सामान्य कॉल / 100',
    'Practice calls / 100|अभ्यास कॉल / 100',
    'Retention %|बने रहे %',
    'Exploration starts|खोज शुरू',
    'Consented requests|सहमत अनुरोध',
    'Premiums due|देय प्रीमियम',
    'On-time simulations|समय पर अभ्यास',
  ]
  const metrics = [
    'Acquisition • Requests / starts|सहमति / खोज',
    'Retention • On time / due|समय पर / देय',
    'Preparation • Day 30|तैयारी • दिन 30',
  ]
  return (
    <>
      <Title
        title="Pilot Analytics|पायलट विश्लेषण"
        sub="90 days · Delhi & Jaipur · Hypothetical simulation only · No research results|90 दिन · दिल्ली और जयपुर · काल्पनिक अभ्यास · शोध परिणाम नहीं"
      />
      <div className="three">
        {metrics.map((m, i) => (
          <section key={i}>
            <b>{t(m)}</b>
            <strong>
              {
                [
                  format(leads, starts),
                  format(paid, due),
                  (delta >= 0 ? '+' : '') + delta + ' pp',
                ][i]
              }
            </strong>
            <small>
              {
                [
                  leads + ' / ' + starts,
                  due ? paid + ' / ' + due : '—',
                  control + '% → ' + treatment + '%',
                ][i]
              }
            </small>
          </section>
        ))}
      </div>
      <div className="two">
        <section id="pilot">
          <h3>{t('Unaided completion • Both tasks|बिना मदद दोनों काम पूरे')}</h3>
          <p>
            {pairs}{' '}
            {t(
              'existing policyholder–nominee pairs randomised equally|मौजूदा पॉलिसीधारक–नॉमिनी जोड़े यादृच्छिक बराबर समूहों में',
            )}{' '}
            · {pairs / 2} + {pairs / 2}
          </p>
          <span className="pill">
            {t('Proposed target|प्रस्तावित लक्ष्य')} +10 pp
          </span>
          <BarChart
            responsive
            style={{ width: '100%', height: 200 }}
            data={data}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar
              dataKey="rate"
              name="%"
              fill="#007dbb"
              radius={[6, 6, 0, 0]}
              maxBarSize={80}
            />
          </BarChart>
          <p>
            {t(
              'Standard onboarding vs standard plus family practice. Separate from leads, payment scenarios and assisted rehearsals.|सामान्य शुरुआत बनाम परिवार अभ्यास सहित शुरुआत। अनुरोध, भुगतान और मदद वाले अभ्यास से अलग।',
            )}
          </p>
          <h3>{t('Local demo activity|स्थानीय अभ्यास')}</h3>
          <p>
            {t('Consented requests / starts|सहमति / शुरुआत')} ·{' '}
            {accounts.filter((a) => a.callback).length}/
            {accounts.filter((a) => a.started).length}
            <br />
            {t('On-time / due|समय पर / देय')} ·{' '}
            {accounts.filter((a) => a.paid).length}/{accounts.length}
          </p>
        </section>
        <section>
          <h3>{t('Unverified business assumptions|अपुष्ट कारोबारी अनुमान')}</h3>
          {[
            [
              'Additional successful nominees|अतिरिक्त सफल नॉमिनी',
              +extra.toFixed(2),
            ],
            [
              'Cost per additional success|प्रति अतिरिक्त सफलता खर्च',
              per === null ? 'N/A' : money(per),
            ],
            ['Support savings only|सिर्फ सहायता बचत', money(saved)],
            [
              'Retained pairs • intervention|बने रहे जोड़े • अभ्यास',
              retained.toFixed(1),
            ],
          ].map(([l, n]) => (
            <div key={l} className="item">
              {t(String(l))}
              <b>{n}</b>
            </div>
          ))}
          <p>
            {t(
              'Extra = arm size × rate difference. Unit cost = programme cost ÷ positive extra. Call savings = arm size × fewer calls per 100 × call cost ÷ 100. No revenue assumed.|अतिरिक्त = समूह × दर अंतर। प्रति सफलता खर्च = कुल खर्च ÷ सकारात्मक अतिरिक्त। बचत = समूह × बची कॉल दर × कॉल खर्च। आय नहीं मानी।',
            )}
          </p>
          <h3>
            {t('Sensitivity • Programme cost ±20%|संवेदनशीलता • लागत ±20%')}
          </h3>
          <p>
            {[0.8, 1, 1.2]
              .map(
                (k) =>
                  money(cost * k) +
                  ' → ' +
                  (per === null ? 'N/A' : money(per * k)),
              )
              .join(' · ')}
          </p>
        </section>
      </div>
      <section>
        <h3>{t('Adjust simulation|अनुमान बदलें')}</h3>
        <div className="three">
          {labels.map((l, i) => (
            <Field
              key={l}
              label={t(l)}
              value={v[i]}
              max={
                [
                  2000,
                  100,
                  100,
                  5000000,
                  1000,
                  500,
                  500,
                  100,
                  5000,
                  starts,
                  5000,
                  due,
                ][i]
              }
              min={i ? 0 : 2}
              onChange={(n) => {
                const pilot = [...v]
                pilot[i] = i ? n : n + (n % 2)
                pilot[9] = Math.min(pilot[8], pilot[9])
                pilot[11] = Math.min(pilot[10], pilot[11])
                set({ pilot })
              }}
            />
          ))}
        </div>
      </section>
      <section>
        <h3>
          {t(
            'Illustrative diagnostics • Fixed assumptions|उदाहरण संकेत • तय अनुमान',
          )}
        </h3>
        {[
          'Readiness bands low to high|तैयारी स्तर कम से अधिक',
          'Family invitation acceptance|निमंत्रण स्वीकृति',
          'Rehearsal completion|अभ्यास पूरा',
          'Hindi / English|हिंदी / अंग्रेज़ी',
          'Errors • Receipt / billing menu|गलती • रसीद / भुगतान मेनू',
          'Drop-off • Samjho → Taiyaar|हर चरण पर छूटे',
          'Privacy incidents|गोपनीयता घटनाएँ',
        ].map((l, i) => (
          <div key={l} className="item">
            {t(l)}
            <b>
              {
                [
                  '5 / 20 / 40 / 30 / 5%',
                  '78%',
                  '68%',
                  '70 / 30%',
                  '24 / 15%',
                  '8 / 12 / 20 / 15 / 10%',
                  '0',
                ][i]
              }
            </b>
          </div>
        ))}
      </section>
      <section>
        <h3>
          {t(
            'Measured results • Manual entry only|वास्तविक परिणाम • स्वयं दर्ज करें',
          )}
        </h3>
        {[
          'Requests|अनुरोध',
          'On time|समय पर',
          'Control|नियंत्रण',
          'Intervention|अभ्यास',
        ].map((l, i) => (
          <label key={l}>
            {t(l)} %
            <input
              type="number"
              placeholder="—"
              value={actual[i] ?? ''}
              onChange={(e) => {
                const next = [...actual]
                if (+e.target.value >= 0 && +e.target.value <= 100) {
                  next[i] = e.target.value
                  set({ actual: next })
                }
              }}
            />
          </label>
        ))}
      </section>
    </>
  )
}
