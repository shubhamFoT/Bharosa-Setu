import { useState } from 'react'
import { FileText, CheckCircle2, Lightbulb } from 'lucide-react'
import { patch, useApp, go, current, invite, set, type Account } from '../store'
import { Link, Title, Check } from '../ui'
import { services } from '../services/demo'
import { people } from '../core/model'
export function status(a: Account) {
  if (a.step > 0 && a.step < 6) return 'In progress|जारी है'
  if (
    a.annual[6] === 'No' ||
    a.annual[0] === 'No' ||
    a.annual.slice(1, 6).includes('Yes') ||
    (a.last && Date.now() - Date.parse(a.annualDate || a.last) > 365 * 86400000)
  )
    return 'Annual review suggested|वार्षिक जाँच सुझाई गई'
  return !a.last
    ? 'Not started|शुरू नहीं हुआ'
    : a.assisted
      ? 'Completed with assistance|मदद से पूरा'
      : 'Completed independently|स्वतंत्र रूप से पूरा'
}
export function begin(
  test = false,
  actor = 'Self',
  guided = false,
  cardPractice = false,
) {
  patch({
    step: 1,
    actor,
    start: Date.now(),
    assessment: test,
    cardPractice,
    requests: 0,
    code: test ? '6831' : cardPractice ? '1234' : '4172',
    assisted: guided,
    hints: 0,
    retries: 0,
    retrieval: 0,
    hint: false,
    wrong: false,
  })
}
export function advance(step: number, right = true) {
  const a = current()
  if (step !== a.step || step < 1 || step > 5) return
  if (!right) {
    patch({ wrong: true, retries: a.retries + 1 })
    return
  }
  const seconds = Math.ceil((Date.now() - a.start) / 1000)
  patch(
    {
      step: step + 1,
      wrong: false,
      hint: false,
      ...(step === 1 ? { retrieval: seconds } : {}),
      ...(step === 5
        ? { last: new Date().toISOString(), seconds, sessions: a.sessions + 1 }
        : {}),
    },
    step === 5 ? 'Practice completed|अभ्यास पूरा' : '',
  )
}
export function hint() {
  const a = current()
  if (!a.assessment && a.step > 0 && a.step < 5)
    patch({ hint: true, hints: a.hints + 1, assisted: true })
}
function Copy({ code }: { code: string }) {
  const { t } = useApp()
  return (
    <div className="copy">
      <h3>
        <FileText /> {code === '1234' ? 'SBI Life' : 'Sample Life'} ·{' '}
        {t('Practice copy|अभ्यास प्रति')}
      </h3>
      <small>{t('Reference number|संदर्भ संख्या')}</small>
      <strong>{code}</strong>
      {t('Fictional insured · Nisha Verma|काल्पनिक बीमित · निशा वर्मा')}
    </div>
  )
}
export function Sample() {
  const { t } = useApp()
  return (
    <section className="drill">
      <Title
        title="Explore a sample policy|नमूना पॉलिसी देखें"
        sub="The reference helps the insurer find the right file. No purchase needed.|संदर्भ से सही फाइल मिलती है। खरीद ज़रूरी नहीं।"
      />
      <Copy code="4172" />
      <div className="buttons">
        <Link to="practice">{t('Start practice|अभ्यास शुरू करें')}</Link>
        <Link kind="outline" to="invite">
          {t('Invite Papa|पापा को बुलाएँ')}
        </Link>
      </div>
    </section>
  )
}
export function Invite() {
  const { t, a } = useApp(),
    [member, choose] = useState(0),
    [hi, lang] = useState(true)
  return (
    <section className="drill">
      <Title
        title="Invite a family member|परिवार को बुलाएँ"
        sub="A private, voluntary rehearsal. This device only. No messages sent.|इसी डिवाइस पर वैकल्पिक अभ्यास। कोई संदेश नहीं।"
      />
      <select
        aria-label="Parent"
        value={member}
        onChange={(e) => choose(+e.target.value)}
      >
        {people.map((p, i) => (
          <option key={p} value={i}>
            {p}
          </option>
        ))}
      </select>
      <select
        aria-label="Language choice"
        value={+hi}
        onChange={(e) => lang(!!+e.target.value)}
      >
        <option value={1}>हिंदी</option>
        <option value={0}>English</option>
      </select>
      <div className="copy">
        {t(
          a.owned
            ? 'Share the fictional policy and location plan for seven days.|सात दिन के लिए पॉलिसी और स्थान साझा करें।'
            : 'Sample drill only • No household details • Seven days|केवल अभ्यास • कोई निजी जानकारी नहीं • सात दिन',
        )}
      </div>
      <button
        className="primary"
        onClick={() => {
          invite(member, hi, a.owned, a.owned)
          set({ hi })
          go('family')
        }}
      >
        {t('Invite & switch roles|बुलाएँ और भूमिका बदलें')}
      </button>
      <p>
        {t(
          'Replaces any earlier invitation. Revoke in Privacy & consent.|पुराना निमंत्रण हटेगा। अनुमति गोपनीयता में वापस लें।',
        )}
      </p>
    </section>
  )
}
export function Practice({ family = false }: { family?: boolean }) {
  const { a, t, tour } = useApp(),
    s = !family && a.cardPractice ? 0 : a.step,
    [entry, input] = useState(''),
    home = family ? 'family' : '',
    actor = family ? people[a.invite!.member] : 'Self'
  const tasks = [
    'Find the sample policy|नमूना पॉलिसी खोजें',
    'Identify its reference|संदर्भ संख्या पहचानें',
    'Find the claims section|क्लेम अनुभाग खोजें',
    'Enter the fictional reference|काल्पनिक संदर्भ भरें',
    'Start the practice claim|अभ्यास क्लेम शुरू करें',
  ]
  const exit = (
    <button
      className="outline"
      onClick={() => {
        if (a.assessment || s < 6)
          patch({ step: 0, assessment: false, cardPractice: false })
        go(home)
      }}
    >
      {t('Stop & exit|रुकें और बाहर जाएँ')}
    </button>
  )
  if (family && a.invite?.card && !a.cardPractice)
    return <Link to="family">HISSA CARD</Link>
  if (!s || (family && actor !== a.actor))
    return (
      <section className="drill">
        <div className="eyebrow">
          BHAROSA SETU · {t('Practice only|केवल अभ्यास')}
        </div>
        <h1>{t('Family Safety Drill|परिवार सुरक्षा अभ्यास')}</h1>
        <p>
          {t(
            'Like a fire drill, use a fictional file to practise the first steps together. No insurance needed. Stop whenever you like.|फायर ड्रिल की तरह काल्पनिक फाइल से साथ अभ्यास करें। बीमा ज़रूरी नहीं। कभी भी रुकें।',
          )}
        </p>
        {!family && (
          <div className="buttons">
            <Link to="runway">{t('Pause My Salary|मेरा वेतन रोकें')}</Link>
            <Link to="sample">
              {t('Explore a sample policy|नमूना पॉलिसी देखें')}
            </Link>
            <Link to="invite">{t('Invite family|परिवार को बुलाएँ')}</Link>
          </div>
        )}
        {tasks.map((v, i) => (
          <div key={v} className="item">
            <b>
              0{i + 1}　{t(v)}
            </b>
          </div>
        ))}
        <div className="buttons">
          <button
            className="pink"
            onClick={() =>
              begin(false, actor, tour >= 0, family && !!a.invite?.card)
            }
          >
            {t('Begin drill|अभ्यास शुरू करें')}
          </button>
          {family && s > 0 && s < 6 && (
            <button className="outline" onClick={() => go('family')}>
              {t('Pause|विराम')}
            </button>
          )}
          {exit}
        </div>
      </section>
    )
  const choices = [
    [
      'Premium receipt|रसीद',
      'Life policy.pdf|जीवन पॉलिसी.pdf',
      'Address form|पता फॉर्म',
    ],
    [String(+a.code + 11), a.code, String(+a.code - 7)],
    ['Payments|भुगतान', 'Claims|क्लेम', 'Profile|प्रोफ़ाइल'],
  ]
  return (
    <section className="drill">
      <div className="row">
        <span className="pill">
          {t(
            a.assessment
              ? 'Day 30 • Independent test|दिन 30 • स्वतंत्र परीक्षा'
              : 'Practice only • No submission|केवल अभ्यास • कोई आवेदन नहीं',
          )}
        </span>
        <b>{Math.min(s, 5)} / 5</b>
      </div>
      {s < 6 ? (
        <>
          <progress value={s - 1} max={5} />
          <h2>{t(tasks[s - 1])}</h2>
          {a.assessment && s === 1 && (
            <div className="copy">
              {t(
                'Coded study copy • Stored in Family folder. Locate it and start a practice claim without help.|अध्ययन प्रति परिवार फोल्डर में है। बिना मदद खोजें और अभ्यास क्लेम शुरू करें।',
              )}
            </div>
          )}
          {s === 1 && (
            <p>
              {t(
                a.cardPractice
                  ? places[a.invite?.card?.location ?? 0]
                  : 'Family folder / Documents|परिवार फोल्डर / दस्तावेज़',
              )}
            </p>
          )}
          {s === 2 && <Copy code={a.code} />}
          {s === 3 && <p>{t('Service menu|सेवाएँ')}</p>}
          {s <= 3 &&
            choices[s - 1]
              .map(
                (_, i) =>
                  choices[s - 1][
                    (i + (a.assessment ? Number(a.code[s - 1]) : 0)) % 3
                  ],
              )
              .map((v) => (
                <button
                  key={v}
                  className="choice"
                  onClick={() => advance(s, v === choices[s - 1][1])}
                >
                  <FileText />
                  {t(v)}
                </button>
              ))}
          {s === 4 && (
            <form
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault()
                advance(4, entry === a.code)
                input('')
              }}
            >
              <label>
                {t('Four digits from the sample only|केवल नमूने के चार अंक')}
                <input
                  type="text"
                  aria-label="Reference"
                  autoComplete="off"
                  inputMode="numeric"
                  maxLength={4}
                  value={entry}
                  onChange={(e) => input(e.target.value.replace(/\D/g, ''))}
                />
              </label>
              <button className="primary" disabled={entry.length !== 4}>
                {t('Check reference|संदर्भ जाँचें')}
              </button>
            </form>
          )}
          {s === 5 && (
            <>
              <Copy code={a.code} />
              <p>
                {t(
                  'No real documents or claim will be sent.|असली दस्तावेज़ या क्लेम नहीं भेजे जाएँगे।',
                )}
              </p>
              <button className="pink" onClick={() => advance(5)}>
                {t('Start practice claim|अभ्यास क्लेम शुरू करें')}
              </button>
            </>
          )}
          {a.assessment && (
            <button
              className="outline"
              onClick={() => patch({ requests: a.requests + 1 })}
            >
              {t(
                'Log assistance request · help disabled|सहायता अनुरोध दर्ज करें · मदद बंद',
              )}{' '}
              ({a.requests})
            </button>
          )}
          {a.wrong && <p role="alert">{t('Try again|फिर प्रयास करें')}</p>}
          {a.hint && !a.assessment && (
            <p className="notice">
              Setu Assist · {t('Local rule|स्थानीय नियम')} ·{' '}
              {t(services.assistant.suggest(s))}
              {s === 4 && a.code}
            </p>
          )}
          <div className="buttons">
            {!a.assessment && a.assist && a.wrong && s < 5 && (
              <button className="text" onClick={hint}>
                <Lightbulb size={18} />
                {t('Hint|संकेत')}
              </button>
            )}
            {family && s > 0 && s < 6 && (
              <button className="outline" onClick={() => go('family')}>
                {t('Pause|विराम')}
              </button>
            )}
            {exit}
          </div>
        </>
      ) : (
        <>
          <h2>
            <CheckCircle2 color="#16875b" />
            {t(
              a.assisted
                ? 'Completed with assistance|मदद से पूरा'
                : 'Completed independently|स्वतंत्र रूप से पूरा',
            )}
          </h2>
          {[
            'Policy located|पॉलिसी मिली',
            'Correct reference identified|सही संदर्भ पहचाना',
            'Claims section located|क्लेम अनुभाग मिला',
            'Practice claim started|अभ्यास क्लेम शुरू',
          ].map((x) => (
            <div className="item" key={x}>
              {t(x)}
              <CheckCircle2 color="#16875b" size={20} />
            </div>
          ))}
          <p>
            {a.actor} · {new Date(a.last).toLocaleDateString('en-IN')} ·{' '}
            {a.seconds}s<br />
            {t('Hints|संकेत')} {a.hints} · {t('Assistance requests|मदद अनुरोध')}{' '}
            {a.requests} · {t('Retries|प्रयास')} {a.retries} ·{' '}
            {t('Retrieval|खोज')} {a.retrieval}s
          </p>
          <small>
            {t(
              'Practice does not guarantee a real claim outcome.|अभ्यास असली क्लेम की गारंटी नहीं है।',
            )}
          </small>
          <div className="buttons">
            {!a.owned && !a.cardPractice && !a.assessment && (
              <Link kind="outline" to={family ? 'family-quote' : 'quote'}>
                {t('Optional quote|वैकल्पिक कोट')}
              </Link>
            )}
            {family && s > 0 && s < 6 && (
              <button className="outline" onClick={() => go('family')}>
                {t('Pause|विराम')}
              </button>
            )}
            {exit}
          </div>
          {!a.assessment && (
            <button
              className="text"
              onClick={() =>
                begin(false, actor, tour >= 0, family && !!a.invite?.card)
              }
            >
              {t('Repeat drill|फिर अभ्यास करें')}
            </button>
          )}
        </>
      )}
    </section>
  )
}
export const places = [
  'Designated family folder|परिवार की फाइल',
  'Secure digital location|सुरक्षित डिजिटल स्थान',
  'Insurer document service|बीमाकर्ता दस्तावेज़ सेवा',
]
export function Plan({ parent = false }: { parent?: boolean }) {
  const { a, t } = useApp()
  return (
    <section className="drill">
      <Title
        title="Where will we keep a copy?|प्रति कहाँ रखें?"
        sub="Simulated issued policy • Never share logins or upload files. Live access would require authenticated insurer integration.|काल्पनिक पॉलिसी • लॉगिन साझा या फाइल अपलोड न करें। असली सेवा में सत्यापन ज़रूरी है।"
      />
      {parent ? (
        <>
          {a.location >= 0 && (
            <>
              <div className="copy">{t(places[a.location])} · BS-••71</div>
              <button
                disabled={a.confirmed}
                className="primary"
                onClick={() =>
                  patch(
                    { confirmed: true },
                    'Nominee confirmed retrieval|नॉमिनी ने पुष्टि की',
                  )
                }
              >
                {t(
                  a.confirmed
                    ? 'Confirmed|पुष्टि हुई'
                    : 'I agree and can retrieve this copy myself|मैं सहमत हूँ और खुद प्रति खोज सकता हूँ',
                )}
              </button>
            </>
          )}
        </>
      ) : (
        <>
          {places.map((l, i) => (
            <button
              className="choice"
              key={l}
              onClick={() =>
                patch({ owned: true, location: i, confirmed: false })
              }
            >
              {a.location === i ? '✓ ' : ''}
              {t(l)}
            </button>
          ))}
          <p>
            {t(
              a.confirmed
                ? 'Nominee confirmed retrieval|नॉमिनी ने पुष्टि की'
                : 'Awaiting nominee confirmation|पुष्टि बाकी',
            )}
          </p>
          {a.location >= 0 && (
            <Link to="invite">{t('Invite Papa|पापा को बुलाएँ')}</Link>
          )}
        </>
      )}
    </section>
  )
}
export function Annual() {
  const { a, t } = useApp()
  const questions = [
    'Can the nominee still find the policy?|क्या नॉमिनी पॉलिसी खोज सकते हैं?',
    'Storage location changed?|जगह बदली?',
    'Contact details out of date?|संपर्क जानकारी पुरानी है?',
    'New phone?|नया फोन?',
    'Moved home?|घर बदला?',
    'Review nomination formally?|नामांकन की समीक्षा चाहिए?',
    'Can the parent still start a practice claim?|क्या माता-पिता अब भी अभ्यास क्लेम शुरू कर सकते हैं?',
  ]
  const attention = questions.filter(
    (_, i) => a.annual[i] !== ([0, 6].includes(i) ? 'Yes' : 'No'),
  )
  const next = new Date(a.annualDate || a.last || Date.now())
  next.setFullYear(next.getFullYear() + 1)
  return (
    <section className="drill">
      <Title
        title="Still works?|अब भी काम करता है?"
        sub="A new phone or a move can break access.|नया फोन या घर बदलने से पॉलिसी तक पहुँच रुक सकती है।"
      />
      <small>
        {t('Last successful check|पिछली सफल जाँच')} ·{' '}
        {a.successful.slice(0, 10) || '—'}　
        {t('Last practice date|पिछला अभ्यास')} · {a.last.slice(0, 10) || '—'}　
        {t('Next suggested annual review|अगली सुझाई जाँच')} ·{' '}
        {next.toISOString().slice(0, 10)}
      </small>
      <p>
        {t('Tasks requiring attention|बाकी काम')} · {attention.length}{' '}
        {attention.map(t).join(' · ')}
      </p>
      {a.assist && !a.assessment && (
        <small>
          Setu Assist ·{' '}
          {t(
            a.annual[5] === 'Yes'
              ? 'Contact the insurer for formal nomination review.|नामांकन की समीक्षा बीमाकर्ता से कराएँ।'
              : attention.length
                ? 'Check access together, then repeat the drill.|साथ पहुँच जाँचें और अभ्यास दोहराएँ।'
                : 'Review again next year.|अगले साल फिर जाँचें।',
          )}
        </small>
      )}
      {questions.map((q, i) => (
        <div className="item" key={q}>
          {t(q)}
          <div>
            {['Yes', 'No'].map((x, j) => (
              <button
                key={x}
                className={a.annual[i] === x ? 'primary' : 'outline'}
                onClick={() => {
                  const annual = [...a.annual]
                  annual[i] = x
                  patch({ annual, annualDate: '' })
                }}
              >
                {t(j ? 'No|नहीं' : 'Yes|हाँ')}
              </button>
            ))}
          </div>
        </div>
      ))}
      <Check
        value={a.annualReminder}
        change={(annualReminder) => patch({ annualReminder })}
      >
        {t('Simulate a yearly reminder|वार्षिक याद का अभ्यास')}
      </Check>
      <div className="buttons">
        <button
          className="primary"
          disabled={a.annual.filter(Boolean).length !== 7}
          onClick={() =>
            patch(
              {
                annualDate: new Date().toISOString(),
                successful: attention.length
                  ? a.successful
                  : new Date().toISOString(),
              },
              'Annual check saved|जाँच दर्ज',
            )
          }
        >
          {t('Save check|जाँच दर्ज करें')}
        </button>
        <Link kind="outline" to="plan">
          {t('Update location|स्थान बदलें')}
        </Link>
        {
          <button
            className="outline"
            onClick={() => {
              begin()
              go('practice')
            }}
          >
            {t('Repeat drill|फिर अभ्यास करें')}
          </button>
        }
      </div>
      {a.annualDate && (
        <p>
          {t('Saved|दर्ज')} · {a.annualDate.slice(0, 10)}{' '}
          {a.annualReminder &&
            ' → ' +
              (Number(a.annualDate.slice(0, 4)) + 1) +
              a.annualDate.slice(4, 10)}
        </p>
      )}
    </section>
  )
}
export function Claims() {
  const { t } = useApp()
  const [selected, choose] = useState(-1)
  return (
    <section className="drill">
      <Title
        title="Never tried · Find the claims section|आज़माया नहीं · क्लेम खोजें"
        sub="Sample Life · Which service starts a practice claim?|सैंपल लाइफ · अभ्यास क्लेम किस सेवा से शुरू होगा?"
      />
      {['Payments|भुगतान', 'Claims|क्लेम', 'Profile|प्रोफ़ाइल'].map((s, i) => (
        <button className="choice" key={s} onClick={() => choose(i)}>
          {t(s)}
        </button>
      ))}
      {selected >= 0 && (
        <p role="status">
          {t(
            selected === 1
              ? 'Correct. Have the sample policy number ready.|सही। नमूना नंबर तैयार रखें।'
              : 'Try again|फिर प्रयास करें',
          )}
        </p>
      )}
      <Link to="practice">{t('Family Safety Drill|परिवार सुरक्षा अभ्यास')}</Link>
    </section>
  )
}
