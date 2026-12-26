import { services } from '../services/demo'
import { profiles, runway } from '../core/model'
import { go, money, patch, set, useApp } from '../store'
import { Check, Link, Title } from '../ui'
import { History } from './dashboard'
import { Invitation } from './family'
export function Settings({ page, clear }: { page: string; clear: () => void }) {
  const { a, t, index, accounts, p } = useApp()
  if (page === 'profile')
    return (
      <>
        <Title title="Switch fictional profile|काल्पनिक प्रोफ़ाइल बदलें" />
        <div className="three">
          {profiles.map(([name, job, city, age], i) => {
            const b = accounts[i],
              v = b.values
            return (
              <section key={name}>
                <h3>{name}</h3>
                <p>
                  {age} · {job} · {city}
                </p>
                <strong>{money(v[0])}</strong>
                <p>
                  {money(b.budget)} {t('budget|बजट')} ·{' '}
                  {runway(v[2], v[1]) ?? '—'} {t('months|महीने')}
                </p>
                <button
                  className="primary"
                  disabled={i === index}
                  onClick={() => {
                    set({ index: i })
                    go('')
                  }}
                >
                  {t(
                    i === index
                      ? 'Selected|चुना गया'
                      : 'Switch profile|प्रोफ़ाइल बदलें',
                  )}
                </button>
              </section>
            )
          })}
        </div>
      </>
    )
  if (page === 'help')
    return (
      <>
        <Title title="Help · Sample Life|मदद लें · सैंपल लाइफ" />
        <section>
          <p>
            {t(
              'Visit the insurer’s branch and ask for the claims desk. Take the policy reference and ask for the case-specific checklist. Never share passwords or OTPs.|बीमाकर्ता की शाखा में क्लेम काउंटर पर जाएँ। पॉलिसी नंबर बताएँ और दस्तावेज़ की सूची माँगें। पासवर्ड या ओटीपी साझा न करें।',
            )}
          </p>
          <Link to="family">{t('Family View|परिवार')}</Link>
        </section>
      </>
    )
  const toggle = (
    <Check
      value={a.assist}
      change={(assist) =>
        patch(
          { assist },
          assist
            ? 'Setu Assist enabled|सहायक चालू'
            : 'Setu Assist disabled|सहायक बंद',
        )
      }
    >
      {t('Enable local personalisation|स्थानीय सुझाव चालू करें')}
    </Check>
  )
  if (page === 'assist')
    return (
      <>
        <Title
          title="Setu Assist|सेतु सहायक"
          sub="Simulated AI personalisation • Local rules only|काल्पनिक एआई • केवल स्थानीय नियम"
        />
        <section>
          {toggle}
          {a.assist && (
            <>
              <p>
                {t('Because of your learning progress|आपकी प्रगति के आधार पर')} ·{' '}
                {t(services.assistant.suggest(a.ids, a.step === 3 && a.wrong))}
              </p>
              <Link to={a.ids.includes(18) ? 'score' : 'practice'}>
                {t('Continue learning|सीख जारी रखें')}
              </Link>
            </>
          )}
          <p>
            {t(
              'Runway is savings divided by monthly essentials. Readiness counts learning checks only. Premium is the price of cover.|बचत को मासिक खर्च से भाग देने पर अवधि मिलती है। तैयारी सिर्फ सीखने की जाँच है। प्रीमियम बीमा की कीमत है।',
            )}
          </p>
          <Link to="start" kind="outline">
            {t('Ask an adviser|सलाहकार से पूछें')}
          </Link>
        </section>
      </>
    )
  return (
    <>
      <Title
        title="Privacy & Consent Centre|गोपनीयता और सहमति"
        sub="Fictional data stays in this browser for estimates, learning and simulated service requests. Anyone with device access can switch roles.|अनुमान, सीख और अभ्यास के लिए काल्पनिक जानकारी केवल इस ब्राउज़र में रहती है। डिवाइस पर कोई भी भूमिका बदल सकता है।"
      />
      <section>
        <h3>{p[0]}</h3>
        {toggle}
        <Invitation />
        {!a.invite && <p>{t('No family sharing|कोई साझा अनुमति नहीं')}</p>}
        <p>
          {t('Adviser consent|कॉल सहमति')} · {a.callback || '—'}
        </p>
        <div className="buttons">
          {a.callback && (
            <button
              className="outline"
              onClick={() =>
                patch({ callback: '' }, 'Callback withdrawn|कॉल अनुमति वापस')
              }
            >
              {t('Withdraw request|अनुरोध वापस लें')}
            </button>
          )}
          <a
            className="outline"
            download="fictional-profile.json"
            href={
              'data:application/json;charset=utf-8,' +
              encodeURIComponent(
                JSON.stringify({ profile: p[0], ...a }, null, 2),
              )
            }
          >
            {t('Export fictional data|नमूना डाउनलोड')}
          </a>
          <button className="pink" onClick={clear}>
            {t('Clear demo data|डेमो साफ करें')}
          </button>
        </div>
      </section>
      <section>
        <h3>{t('Consent & activity history|सहमति और गतिविधि')}</h3>
        <History />
      </section>
    </>
  )
}
