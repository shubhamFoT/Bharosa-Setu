import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import {
  BriefcaseBusiness,
  Bell,
  CalendarClock,
  CheckCircle2,
} from 'lucide-react'
import { useApp, patch, money, go } from '../store'
import { daysLeft, examples, runway, projection, plans } from '../core/model'
import { Field, Link, Check, Title, actions } from '../ui'

export function Dots({ days, used = 0 }: { days: number; used?: number }) {
  const count = Math.min(days, 90)
  return (
    <div className="dots" aria-hidden="true">
      {Array.from({ length: count }, (_, j) => (
        <i key={j} className={j < (count * used) / days ? 'spent' : ''} />
      ))}
    </div>
  )
}
export function Runway() {
  const { a, t, p, index } = useApp(),
    v = a.values,
    [, expense, savings, debt, cover, , years, rate] = v,
    total = projection(expense, years, rate),
    gap = Math.max(0, expense - a.other),
    n = runway(savings, gap),
    days = daysLeft(savings, expense, a.other)
  const [elapsed, move] = useState(0)
  const [invalid, mark] = useState<Record<number, boolean>>({})
  const valid = !Object.values(invalid).some(Boolean) && days !== null
  const day = Math.min(elapsed, days ?? 0)
  const data = Array.from(
    { length: Math.min(Math.ceil(n ?? 5), 24) + 1 },
    (_, month) => ({ month, balance: Math.max(0, savings - month * gap) }),
  )
  return (
    <>
      <Title
        title="Pause My Salary|मेरा वेतन रोकें"
        sub="If your salary stopped, how long could your family manage its essential expenses?|वेतन रुक जाए तो परिवार कितने दिन ज़रूरी खर्च चला सकता है?"
      />
      <div className="two">
        <section>
          <h3>
            {p[0]} · {t(p[1])}
          </h3>
          <small>
            {t(
              'Fictional amounts only · Use whole rupees|केवल काल्पनिक रकम · पूरे रुपये',
            )}
          </small>
          {[
            'Liquid savings (₹)|उपलब्ध बचत (₹)',
            'Monthly essential family expenses (₹)|परिवार का मासिक ज़रूरी खर्च (₹)',
            'Monthly income (optional) (₹)|मासिक आय (वैकल्पिक) (₹)',
            'Other reliable household income / month (optional) (₹)|घर की अन्य नियमित मासिक आय (वैकल्पिक) (₹)',
          ].map((label, i) => {
            const key = [2, 1, 0, -1][i],
              value = key < 0 ? a.other : v[key]
            return (
              <label className="amount" key={label}>
                {t(label)}
                <input
                  type="number"
                  min="0"
                  max="100000000"
                  required={i < 2}
                  defaultValue={value || i < 2 ? value : ''}
                  onChange={(e) => {
                    const num = Number(e.target.value)
                    mark({ ...invalid, [i]: !e.target.validity.valid })
                    if (e.target.validity.valid) {
                      move(0)
                      patch(
                        key < 0
                          ? { other: num }
                          : { values: v.map((x, j) => (j === key ? num : x)) },
                      )
                    }
                  }}
                />
              </label>
            )
          })}
          {!valid && (
            <p role="alert">
              {t(
                'Enter savings and costs. Use whole amounts from 0 to 10,00,00,000.|बचत और खर्च भरें। 0 से 10,00,00,000 तक पूरे रुपये दें।',
              )}
            </p>
          )}
          <button
            className="pink"
            disabled={!valid}
            onClick={() => {
              patch({ paused: true })
              move(0)
            }}
          >
            {t('Pause My Salary|मेरा वेतन रोकें')}
          </button>
          <p>
            {t(
              'Your own income pauses. Only other reliable income offsets costs. Illustrative 30-day month, full days only.|अपनी आय रुकती है। सिर्फ अन्य नियमित आय से खर्च घटता है। उदाहरण में महीना 30 दिन का है। पूरे दिन गिने हैं।',
            )}
          </p>
          <Link kind="text" to="profile">
            {t('Change example|उदाहरण बदलें')}
          </Link>
        </section>
        <section id="calc" aria-live="polite">
          <div className="eyebrow">{t('Savings runway|बचत की अवधि')}</div>
          {valid &&
            days !== null &&
            (n === null ? (
              <h2>
                {t(
                  'No savings needed at these costs|इस खर्च के लिए बचत की ज़रूरत नहीं',
                )}
              </h2>
            ) : (
              <>
                <strong className="days">
                  {days - day} {t('days|दिन')}
                </strong>
                <h3>
                  {money(savings)} ÷ {money(gap)} = {+n.toFixed(3)}{' '}
                  {t('months|महीने')}
                </h3>
                {a.paused && (
                  <>
                    <Dots days={days} used={day} />
                    <small>
                      {days > 90
                        ? t(
                            '90 dots scaled to the full runway|पूरी अवधि के लिए 90 बिंदु',
                          )
                        : t('Each dot is one day|हर बिंदु एक दिन है')}
                    </small>
                    <label>
                      {t('Day|दिन')} {day} ·{' '}
                      {money(Math.max(0, savings - (gap * day) / 30))}{' '}
                      {t('left|शेष')}
                      <input
                        type="range"
                        min={0}
                        max={days}
                        value={day}
                        onChange={(e) => move(+e.target.value)}
                      />
                    </label>
                  </>
                )}
              </>
            ))}
          {a.assist && !a.assessment && (
            <p>
              Setu Assist · {t('Simulated|काल्पनिक')} · {t(examples[index])}
            </p>
          )}
          <div className="buttons">
            <Link to="sample">
              {t('Explore a sample policy|नमूना पॉलिसी देखें')}
            </Link>
            <Link kind="outline" to="practice">
              {t('Family Safety Drill|परिवार सुरक्षा अभ्यास')}
            </Link>
          </div>
        </section>
      </div>
      {valid && (
        <div className="two">
          <section>
            {!index && (
              <section id="salary" className="notice">
                <h3>
                  <BriefcaseBusiness />
                  {t(
                    'First salary invitation · Demo employer|पहली तनख्वाह का निमंत्रण · काल्पनिक कंपनी',
                  )}
                </h3>
                <p>
                  {t(
                    'Your first salary is in. Explore protection privately. Your employer receives no answers.|पहली तनख्वाह मिली है। विकल्प देखें। कंपनी को कोई जवाब नहीं मिलेगा।',
                  )}
                </p>
                <button
                  className="primary"
                  disabled={a.started}
                  onClick={() =>
                    patch({ started: true }, 'Exploration started|खोज शुरू')
                  }
                >
                  {t(
                    a.started
                      ? 'Exploration started|खोज शुरू'
                      : 'Start exploring|खोज शुरू करें',
                  )}
                </button>
              </section>
            )}
            {[
              'Monthly income (₹)|मासिक आय',
              'Essential expenses / month (₹)|मासिक ज़रूरी खर्च',
              'Liquid savings (₹)|उपलब्ध बचत',
              'Liabilities (₹)|बकाया ऋण',
              'Existing life cover (₹)|वर्तमान बीमा',
              'Dependants|आश्रित',
              'Support years|सहायता वर्ष',
              'Expense inflation (%)|महंगाई (%)',
            ].map(
              (l, i) =>
                i >= 3 && (
                  <Field
                    key={i}
                    label={t(l)}
                    min={i === 6 ? 1 : 0}
                    max={
                      [
                        500000, 500000, 10000000, 50000000, 100000000, 20, 50,
                        20,
                      ][i]
                    }
                    value={v[i]}
                    onChange={(num) =>
                      patch({ values: v.map((x, j) => (i === j ? num : x)) })
                    }
                  />
                ),
            )}
          </section>
          <section>
            <small>
              {t(
                'Remaining savings by month · First 24 months at most|महीने अनुसार बचत · अधिकतम 24 महीने',
              )}
            </small>
            <AreaChart
              responsive
              style={{ width: '100%', height: 210 }}
              data={data}
            >
              <CartesianGrid vertical={false} stroke="var(--line)" />
              <XAxis dataKey="month" />
              <YAxis width={69} tickFormatter={(x) => money(x)} />
              <Tooltip formatter={(x) => money(Number(x))} />
              <Area
                dataKey="balance"
                name={t('Balance|शेष')}
                stroke="#007dbb"
                fill="#00a9e0"
                strokeWidth={3}
              />
            </AreaChart>
            {a.assist && !a.assessment && gap > 0 && (
              <p>
                {t(
                  'Setu Assist · Try doubling savings. With unchanged expenses, runway doubles.|सेतु सहायक · समान खर्च पर बचत दोगुनी करने से अवधि दोगुनी होगी।',
                )}
              </p>
            )}
            <details>
              <summary>
                {t('Long-term needs scenario|लंबी अवधि का अनुमान')}
              </summary>
              <p>
                {t(
                  'Sum of 12 × monthly expenses × (1 + inflation)ⁱ for i from 0 to years − 1. No returns. Household spending already includes dependants.|हर साल 12 × खर्च × (1 + महंगाई) की घात वर्ष संख्या, शून्य से शुरू। कोई रिटर्न नहीं। आश्रितों का खर्च शामिल है।',
                )}
              </p>
              {[
                ['Projected expenses|कुल खर्च', total],
                ['Liabilities|ऋण', debt],
                [
                  'Resources · savings + assumed cover|बचत + अनुमानित बीमा',
                  savings + cover,
                ],
                [
                  'Gap · expenses + debt − resources, minimum 0|अंतर · खर्च + ऋण − संसाधन, न्यूनतम 0',
                  Math.max(0, total + debt - savings - cover),
                ],
              ].map(([k, x]) => (
                <div key={k} className="item">
                  {t(String(k))}
                  <b>{money(+x)}</b>
                </div>
              ))}
            </details>
            <p>
              {t(
                'Educational estimates only. No financial advice or guaranteed benefit.|केवल शैक्षिक अनुमान। कोई सलाह या गारंटी नहीं।',
              )}
            </p>
            <button
              className="primary"
              onClick={() => {
                patch({ started: true })
                go('cover')
              }}
            >
              {t('Compare cover|तुलना करें')}
            </button>
          </section>
        </div>
      )}
    </>
  )
}
const glossary = [
  'Sum assured • Stated amount for a covered event|बीमा राशि • तय घटना पर निर्धारित रकम',
  'Premium • Price to maintain insurance|प्रीमियम • बीमा जारी रखने का खर्च',
  'Nominee • Person named in the policy to receive claim proceeds subject to law|नॉमिनी • कानून के अधीन भुगतान के लिए दर्ज व्यक्ति',
  'Policy term • Duration of cover|अवधि • सुरक्षा का समय',
  'Exclusions • Events the contract does not cover|अपवाद • जिन घटनाओं पर भुगतान नहीं होता',
  'Grace period • Additional time under policy terms to pay a due premium|अनुग्रह अवधि • नियमों के अनुसार भुगतान का अतिरिक्त समय',
  'Claim • Request for a policy benefit|क्लेम • लाभ की माँग',
  'Free-look period • Initial window to review and return the policy under its terms|फ्री लुक • शर्तों के अनुसार समीक्षा और वापसी का शुरुआती समय',
]
function Terms({ i }: { i: number }) {
  const { t } = useApp()
  return (
    <>
      <p>
        {t(
          'Illustrative eligibility • Adult, income review. Covered death during term pays the stated sum subject to assessment. No maturity benefit.|उदाहरण • वयस्क, आय की समीक्षा। अवधि में पात्र मृत्यु पर जाँच के बाद तय रकम। अवधि पूरी होने पर भुगतान नहीं।',
        )}
      </p>
      <p>
        {t(
          'Sample exclusion • Uncovered hazardous racing. Medical review • |उदाहरण अपवाद • जोखिम वाली रेस। स्वास्थ्य जाँच • ',
        )}
        {t(
          [
            'Declaration, tests possible|घोषणा, जाँच संभव',
            'Health questionnaire, tests possible|स्वास्थ्य प्रश्न, जाँच संभव',
            'Examination assumed|परीक्षण माना गया',
          ][i],
        )}
      </p>
    </>
  )
}
export function Cover() {
  const { a, t, hi } = useApp(),
    [list, select] = useState([0, 1, 2])
  return (
    <>
      <Title
        title="Chuno · Explore cover|चुनो · बीमा विकल्प"
        sub="Fictional illustrations only. No SBI Life quotes or recommendations.|काल्पनिक उदाहरण। एसबीआई लाइफ की दरें या सुझाव नहीं।"
      />
      <section id="budget">
        <Field
          label={t('Monthly budget (₹)|मासिक बजट')}
          max={5000}
          value={a.budget}
          onChange={(budget) => patch({ budget })}
        />
        <div className="flex gap-4 flex-wrap">
          {plans.map((p, i) => (
            <Check
              key={i}
              value={list.includes(i)}
              change={(v) =>
                select(v ? [...list, i] : list.filter((x) => x !== i))
              }
            >
              {p[+hi]}
            </Check>
          ))}
        </div>
      </section>
      <div className="three">
        {plans.map(
          (p, i) =>
            list.includes(i) && (
              <section key={i}>
                <h3>{p[+hi]}</h3>
                <strong>{money(p[2])}</strong>
                <p>
                  {money(p[3])} / {t('month|माह')} · {p[4]} {t('years|वर्ष')}
                </p>
                <span className={a.budget >= p[3] ? 'pill' : 'warn'}>
                  {t(
                    a.budget >= p[3]
                      ? 'Within budget|बजट में'
                      : 'Over budget|बजट से ज़्यादा',
                  )}
                </span>
                <Terms i={i} />
                <button
                  className="outline"
                  onClick={() => {
                    patch({ plan: i, started: true, compared: true })
                    go('start')
                  }}
                >
                  {t('Explore with Pehla Kavach|पहला कवच देखें')}
                </button>
              </section>
            ),
        )}
      </div>
      <section>
        <h3>{t('Compare options|तुलना करें')}</h3>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {[
                  'Option|विकल्प',
                  'Cover|राशि',
                  'Monthly|मासिक',
                  '% income|% आय',
                  'Years|वर्ष',
                ].map((l) => (
                  <th key={l}>{t(l)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.map(
                (p, i) =>
                  list.includes(i) && (
                    <tr key={i}>
                      <td>{p[+hi]}</td>
                      <td>{money(p[2])}</td>
                      <td>{money(p[3])}</td>
                      <td>
                        {a.values[0]
                          ? ((100 * p[3]) / a.values[0]).toFixed(2) + '%'
                          : '—'}
                      </td>
                      <td>{p[4]}</td>
                    </tr>
                  ),
              )}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h3>{t('Insurance in simple words|सरल शब्दों में बीमा')}</h3>
        {glossary.map((x) => (
          <p key={x}>{t(x)}</p>
        ))}
      </section>
    </>
  )
}
export function Start() {
  const { a, t, hi } = useApp(),
    [consent, agree] = useState(false),
    [issue, allow] = useState(false),
    [lang, language] = useState(hi ? 'हिंदी' : 'English'),
    [time, hour] = useState('10–12'),
    [quiz, answer] = useState(-1)
  const p = plans[a.plan]
  return (
    <>
      <Title
        title="Judo · Pehla Kavach|जुड़ो · पहला कवच"
        sub="Assisted onboarding service. No free insurance, purchase, KYC, payment or underwriting.|सहायता सेवा। मुफ्त बीमा, खरीद, केवाईसी, भुगतान या जोखिम जाँच नहीं।"
      />
      <div className="two">
        <section>
          <h3>{t('1. Review affordability|1. बजट देखें')}</h3>
          <select
            aria-label="Option"
            value={a.plan}
            onChange={(e) => {
              allow(false)
              answer(-1)
              patch({ plan: +e.target.value, started: true, compared: true })
            }}
          >
            {plans.map((p, i) => (
              <option key={i} value={i}>
                {p[+hi]}
              </option>
            ))}
          </select>
          <p>
            {money(p[3])} / {money(a.budget)} ·{' '}
            {t(
              p[3] <= a.budget
                ? 'Within budget|बजट में'
                : 'Above budget|बजट से अधिक',
            )}
          </p>
          <h3>
            {t('2. What keeps cover going?|2. बीमा जारी रखने के लिए क्या ज़रूरी है?')}
          </h3>
          <div className="buttons">
            {[
              'A reminder alone|सिर्फ रिमाइंडर',
              'Paying premiums as required|नियम से प्रीमियम भुगतान',
            ].map((s, i) => (
              <button
                key={i}
                className="outline"
                onClick={() => {
                  answer(i)
                  if (i) patch({}, 'Onboarding quiz passed|प्रश्न सही')
                }}
              >
                {t(s)}
              </button>
            ))}
          </div>
          {quiz >= 0 && (
            <p>
              {t(
                quiz
                  ? 'Correct|सही'
                  : 'A reminder makes no payment. Try again.|रिमाइंडर भुगतान नहीं करता। फिर चुनें।',
              )}
            </p>
          )}
          <h3>
            {t('3. Sample Customer Information Sheet|3. नमूना ग्राहक सूचना पत्र')}
          </h3>
          <p>
            {money(p[2])} · {p[4]} {t('years|वर्ष')} · {money(p[3])}/
            {t('month|माह')}
          </p>
          <Terms i={a.plan} />
        </section>
        <div className="stack">
          <section id="callback">
            <h3>{t('Adviser callback • Optional|सलाहकार कॉल • वैकल्पिक')}</h3>
            {a.callback ? (
              <p>
                {t(
                  'Request recorded • No policy issued by this request|अनुरोध दर्ज • इससे बीमा जारी नहीं हुआ',
                )}{' '}
                · {a.callback}
              </p>
            ) : (
              <>
                <select
                  aria-label="Language"
                  value={lang}
                  onChange={(e) => language(e.target.value)}
                >
                  <option>English</option>
                  <option>हिंदी</option>
                </select>
                <select
                  aria-label="Time"
                  value={time}
                  onChange={(e) => hour(e.target.value)}
                >
                  {['10–12', '14–16', '17–19'].map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <Check value={consent} change={agree}>
                  {t(
                    'I agree to one simulated adviser call about cover at this time (IST).|इस समय एक काल्पनिक कॉल की सहमति है।',
                  )}
                </Check>
                <button
                  className="primary"
                  disabled={!consent}
                  onClick={() =>
                    patch(
                      {
                        callback: lang + ' · ' + time + ' IST',
                        started: true,
                        compared: true,
                      },
                      'Adviser consent recorded|कॉल सहमति दर्ज',
                    )
                  }
                >
                  {t('Request callback|कॉल अनुरोध')}
                </button>
              </>
            )}
          </section>
          <section>
            <h3>{t('Fictional issuance|काल्पनिक जारी प्रक्रिया')}</h3>
            {a.issued ? (
              <p>
                DEMO-••42 · {plans[a.issuedPlan][+hi]} ·{' '}
                {t(
                  'Sample issued separately. Existing cover unchanged.|नमूना जारी। मौजूदा बीमा अपरिवर्तित।',
                )}
              </p>
            ) : (
              <>
                <Check value={issue} change={allow}>
                  {t(
                    'I reviewed the sheet and agree to simulate onboarding only.|सूचना पढ़ी और सिर्फ अभ्यास के लिए सहमत हूँ।',
                  )}
                </Check>
                <button
                  className="primary"
                  disabled={!issue || quiz !== 1}
                  onClick={() =>
                    patch(
                      {
                        issued: true,
                        issuedPlan: a.plan,
                        started: true,
                        compared: true,
                      },
                      'Mock issuance consented|नमूना जारी करने की सहमति',
                    )
                  }
                >
                  {t('Complete simulated onboarding|अभ्यास पूरा करें')}
                </button>
              </>
            )}
          </section>
          <Link to="track">{t(actions[1])}</Link>
        </div>
      </div>
    </>
  )
}
export function Track() {
  const { a, t, index } = useApp()
  return (
    <>
      <Title
        title="Saath · Keep cover on track|साथ · बीमा जारी रखें"
        sub="Time jump • Existing fictional policy BS-••71, independent of your exploration or callback.|समय आगे • मौजूदा काल्पनिक पॉलिसी BS-••71, खोज और कॉल से अलग।"
      />
      <section id="gap">
        <h3>
          <CalendarClock />
          {t(
            index
              ? 'Household payment example · 10 Dec 2026|घर के भुगतान का उदाहरण · 10 दिसम्बर 2026'
              : 'Delayed salary · Today is 10 Dec 2026|वेतन देर से · आज 10 दिसम्बर 2026',
          )}
        </h3>
        <div className="three dates">
          <div>
            {t('Premium due in 5 days|5 दिन में देय')}
            <strong>₹600 · 15 Dec</strong>
          </div>
          <div>
            {t(
              index
                ? 'Household funds expected in 10 days|10 दिन में घर के पैसे आएँगे'
                : 'Salary expected in 10 days|10 दिन में वेतन',
            )}
            <strong>
              {index === 1 ? '₹600' : money(a.values[0])} · 20 Dec
            </strong>
          </div>
          <div>
            {t('Timing gap|अंतर')}
            <strong>{t('5 days late|5 दिन बाद')}</strong>
          </div>
        </div>
        <p>
          {t(
            'A reminder cannot change the due date, fund a premium or guarantee cover. Ask the insurer about your terms. No debit, upgrade or loan.|रिमाइंडर तारीख नहीं बदलता, पैसा या गारंटी नहीं देता। शर्तें बीमाकर्ता से पूछें। कोई डेबिट, अपग्रेड या ऋण नहीं।',
          )}
        </p>
        <div className="buttons">
          <button
            className="primary"
            disabled={a.paid}
            onClick={() =>
              patch(
                { reminder: !a.reminder },
                a.reminder
                  ? 'Reminder cancelled|रिमाइंडर रद्द'
                  : 'Reminder opted in|रिमाइंडर चुना',
              )
            }
          >
            <Bell size={17} />
            {t(
              a.reminder
                ? 'Cancel 14 Dec reminder|14 दिसम्बर रिमाइंडर रद्द'
                : 'Remind me on 14 Dec|14 दिसम्बर याद दिलाएँ',
            )}
          </button>
          <button
            className="outline"
            disabled={a.support}
            onClick={() =>
              patch({ support: true }, 'Support requested|सहायता माँगी')
            }
          >
            {t(
              a.support
                ? 'Simulated support requested|अभ्यास अनुरोध दर्ज'
                : 'Request insurer support|बीमाकर्ता से मदद',
            )}
          </button>
          <button
            className="outline"
            disabled={a.paid}
            onClick={() =>
              patch(
                { paid: true, reminder: false },
                'On-time payment simulated|समय पर भुगतान अभ्यास',
              )
            }
          >
            <CheckCircle2 size={18} />
            {t(
              a.paid
                ? 'Paid in simulation|अभ्यास में भुगतान हुआ'
                : 'Simulate on-time payment|समय पर भुगतान अभ्यास',
            )}
          </button>
        </div>
      </section>
      <section>
        <h3>
          {t('Voluntary review · 12 Nov 2027|स्वैच्छिक समीक्षा · 12 नवम्बर 2027')}
        </h3>
        <p>
          {t(
            'Choose a reason to revisit your estimates. Coverage never changes automatically.|अनुमान के लिए कारण चुनें। बीमा अपने आप नहीं बदलेगा।',
          )}
        </p>
        <div className="buttons">
          {[
            'Annual review|वार्षिक समीक्षा',
            'Salary increase|वेतन वृद्धि',
            'Marriage|विवाह',
            'New dependant|नया आश्रित',
            'Home loan|गृह ऋण',
            'Family change|परिवार में बदलाव',
          ].map((r) => (
            <button
              key={r}
              className={a.review === r ? 'primary' : 'outline'}
              onClick={() => patch({ review: r }, r)}
            >
              {t(r)}
            </button>
          ))}
        </div>
        {a.review && (
          <Link to="runway" kind="text">
            {t('Reassess needs|फिर से आकलन')}
          </Link>
        )}
      </section>
      <Link to="passport">{t(actions[2])}</Link>
    </>
  )
}
