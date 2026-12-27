import { Dots } from './protection'
import {
  Play,
  FolderOpen,
  CalendarCheck,
  UserPlus,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { go, patch, useApp } from '../store'
import { Link } from '../ui'
import { status } from './drill'
export function Dashboard({ start }: { start: () => void }) {
  const { a, t, p } = useApp()
  return (
    <>
      <div className="row">
        <h1>
          <small>
            {t('Independent student prototype|स्वतंत्र छात्र नमूना')} · Hope-Insured
          </small>
          {t('Namaste|नमस्ते')}, {p[0].split(' ')[0]}!
        </h1>
        <button className="outline" onClick={start}>
          <Play size={16} />
          {t('Start Guided Demo|गाइडेड डेमो शुरू करें')}
        </button>
      </div>
      <div className="feature">
        <section className="hero drillhero">
          <div className="eyebrow">
            <ShieldCheck size={19} />
            {t('Family Safety Drill|परिवार सुरक्षा अभ्यास')}
          </div>
          <h2>
            {t("You've insured your family.|आपने परिवार का बीमा किया।")}
            <br />
            {t('But have you prepared them?|पर क्या उन्हें तैयार किया?')}
          </h2>
          <p>
            {t(
              "The first time a family learns how to claim shouldn't be the day they need to.|परिवार को क्लेम करना पहली बार उस दिन न सीखना पड़े जब उसकी ज़रूरत हो।",
            )}
          </p>
          <div className="buttons">
            <Link kind="pink" to="practice">
              {t(
                a.step > 0 && a.step < 6
                  ? 'Continue previous practice|अभ्यास जारी रखें'
                  : 'Start a practice session|अभ्यास शुरू करें',
              )}
            </Link>
          </div>
          <div className="sky" />
          <img alt="" src={import.meta.env.BASE_URL + 'family.png'} />
        </section>
        <section className="teaser">
          <h3>{t('Pause My Salary|मेरा वेतन रोकें')}</h3>
          <strong className="days">{t('60 days|60 दिन')}</strong>
          <Dots days={60} />
          <p>
            {t(
              'If your salary stopped, how long could your family manage its essential expenses?|वेतन रुक जाए तो परिवार कितने दिन ज़रूरी खर्च चला सकता है?',
            )}
          </p>
          <small>
            ₹40,000 ÷ ₹20,000 ·{' '}
            {t('Example · 30-day months|उदाहरण · 30 दिन का महीना')}
          </small>
          <Link kind="cardlink" to="runway">
            {t('Try the simulation|अभ्यास करें')}
          </Link>
        </section>
      </div>
      <div className="three gaps">
        {[
          [
            'NEVER TOLD|बताया नहीं',
            'A family member may not know a policy exists.|परिवार को पॉलिसी का पता नहीं हो सकता।',
            'invite',
          ],
          [
            'NO NUMBER|नंबर नहीं',
            'Where can they find the policy number to start a claim?|क्लेम शुरू करने का पॉलिसी नंबर कहाँ मिलेगा?',
            'sample',
          ],
          [
            'NEVER TRIED|आज़माया नहीं',
            'Would the nominee know where to start a claim?|क्या नॉमिनी को क्लेम शुरू करना आता है?',
            'practice',
          ],
        ].map(([title, sub, to]) => (
          <button
            className="gapCard"
            key={to}
            onClick={() => {
              go(to === 'practice' ? 'claims' : to)
            }}
          >
            <span>
              {t(title)}
              <small>{t(sub)}</small>
            </span>
            <ArrowRight size={17} />
          </button>
        ))}
      </div>
      <div className="three journey">
        {[
          '01 TRY — Before buying|01 आज़माएँ — खरीद से पहले',
          '02 KEEP — After buying|02 सहेजें — खरीद के बाद',
          '03 REVISIT — Each year|03 दोहराएँ — हर साल',
        ].map((s, i) => (
          <Link key={s} to={['runway', 'hissa', 'annual'][i]}>
            <span>
              {t(s)}
              <br />
              {t(
                [
                  'Pause My Salary|मेरा वेतन रोकें',
                  'HISSA CARD',
                  'Still works?|अब भी काम करता है?',
                ][i],
              )}
            </span>
          </Link>
        ))}
      </div>
      <b className="safety">
        {t(
          'The Family Safety Drill never asks for OTPs or bank details.|परिवार सुरक्षा अभ्यास कभी ओटीपी या बैंक विवरण नहीं माँगता।',
        )}
      </b>
      <div className="two">
        {[FolderOpen, ShieldCheck].map((Icon, i) => (
          <button
            key={i}
            className={'path ' + (+a.owned === i ? 'chosen' : '')}
            onClick={() => patch({ owned: !!i })}
          >
            <Icon />
            <span>
              {t(
                i
                  ? 'I already have life insurance|मेरे पास जीवन बीमा है'
                  : 'I am exploring life insurance|मैं जीवन बीमा समझ रहा हूँ',
              )}
              <small>
                {t(
                  i
                    ? 'Plan where to keep a copy|प्रति की जगह तय करें'
                    : 'No policy or purchase needed|पॉलिसी या खरीद ज़रूरी नहीं',
                )}
              </small>
            </span>
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
      <div className="row">
        <h2>{t('Your family checklist|परिवार की सूची')}</h2>
        <span className="pill">{t(status(a))}</span>
      </div>
      <div className="three">
        {[FolderOpen, UserPlus, CalendarCheck].map((Icon, i) => (
          <section key={i}>
            <span className="tile">
              <Icon />
            </span>
            <h3>
              {t(
                [
                  a.owned
                    ? 'Document plan|दस्तावेज़ योजना'
                    : 'Sample policy|नमूना पॉलिसी',
                  'Family invitation|परिवार का निमंत्रण',
                  'Still works?|अब भी काम करता है?',
                ][i],
              )}
            </h3>
            <p>
              {t(
                [
                  a.owned
                    ? 'Agree on a safe location.|सुरक्षित स्थान चुनें।'
                    : 'Learn where to find the reference.|संदर्भ संख्या पहचानें।',
                  'Let Papa decide when to join.|पापा अपनी सुविधा से जुड़ें।',
                  'Check what changed this year.|इस साल के बदलाव देखें।',
                ][i],
              )}
            </p>
            <Link
              kind="cardlink"
              to={[a.owned ? 'plan' : 'sample', 'invite', 'annual'][i]}
            >
              {t(
                [
                  a.owned
                    ? 'Plan access|योजना बनाएँ'
                    : 'Explore a sample policy|नमूना देखें',
                  'Invite Papa|पापा को बुलाएँ',
                  'Review together|साथ जाँचें',
                ][i],
              )}
            </Link>
          </section>
        ))}
      </div>
      <div className="buttons">
        <Link to="practice" kind="outline">
          {t('Practice outcomes|अभ्यास परिणाम')}
        </Link>
        <Link to="discovery" kind="text">
          {t('Explore insurance|बीमा देखें')}
        </Link>
      </div>
      <section>
        <h3>{t('Recent activity|हाल की गतिविधि')}</h3>
        <History />
      </section>
    </>
  )
}
export function History() {
  const { a, t } = useApp()
  return a.events.map((e, i) => (
    <div className="item" key={i}>
      {t(e.title)}
      <small>{e.time}</small>
    </div>
  ))
}
