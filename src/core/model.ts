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
