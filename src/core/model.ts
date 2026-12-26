export const profiles = [
  [
    'Aarav Mishra',
    'Graduate Engineer',
    'New Delhi',
    23,
    30000,
    15000,
    60000,
    800,
    1000000,
  ],
  [
    'Diya Mishra',
    'Design Trainee',
    'Jaipur',
    21,
    18000,
    12000,
    18000,
    400,
    500000,
  ],
  [
    'Kabir Mishra',
    'Software Engineer',
    'Pune',
    29,
    65000,
    26000,
    156000,
    1600,
    2500000,
  ],
] as const
export const plans = [
  ['Starter cover', 'शुरुआती सुरक्षा', 500000, 240, 10],
  ['Basic term', 'साधारण टर्म', 1500000, 590, 20],
  ['Higher term', 'अधिक सुरक्षा', 3000000, 1120, 30],
] as const
export const people = ['Rajesh Mishra', 'Sunita Mishra']
export const groups = [
  'Policy understanding|पॉलिसी की समझ',
  'Nomination check|नामांकन जाँच',
  'Family awareness|परिवार की जागरूकता',
  'Document access|दस्तावेज़ उपलब्धता',
  'Claim practice|क्लेम अभ्यास',
]
export const checks = [
  'Identify insurer|बीमाकर्ता जानें',
  'Read cover amount|बीमा राशि पढ़ें',
  'Check active status|स्थिति देखें',
  'Pass family policy quiz|परिवार पॉलिसी प्रश्न हल करें',
  'Locate nomination record|नामांकन खोजें',
  'Check name|नाम जाँचें',
  'Check relationship|रिश्ता जाँचें',
  'Review formal change process|बदलाव की प्रक्रिया समझें',
  'Identify family contacts|संपर्क जानें',
  'Discuss policy location|पॉलिसी का स्थान बताएँ',
  'Identify death certificate|मृत्यु प्रमाण पत्र पहचानें',
  'Family confirms policy review|परिवार पॉलिसी की पुष्टि करे',
  'Save reference|संदर्भ रखें',
  'Locate sample folder|फ़ोल्डर खोजें',
  'Locate help desk|सहायता खोजें',
  'Find claims menu|क्लेम मेनू खोजें',
  'Read practice introduction|परिचय पढ़ें',
  'Choose claims service|क्लेम सेवा चुनें',
  'Choose correct document|सही दस्तावेज़ चुनें',
  'Review practice summary|अभ्यास सारांश की समीक्षा',
]
export const initial = [0, 1, 2, 4, 5, 6, 7, 8, 9, 12, 13, 14, 16]
export const score = (ids: number[]) => new Set(ids).size * 5
export function runway(savings: number, expenses: number) {
  return expenses > 0 && savings >= 0 && Number.isFinite(savings / expenses)
    ? savings / expenses
    : null
}
export function projection(expense: number, years: number, inflation: number) {
  return Array.from(
    { length: years },
    (_, i) => expense * 12 * (1 + inflation / 100) ** i,
  ).reduce((a, b) => a + b, 0)
}
export function economics([
  pairs,
  base,
  treatment,
  cost,
  unit,
  calls,
  after,
  retained,
]: number[]) {
  const delta = treatment - base,
    extra = (pairs * delta) / 200
  return {
    delta,
    extra,
    per: extra > 0 ? cost / extra : null,
    saved: (pairs / 200) * (calls - after) * unit,
    retained: (pairs * retained) / 200,
  }
}
export type Invite = {
  member: number
  hi: boolean
  policy: boolean
  docs: boolean
  money: boolean
  expires: number
  token: string
  status: 'pending' | 'accepted' | 'revoked'
}
export function access(
  i: Invite | null,
  key: keyof Pick<Invite, 'policy' | 'docs' | 'money'>,
  now = Date.now(),
) {
  return !!i && i.status === 'accepted' && i.expires > now && i[key]
}
export interface Assistant {
  suggest(ids: number[], wrong: boolean): string
}
export const localAssistant: Assistant = {
  suggest: (ids, wrong) =>
    wrong
      ? 'Try another example. A bank statement shows transactions. A death certificate records a death.|एक और उदाहरण लें। बैंक विवरण लेनदेन दिखाता है। मृत्यु प्रमाण पत्र मृत्यु की पुष्टि करता है।'
      : !ids.includes(15)
        ? 'Claims menu still pending. Practise finding it with a parent.|क्लेम मेनू का अभ्यास परिवार के साथ करें।'
        : !ids.includes(10)
          ? 'Practise selecting the document that records the event.|घटना की पुष्टि करने वाला दस्तावेज़ पहचानें।'
          : !ids.includes(3)
            ? 'Try the policy quiz in Pehla Kavach.|पहला कवच में पॉलिसी प्रश्न हल करें।'
            : 'Review outstanding checks in the score breakdown.|स्कोर में बाकी चरण देखें।',
}
