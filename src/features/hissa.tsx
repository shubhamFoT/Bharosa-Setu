import { useState } from 'react'
import { invite, patch, set, useApp, go, respond } from '../store'
import { Check, Link, Title } from '../ui'
import { begin, places } from './drill'
import type { Card } from '../core/model'

const locations = [
  'Agreed family folder|परिवार का तय फ़ोल्डर',
  ...places.slice(1),
]
export function Reference({
  card,
  parent = false,
}: {
  card: Card
  parent?: boolean
}) {
  const { t: globalT, a } = useApp()
  const t = parent ? globalT : (s: string) => s.split('|')[+card.hi]
  return (
    <section
      lang={parent ? undefined : card.hi ? 'hi' : 'en'}
      className="reference"
    >
      <div className="eyebrow">{t('FICTIONAL SAMPLE|काल्पनिक नमूना')}</div>
      <h2>HISSA CARD</h2>
      <b>{t('Family insurance reference|परिवार के लिए बीमा जानकारी')}</b>
      {[
        ['Insurer|बीमाकर्ता', 'SBI Life'],
        ['Policy no.|पॉलिसी नं.', card.reference ? 'XXXX 1234' : ''],
        [
          'Nominee|नॉमिनी',
          card.nominee ? t('Fictional family member|काल्पनिक परिवार सदस्य') : '',
        ],
        [
          'Document location|दस्तावेज़ का स्थान',
          card.location >= 0 ? t(locations[card.location]) : '',
        ],
      ].map(
        ([label, value]) =>
          value && (
            <div className="item" key={label}>
              {t(label)}
              <b>{value}</b>
            </div>
          ),
      )}
      <h3>{t('Claim initiation information|क्लेम शुरू करने की जानकारी')}</h3>
      <p>
        {t(
          'Open Claims and have the following ready for this example.|क्लेम खोलें और इस उदाहरण की जानकारी तैयार रखें।',
        )}
      </p>
      <b>
        {t(
          'Policy number · Cause of death · Date of death|पॉलिसी नंबर · मृत्यु का कारण · मृत्यु की तारीख',
        )}
      </b>
      <p>
        SBI Life · {t('Customer assistance|ग्राहक सहायता')}{' '}
        <a
          className="text"
          href="https://www.sbilife.co.in/en/contact-us"
          target="_blank"
          rel="noreferrer"
        >
          1800 267 9090
        </a>
      </p>
      <small>
        {t(
          'Educational only. This cannot prove cover, create or change a legal nomination, or guarantee claim eligibility.|केवल शिक्षा के लिए। यह बीमा प्रमाण या कानूनी नामांकन नहीं है। इससे नामांकन नहीं बदलता और क्लेम की पात्रता तय नहीं होती।',
        )}
      </small>
      {parent && card.reference && card.location >= 0 && (
        <button
          className="primary"
          onClick={() => {
            if (!a.cardPractice || !a.step || a.step === 6)
              begin(false, 'Rajesh Mishra', false, true)
            go('family-practice')
          }}
        >
          {t('Retrieve sample & practise|नमूना खोजें और अभ्यास करें')}
        </button>
      )}
      {parent && card.reminder && (
        <Check
          value={!!a.invite?.card?.reminder}
          change={() => {
            if (a.invite)
              patch({
                invite: { ...a.invite, card: { ...card, reminder: false } },
              })
          }}
        >
          {t(
            'Annual reminder simulated · uncheck to cancel|वार्षिक याद का अभ्यास · हटाने के लिए निशान हटाएँ',
          )}
        </Check>
      )}
    </section>
  )
}
export function Hissa({
  print = false,
  message = false,
}: {
  print?: boolean
  message?: boolean
}) {
  const { a, t, hi, tour } = useApp()
  const draft = a.cardDraft ?? {
    location: Math.max(0, a.location),
    reference: true,
    nominee: true,
    hi,
    reminder: false,
  }
  const [ok, agree] = useState(false)
  const update = (fields: Partial<Card>) => {
    patch({ cardDraft: { ...draft, ...fields } })
    agree(false)
  }
  const i = a.invite?.card ? a.invite : null
  const active = i && i.status !== 'revoked' && i.expires > Date.now()
  const [preview, show] = useState(print)
  return (
    <>
      <Title
        title="02 KEEP · HISSA CARD|02 सहेजें · HISSA CARD"
        sub="After buying · Review a fictional card together. No files or messages leave this device.|खरीद के बाद · नमूना साथ देखें। फाइल या संदेश बाहर नहीं जाते।"
      />
      <div className="two keeper">
        <Reference card={draft} />
        <section>
          <h3>{t('Parent preview|परिवार के लिए झलक')}</h3>
          <select
            aria-label="Card language"
            value={+draft.hi}
            onChange={(e) => update({ hi: !!+e.target.value })}
          >
            <option value="0">English</option>
            <option value="1">हिंदी</option>
          </select>
          <label>
            {t('Share document location|स्थान साझा करें')}
            <select
              value={draft.location}
              onChange={(e) => update({ location: +e.target.value })}
            >
              <option value="-1">{t('Keep private|निजी रखें')}</option>
              {locations.map((l, j) => (
                <option key={l} value={j}>
                  {t(l)}
                </option>
              ))}
            </select>
          </label>
          <Check
            value={draft.reference}
            change={(reference) => update({ reference })}
          >
            {t('Include fictional policy number|काल्पनिक नंबर दिखाएँ')}
          </Check>
          <Check
            value={draft.nominee}
            change={(nominee) => update({ nominee })}
          >
            {t('Include fictional nominee|काल्पनिक नॉमिनी दिखाएँ')}
          </Check>
          <button className="outline" onClick={() => show(!preview)}>
            {t(
              preview
                ? 'Close print preview|झलक बंद करें'
                : 'Print preview|प्रिंट झलक',
            )}
          </button>
          {preview && (
            <button className="primary" onClick={() => window.print()}>
              {t('Print card|कार्ड प्रिंट करें')}
            </button>
          )}
          <details open={message || tour === 12}>
            <summary>
              {t(
                'Proposed official WhatsApp integration|प्रस्तावित आधिकारिक WhatsApp सुविधा',
              )}
            </summary>
            <p className="notice" lang={draft.hi ? 'hi' : 'en'}>
              {draft.hi
                ? 'नमस्ते! आपका नमूना HISSA CARD तैयार है। अपनी सुविधा से खोलें या मना करें।'
                : 'Namaste! Your sample HISSA CARD is ready. Open it when convenient or decline.'}
            </p>
            <Check
              value={draft.reminder}
              change={(reminder) => update({ reminder })}
            >
              {t('Simulate annual reminder|वार्षिक याद का अभ्यास')}
            </Check>
            <Check value={ok} change={agree}>
              {t(
                'I opt in to sharing this preview with Papa for seven days on this device. Replace previous access.|सात दिन के लिए इसी डिवाइस पर पापा से झलक साझा करने की सहमति है। पिछली अनुमति हटेगी।',
              )}
            </Check>
            <button
              className="pink"
              disabled={!ok}
              onClick={() => {
                invite(0, draft.hi, false, false, false, 7, draft)
                agree(false)
              }}
            >
              {t('Simulate delivery|डिलीवरी का अभ्यास')}
            </button>
          </details>
          {i && (
            <p role="status">
              {t(
                active
                  ? i.status === 'accepted'
                    ? 'Accepted · simulated|स्वीकृत · अभ्यास'
                    : 'Delivered · simulated · awaiting consent|पहुँचा · अभ्यास · सहमति बाकी'
                  : 'Access ended|अनुमति समाप्त',
              )}
            </p>
          )}
          {active && (
            <div className="buttons">
              <button
                className="primary"
                onClick={() => {
                  set({ hi: i.hi })
                  go('family')
                }}
              >
                {t('Open parent view|परिवार की स्क्रीन देखें')}
              </button>
              <button className="outline" onClick={() => respond('revoked')}>
                {t('Revoke access|अनुमति हटाएँ')}
              </button>
            </div>
          )}
        </section>
      </div>
      {preview && (
        <div className="printSheet">
          <Reference card={draft} />
        </div>
      )}
      <Link to="annual">
        {t('03 REVISIT · Still works?|03 दोहराएँ · अब भी काम करता है?')}
      </Link>
    </>
  )
}
