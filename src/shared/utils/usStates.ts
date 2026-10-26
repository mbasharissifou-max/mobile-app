// src/shared/utils/usStates.ts
//
// Turns "NC", "North Carolina" or a whole address like
// "Fort Bragg, Fayetteville, NC, United States" into a two-letter state code,
// and decides whether a utility provider serves that state.

const STATES: Record<string, string> = {
  alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO',
  connecticut: 'CT', delaware: 'DE', 'district of columbia': 'DC', florida: 'FL', georgia: 'GA',
  hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY',
  louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN',
  mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV',
  'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY',
  'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR',
  pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD',
  tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA',
  'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY',
};
const CODES = new Set(Object.values(STATES));

export function stateCodeFrom(text?: string | null): string | null {
  if (!text) return null;
  const parts = text.split(',').map((p) => p.trim()).filter(Boolean);

  // 1) a part that is exactly a code ("NC") or "NC 28301"
  for (const part of parts) {
    const m = /^([A-Za-z]{2})(\s+\d{5}(-\d{4})?)?$/.exec(part);
    if (m && m[1] === m[1].toUpperCase() && CODES.has(m[1])) return m[1];
  }
  // 2) a part that is a full state name
  for (const part of parts) {
    const code = STATES[part.toLowerCase()];
    if (code) return code;
  }
  // 3) a state name somewhere inside the text (longest names first: "West Virginia" before "Virginia")
  const lower = text.toLowerCase();
  const names = Object.keys(STATES).sort((a, b) => b.length - a.length);
  for (const name of names) {
    if (new RegExp('\\b' + name + '\\b').test(lower)) return STATES[name];
  }
  return null;
}

/**
 * True when the provider serves this state. A provider with no states listed
 * serves everywhere, and when the state is unknown nothing is hidden.
 */
export function servesState(
  provider: { states?: string[] | null },
  state?: string | null,
): boolean {
  const code = stateCodeFrom(state ?? undefined);
  if (!code) return true;
  const list = (provider.states ?? []).map((s) => s.toUpperCase());
  return list.length === 0 || list.includes(code);
}
