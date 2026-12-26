import {
  Play,
  FolderOpen,
  CalendarCheck,
  UserPlus,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { patch, useApp } from '../store'
import { Link } from '../ui'
import { status } from './drill'
export function Dashboard({ start }: { start: () => void }) {
  const { a, t, p } = useApp()
  return (
    <>
      <div className="row">
        <h1>
          {t('Namaste|नमस्ते')}, {p[0].split(' ')[0]}!
        </h1>
        <button className="outline" onClick={start}>
          <Play size={16} />
          {t('Start Guided Demo|गाइडेड डेमो शुरू करें')}
        </button>
      </div>
      <section className="hero drillhero">
        <div className="eyebrow">
          <ShieldCheck size={19} />
          {t('Family Safety Drill|परिवार सुरक्षा अभ्यास')}
        </div>
        <h2>
          {t(
            'Papa is the nominee. Could he find the policy and start a claim on his own?|पापा नॉमिनी हैं। क्या वे खुद पॉलिसी खोजकर क्लेम शुरू कर सकते हैं?',
          )}
        </h2>
        <p>
          {t(
            'Practise together today so your parents can take the first step on their own.|आज साथ अभ्यास करें ताकि माता-पिता खुद पहला कदम उठा सकें।',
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
          <Link kind="outline" to="invite">
            {t('Invite a family member|परिवार को बुलाएँ')}
          </Link>
        </div>
        <div className="sky" />
        <img alt="" src={import.meta.env.BASE_URL + 'family.png'} />
      </section>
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
                  'Annual Family Check|वार्षिक परिवार जाँच',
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
