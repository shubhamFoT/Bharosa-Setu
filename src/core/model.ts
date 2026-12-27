export const profiles = [
  [
    'Aarav Mishra',
    'Salaried first earner|पहली नौकरी',
    'New Delhi',
    23,
    30000,
    20000,
    40000,
    800,
    1000000,
  ],
  [
    'Diya Mishra',
    'College student|कॉलेज विद्यार्थी',
    'Jaipur',
    21,
    0,
    6000,
    18000,
    400,
    500000,
  ],
  [
    'Kabir Mishra',
    'Freelance designer|फ्रीलांस डिज़ाइनर',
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
export const examples = [
  'Try keeping rent and groceries in the budget while your first salary is paused.|पहली तनख्वाह रुकने पर किराया और राशन बजट में रखें।',
  'No salary or dependants needed. Try your own travel and study costs before your first job.|वेतन या आश्रित ज़रूरी नहीं। पहली नौकरी से पहले यात्रा और पढ़ाई का खर्च देखें।',
  'Try a gap between projects. Count only steady household income while invoices are pending.|दो कामों के बीच भुगतान की प्रतीक्षा में सिर्फ घर की नियमित आय गिनें।',
]
export function daysLeft(savings: number, expense: number, other = 0) {
  if (
    ![savings, expense, other].every((x) => Number.isSafeInteger(x) && x >= 0)
  )
    return null
  return expense <= other
    ? Infinity
    : Math.floor((savings * 30) / (expense - other))
}
export type Card = {
  location: number
  nominee: boolean
  reference: boolean
  reminder: boolean
  hi: boolean
}
export type Invite = {
  card?: Card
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
  suggest(step: number): string
}
export const localAssistant: Assistant = {
  suggest: (step) =>
    [
      'Choose the policy file in your folder.|फ़ोल्डर में पॉलिसी चुनें।',
      'Look for the number beside Reference.|संदर्भ संख्या देखें।',
      'Claims is the service for requesting a benefit.|लाभ के लिए क्लेम चुनें।',
      'Use the four digits on the practice copy.|अभ्यास वाली प्रति के चार अंक भरें।',
    ][step - 1] ??
    'A nominee is the person named in the policy. Practise finding the copy together.|नॉमिनी का नाम पॉलिसी में दर्ज है। साथ में प्रति खोजें।',
}
