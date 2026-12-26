import { services } from '../services/demo'
import { useState } from 'react'
import { ShieldCheck, Volume2, Users, FileCheck, Lightbulb } from 'lucide-react'
import { people, access, score } from '../core/model'
import {
  invite,
  respond,
  patch,
  set,
  go,
  useApp,
  money,
  answer,
  begin,
  finish,
} from '../store'
import { Title, Link, Check, Field } from '../ui'
import { Ring, Band } from './dashboard'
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
  const { t } = useApp()
  return (
    <details>
      <summary>{t('Locate sample documents|नमूना दस्तावेज़ खोजें')}</summary>
      <p>
        {t(
          'Home → Blue folder → Policy schedule BS-••71 and nomination record. For help, visit Sample Life branch → Claims desk.|घर → नीली फाइल → पॉलिसी BS-••71 और नामांकन रिकॉर्ड। मदद के लिए सैंपल लाइफ शाखा के क्लेम काउंटर जाएँ।',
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
function LearningQuiz() {
  const { a, t } = useApp(),
    [retry, wrong] = useState(false)
  return (
    <section>
      <h3>{t('Family learning quiz|परिवार का प्रश्न')}</h3>
      <p>
        {t(
          'Does a nomination alone guarantee claim approval?|क्या केवल नामांकन से क्लेम मंज़ूर होगा?',
        )}
      </p>
      {a.ids.includes(3) ? (
        <span className="pill">
          {t('Correct • Review still required|सही • जाँच आवश्यक है')}
        </span>
      ) : (
        <>
          <div className="buttons">
            <button className="outline" onClick={() => wrong(true)}>
              {t('Yes|हाँ')}
            </button>
            <button
              className="outline"
              onClick={() =>
                patch({}, 'Family quiz passed|परिवार प्रश्न सही', [3])
              }
            >
              {t('No|नहीं')}
            </button>
          </div>
          {retry && (
            <p>
              {t(
                'The insurer still reviews the claim. Try again.|बीमाकर्ता जाँच करता है। फिर कोशिश करें।',
              )}
            </p>
          )}
        </>
      )}
    </section>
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
        sub="Prepare my family • Last review 12 Nov 2026|परिवार तैयार करें • पिछली समीक्षा 12 नवम्बर 2026"
      />
      <div className="two">
        <div className="stack">
          <Policy />
          <LearningQuiz />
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
                a.ids.includes(11)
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
  if (i.status === 'pending')
    return (
      <section id="accept">
        <h1>{hello}</h1>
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
          <button className="outline" onClick={() => respond('revoked')}>
            {t('Decline|मना करें')}
          </button>
        </div>
      </section>
    )
  if (practice) return <Practice family />
  return (
    <>
      <Title
        title={hello}
        sub="Understand your family’s insurance policy|अपने परिवार की बीमा पॉलिसी को समझें"
      />
      <div className="buttons">
        <Link to="family-practice">
          {t('Practise a claim|क्लेम करने का अभ्यास करें')}
        </Link>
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
      {access(i, 'policy') ? (
        <>
          <Policy family />
          <button
            className="outline"
            disabled={a.ids.includes(11)}
            onClick={() =>
              patch({}, 'Family confirmed review|परिवार समीक्षा पूरी', [11])
            }
          >
            {t(
              a.ids.includes(11)
                ? 'Policy reviewed ✓|समीक्षा पूरी ✓'
                : 'I have reviewed the policy|मैंने पॉलिसी समझी',
            )}
          </button>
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
      <section>
        <h3>{t('Learning completed|सीख पूरी')}</h3>
        <p>
          {t('Practice sessions|अभ्यास सत्र')} · {a.sessions}
        </p>
        {a.ids.includes(15) && <p>✓ {t('Found claims|क्लेम खोजा')}</p>}
        {a.ids.includes(10) && (
          <p>✓ {t('Identified certificate|प्रमाण पत्र पहचाना')}</p>
        )}
        <button className="text" onClick={() => respond('revoked')}>
          {t('End access|अनुमति हटाएँ')}
        </button>
      </section>
    </>
  )
}
export function Practice({ family = false }: { family?: boolean }) {
  const { a, t, tour } = useApp(),
    s = a.step
  const doc = s === 3
  return (
    <>
      <Title
        title="Would your family know what to do?|क्या आपके परिवार को पता होगा कि क्या करना है?"
        sub="Practise today so your family knows where to begin when it matters.|आज अभ्यास करें ताकि ज़रूरत पर परिवार को पहला कदम पता हो।"
      />
      <section id="task">
        <div className="row">
          <span className="warn">
            {t(
              'Practice only • No filing or uploads|केवल अभ्यास • कोई असली क्लेम या अपलोड नहीं',
            )}
          </span>
          <b>{s}/5</b>
        </div>
        <progress max={5} value={s} />
        {!s && (
          <button className="primary" onClick={begin}>
            {t('Begin practice|अभ्यास शुरू करें')}
          </button>
        )}
        {s === 1 && (
          <>
            <h2>{t('Read the sample policy|नमूना पॉलिसी समझें')}</h2>
            <p>
              {t(
                'Case P-••08. A parent is the nominee on a fictional active life policy and wants to report a death. Find where to start.|उदाहरण P-••08। एक सक्रिय जीवन पॉलिसी में पिता नॉमिनी हैं। मृत्यु की सूचना देने के लिए कहाँ जाएँगे?',
              )}
            </p>
            <button className="primary" onClick={() => patch({ step: 2 })}>
              {t('Open service menu|सेवा मेनू खोलें')}
            </button>
          </>
        )}
        {(s === 2 || doc) && (
          <>
            <h2>
              {t(
                doc
                  ? 'Which document usually records the death?|मृत्यु का प्रमाण कौन सा दस्तावेज़ है?'
                  : 'Which service starts a claim?|क्लेम के लिए कौन सी सेवा चुनेंगे?',
              )}
            </h2>
            {(doc
              ? [
                  'Bank statement|बैंक विवरण',
                  'Death certificate|मृत्यु प्रमाण पत्र',
                  'Premium receipt|प्रीमियम रसीद',
                ]
              : [
                  'Pay premium|प्रीमियम भरें',
                  'Claims|क्लेम',
                  'Update address|पता बदलें',
                ]
            ).map((v, i) => (
              <button key={v} className="choice" onClick={() => answer(i)}>
                {t(v)}
              </button>
            ))}
            <button className="text" onClick={() => answer(-1)}>
              <Lightbulb size={18} />
              {t('Hint|संकेत')}
            </button>
            {(a.hint || a.wrong) && (
              <div className="notice" role="status">
                {a.wrong && <b>{t('Try again. |फिर कोशिश करें। ')}</b>}
                {t(
                  doc
                    ? 'Financial records show payments. Look for the official record of the event.|वित्तीय कागज़ भुगतान बताते हैं। घटना का प्रमाण खोजें।'
                    : 'Billing and profile changes do not report a loss. Look for the benefits service.|भुगतान और पता बदलने की सेवाएँ अलग हैं। क्लेम सेवा देखें।',
                )}
                {a.assist && (
                  <p>
                    Setu Assist ·{' '}
                    {t('Simulated • Because you needed help|अभ्यास • मदद के लिए')}{' '}
                    · {t(services.assistant.suggest(a.ids, doc))}
                  </p>
                )}
              </div>
            )}
          </>
        )}
        {s === 4 && (
          <>
            <h2>{t('Sample checklist|नमूना सूची')}</h2>
            <p>
              {t(
                'Claim form • Policy reference • Death certificate • Nominee identification. Actual requirements vary by case. Confirm with the insurer.|क्लेम फॉर्म • पॉलिसी नंबर • मृत्यु प्रमाण पत्र • नॉमिनी की पहचान। असली सूची मामले के अनुसार बदलती है। बीमाकर्ता से पूछें।',
              )}
            </p>
            <button className="primary" onClick={finish}>
              {t('Complete practice|अभ्यास पूरा करें')}
            </button>
          </>
        )}
        {s === 5 && (
          <>
            <h2>
              <FileCheck />
              {t('Practice complete|अभ्यास पूरा')}
            </h2>
            <p>
              {a.seconds} {t('seconds|सेकंड')} ·{' '}
              {tour >= 0 ? 0 : 2 - a.helped.length}/2{' '}
              {t('independent answers|स्वतंत्र उत्तर')}
            </p>
            <p>
              {t(
                a.helped.length || tour >= 0
                  ? 'Assisted practice|सहायता से अभ्यास'
                  : 'Unassisted practice|बिना सहायता अभ्यास',
              )}{' '}
              · {t('Excluded from day-30 testing|दिन 30 की परीक्षा से अलग')}
            </p>
            <div className="buttons">
              <button
                className="outline"
                disabled={a.ids.includes(19)}
                onClick={() => patch({}, 'Summary reviewed|सारांश पढ़ा', [19])}
              >
                {t('Confirm summary review|सारांश पढ़ने की पुष्टि')}
              </button>
              <button className="outline" onClick={begin}>
                {t('Practise again|फिर अभ्यास करें')}
              </button>
              <Link to={family ? 'family' : ''}>
                {t(family ? 'Family View|परिवार' : 'My Dashboard|डैशबोर्ड')}
              </Link>
            </div>
          </>
        )}
      </section>
      <section className="flex items-center gap-5">
        <Ring />
        <div aria-live="polite">
          <h3>
            {t('Family learning|परिवार की सीख')} · {score(a.ids)}/100
          </h3>
          <Band />
          <small>
            {t(
              'Educational checks only • No claim decision|सिर्फ शिक्षा • क्लेम का निर्णय नहीं',
            )}
          </small>
        </div>
      </section>
    </>
  )
}
