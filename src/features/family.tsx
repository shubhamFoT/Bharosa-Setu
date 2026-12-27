import { Reference } from './hissa'
import { Practice, Plan, places } from './drill'
import { useState } from 'react'
import { ShieldCheck, Volume2, Users } from 'lucide-react'
import { people, access } from '../core/model'
import { invite, respond, patch, set, go, useApp, money } from '../store'
import { Title, Link, Check, Field } from '../ui'

const policy = 'Policy & nominee|पॉलिसी और नॉमिनी',
  docs = 'Document location|दस्तावेज़ का स्थान',
  cash = 'Salary & savings|वेतन और बचत'
function Policy({ family = false }) {
  const { a, t } = useApp()
  return (
    <section>
      <h3>
        <ShieldCheck />
        {t('Sample Life · Active|सैंपल लाइफ · सक्रिय')}
      </h3>
      <strong>{money(a.values[4])}</strong>
      <p>
        BS-••71 · {t('Life cover • Recorded nominee|जीवन बीमा • दर्ज नॉमिनी')}{' '}
        Rajesh Mishra
      </p>
      <p>
        {t(
          'A nominee is named to receive the policy benefit under applicable rules. Claim payment is subject to review.|नॉमिनी वह व्यक्ति है जिसका नाम नियमों के तहत बीमा राशि पाने के लिए दर्ज है। क्लेम की जाँच होती है।',
        )}
      </p>
      {(!family || access(a.invite, 'docs')) && <Documents />}
    </section>
  )
}
function Documents() {
  const { a, t } = useApp()
  return (
    <details>
      <summary>{t('Locate sample documents|नमूना दस्तावेज़ खोजें')}</summary>
      <p>
        {t(
          a.location >= 0
            ? places[a.location] + ''
            : 'Home → Blue folder → Policy schedule BS-••71 and nomination record. For help, visit Sample Life branch → Claims desk.|घर → नीली फाइल → पॉलिसी BS-••71 और नामांकन रिकॉर्ड। मदद के लिए सैंपल लाइफ शाखा के क्लेम काउंटर जाएँ।',
        )}
      </p>
    </details>
  )
}
export function Invitation() {
  const { a, t } = useApp(),
    i = a.invite
  if (!i) return null
  return (
    <div className="item">
      <span>
        {people[i.member]} · {i.token} ·{' '}
        {t(
          i.expires <= Date.now()
            ? 'Expired|समाप्त'
            : i.status === 'accepted'
              ? 'Accepted|स्वीकृत'
              : i.status === 'pending'
                ? 'Pending|लंबित'
                : 'Revoked|रद्द',
        )}
        <small>
          {[i.policy && t(policy), i.docs && t(docs), i.money && t(cash)]
            .filter(Boolean)
            .join(' · ')}{' '}
          · {new Date(i.expires).toLocaleDateString('en-IN')}
        </small>
      </span>
      {i.status !== 'revoked' && (
        <button className="outline" onClick={() => respond('revoked')}>
          {t('Revoke invitation|निमंत्रण रद्द करें')}
        </button>
      )}
    </div>
  )
}
export function Passport() {
  const { a, t } = useApp(),
    [percent, split] = useState(50),
    [member, choose] = useState(0),
    [hi, language] = useState(true),
    [days, expiry] = useState(7),
    [include, share] = useState(false),
    [files, show] = useState(false),
    [salary, amount] = useState(false)
  return (
    <>
      <Title
        title="Family Passport|परिवार पासपोर्ट"
        sub="Fictional family plan|काल्पनिक परिवार योजना"
      />
      <div className="two">
        <div className="stack">
          <Policy />

          <section>
            <h3>
              <Users />
              {t('Maa-Papa Ka Hissa|माँ-पापा का हिस्सा')}
            </h3>
            <p>
              Rajesh Mishra · {t('Father|पिता')} · 52
              <br />
              Sunita Mishra · {t('Mother|माँ')} · 48
            </p>
            <p>
              {t(
                'Only Papa is recorded. This sandbox cannot change that. Use the insurer’s authorised process for formal changes. Nomination alone cannot settle every ownership or succession question.|केवल पापा दर्ज हैं। यहाँ बदलाव नहीं होगा। बदलाव के लिए बीमाकर्ता की अधिकृत प्रक्रिया अपनाएँ। नामांकन सभी स्वामित्व या उत्तराधिकार प्रश्न हल नहीं करता।',
              )}
            </p>
            <Field
              label={t('What if Papa had (%)|कल्पना करें पापा (%)')}
              value={percent}
              max={100}
              onChange={split}
            />
            <b>
              {t('Hypothetical only • Maa|केवल उदाहरण • माँ')} {100 - percent}%
            </b>
          </section>
        </div>
        <div className="stack">
          <section id="invite">
            <h3>{t('Invite a parent|माता-पिता को आमंत्रित करें')}</h3>
            <p>
              {t(
                'Local simulation. No message or public link. A new invitation replaces previous access.|स्थानीय अभ्यास। कोई संदेश या लिंक नहीं। नया निमंत्रण पिछली अनुमति हटाता है।',
              )}
            </p>
            <select
              aria-label="Family member"
              value={member}
              onChange={(e) => choose(+e.target.value)}
            >
              {people.map((n, i) => (
                <option key={n} value={i}>
                  {n}
                </option>
              ))}
            </select>
            <div className="two">
              <select
                aria-label="Family language"
                value={+hi}
                onChange={(e) => language(!!+e.target.value)}
              >
                <option value={1}>हिंदी</option>
                <option value={0}>English</option>
              </select>
              <select
                aria-label="Expiry"
                value={days}
                onChange={(e) => expiry(+e.target.value)}
              >
                {[1, 7, 30].map((n) => (
                  <option key={n} value={n}>
                    {n} {t('days|दिन')}
                  </option>
                ))}
              </select>
            </div>
            <Check value={include} change={share}>
              {t(policy)}
            </Check>
            <Check value={files} change={show}>
              {t(docs)}
            </Check>
            <Check value={salary} change={amount}>
              {t(cash)}
            </Check>
            <button
              className="primary"
              disabled={!include && !files && !salary}
              onClick={() => {
                invite(member, hi, include, files, salary, days)
                share(false)
                show(false)
                amount(false)
              }}
            >
              {t('Create invitation|निमंत्रण बनाएँ')}
            </button>
            <Invitation />
            {a.invite && a.invite.status !== 'revoked' && (
              <button
                className="text"
                onClick={() => {
                  set({ hi: a.invite!.hi })
                  go('family')
                }}
              >
                {t('Open recipient view →|परिवार की स्क्रीन खोलें →')}
              </button>
            )}
          </section>
          <section>
            <h3>{t('Family learning|परिवार की सीख')}</h3>
            <p>
              {t(
                a.confirmed
                  ? 'Family review confirmed|परिवार ने समीक्षा की'
                  : 'Family review pending|परिवार समीक्षा लंबित',
              )}
            </p>
            <Link to="practice">{t('Practise a claim|क्लेम अभ्यास')}</Link>
          </section>
        </div>
      </div>
    </>
  )
}
export function Family({ practice = false }: { practice?: boolean }) {
  const { a, t, hi } = useApp(),
    i = a.invite,
    [ok, agree] = useState(false)
  const hello = hi
    ? 'नमस्ते ' + (i?.member ? 'सुनीता' : 'राजेश') + ' जी'
    : 'Namaste, ' + people[i?.member ?? 0].split(' ')[0]
  if (!i || i.status === 'revoked' || Date.now() >= i.expires)
    return (
      <section>
        <h2>{t('No active invitation|सक्रिय निमंत्रण नहीं है')}</h2>
        <p>
          {t(
            'Ask the policyholder to invite you from Family Passport.|पॉलिसीधारक से निमंत्रण माँगें।',
          )}
        </p>
      </section>
    )
  if (a.later)
    return (
      <section>
        <h2>{t('Invitation paused|निमंत्रण रुका है')}</h2>
        <button className="primary" onClick={() => patch({ later: false })}>
          {t('Reopen invitation|फिर खोलें')}
        </button>
      </section>
    )
  if (i.status === 'pending')
    return (
      <section id="accept">
        <div className="eyebrow">BHAROSA SETU · FAMILY SAFETY DRILL</div>
        <h1>{hello}</h1>
        <p>
          {t(
            'Like a fire drill, this is voluntary practice with a fictional file. Stop anytime.|फायर ड्रिल जैसा वैकल्पिक अभ्यास। काल्पनिक फाइल है। कभी भी रुक सकते हैं।',
          )}
        </p>
        <p>
          {t(
            'You decide whether to open this sample. Access expires|नमूना देखना आपकी इच्छा है। अनुमति समाप्त होगी',
          )}{' '}
          {new Date(i.expires).toLocaleDateString('en-IN')}
        </p>
        <b>
          {[i.policy && t(policy), i.docs && t(docs), i.money && t(cash)]
            .filter(Boolean)
            .join(' · ')}
        </b>
        {i.card && (
          <p>
            HISSA CARD ·{' '}
            {t('Proposed WhatsApp simulation|प्रस्तावित WhatsApp अभ्यास')}{' '}
            {i.card.reference && t(' · Policy number| · पॉलिसी नंबर')}{' '}
            {i.card.nominee && t(' · Nominee| · नॉमिनी')}{' '}
            {i.card.location >= 0 && t(' · Location| · स्थान')}{' '}
            {i.card.reminder && t(' · Annual reminder| · वार्षिक याद')}
          </p>
        )}
        <Check value={ok} change={agree}>
          {t(
            'As the recipient I agree to view these details and share practice progress with the policyholder.|मैं ये जानकारी देखने और अभ्यास की प्रगति पॉलिसीधारक से साझा करने के लिए सहमत हूँ।',
          )}
        </Check>
        <div className="buttons">
          <button
            className="primary"
            disabled={!ok}
            onClick={() => respond('accepted')}
          >
            {t('Accept invitation|स्वीकार करें')}
          </button>
          <button className="outline" onClick={() => patch({ later: true })}>
            {t('Remind me later|बाद में याद दिलाएँ')}
          </button>
          <button className="outline" onClick={() => respond('revoked')}>
            {t('Decline|मना करें')}
          </button>
        </div>
      </section>
    )
  if (
    practice &&
    (!a.cardPractice || (i.card?.reference && i.card.location >= 0))
  )
    return <Practice family />
  return (
    <>
      <Title
        title={hello}
        sub="Family Safety Drill · A voluntary exercise with a fictional case|परिवार सुरक्षा अभ्यास · एक काल्पनिक उदाहरण से साथ सीखें"
      />
      <div className="buttons">
        {!i.card && (
          <Link to="family-practice">{t('Start practice|अभ्यास शुरू करें')}</Link>
        )}
        <Link to="help" kind="outline">
          {t('Get help|मदद लें')}
        </Link>
        {'speechSynthesis' in window && (
          <button
            className="outline"
            onClick={() => {
              const engine = window.speechSynthesis,
                voice = engine
                  .getVoices()
                  .find(
                    (v) =>
                      v.localService && v.lang.startsWith(hi ? 'hi' : 'en'),
                  )
              if (!voice) {
                alert(t('No offline voice available|ऑफ़लाइन आवाज़ उपलब्ध नहीं'))
                return
              }
              const u = new SpeechSynthesisUtterance(
                document.querySelector('main')!.innerText,
              )
              u.voice = voice
              engine.cancel()
              engine.speak(u)
            }}
          >
            <Volume2 />
            {t('Listen|सुनें')}
          </button>
        )}
      </div>
      {i.card && <Reference parent card={i.card} />}
      {a.owned && i.member === 0 && access(i, 'docs') && <Plan parent />}
      {access(i, 'policy') ? (
        <>
          <Policy family />
        </>
      ) : (
        access(i, 'docs') && (
          <section>
            <Documents />
          </section>
        )
      )}
      {access(i, 'money') && (
        <section>
          {t(cash)} · {money(a.values[0])} / {money(a.values[2])}
        </section>
      )}
      <Link to="research" kind="outline">
        {t('Anonymous feedback|गुमनाम प्रतिक्रिया')}
      </Link>
      <button className="outline" onClick={() => respond('revoked')}>
        {t('Stop sharing|साझा करना रोकें')}
      </button>
    </>
  )
}
