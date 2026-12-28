// Fair Price Guarantee: every tier, rate and country used by /pricing/fair-price-guarantee lives here.
// Country figures come from the generated World Bank file (scripts/build-fair-price-data.mjs); none are typed by hand.
//
// OWNER ACTION NEEDED before publishing:
//   1. Confirm the GDP bands below (they are the suggested defaults).
//   2. Fill in `discount` for tier-1, tier-2 and tier-3 (a whole-number percentage).
//   3. Have the eligibility rules on the page reviewed (including legal review).
//   4. Only then set DISCOUNTS_APPROVED to true. While it is false, the page shows
//      "Rate On Request" instead of any percentage, everywhere.
import { GDP_SOURCE, RAW_COUNTRIES } from './fairPriceCountries';

export { GDP_SOURCE };

/** Master switch. Keep false until the owner has approved the rates and the policy text. */
export const DISCOUNTS_APPROVED = false;

export type TierId = 'standard' | 'tier-1' | 'tier-2' | 'tier-3' | 'review';

export type Tier = {
  id: TierId;
  label: string;
  /** Inclusive lower bound of GDP per capita (US$). null = no lower bound. */
  minGdp: number | null;
  /** Exclusive upper bound of GDP per capita (US$). null = no upper bound. */
  maxGdp: number | null;
  /** Percentage off paid plans. 0 = list price. null = not set yet (shown as "Rate On Request"). */
  discount: number | null;
  /** Ordering for the "% Discount" column: larger reduction sorts higher. */
  rank: number;
};

/** Suggested bands, for the owner to confirm. Discounts for tier-1 to tier-3 have not been provided yet. */
export const TIERS: Tier[] = [
  { id: 'standard', label: 'Standard', minGdp: 30000, maxGdp: null, discount: 0, rank: 0 },
  { id: 'tier-1', label: 'Tier 1', minGdp: 12000, maxGdp: 30000, discount: null, rank: 1 },
  { id: 'tier-2', label: 'Tier 2', minGdp: 4000, maxGdp: 12000, discount: null, rank: 2 },
  { id: 'tier-3', label: 'Tier 3', minGdp: null, maxGdp: 4000, discount: null, rank: 3 },
  { id: 'review', label: 'Individual Review', minGdp: null, maxGdp: null, discount: null, rank: -1 },
];

export const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;

const tierFor = (gdp: number | null): TierId => {
  if (gdp == null) return 'review';
  if (gdp >= 30000) return 'standard';
  if (gdp >= 12000) return 'tier-1';
  if (gdp >= 4000) return 'tier-2';
  return 'tier-3';
};

export type CountryRow = (typeof RAW_COUNTRIES)[number] & { tier: TierId };

export const COUNTRIES: CountryRow[] = RAW_COUNTRIES.map((c) => ({ ...c, tier: tierFor(c.gdpPerCapita) }));

/** The data year most countries share (shown as the source year). */
export const LATEST_YEAR = (() => {
  const counts = new Map<number, number>();
  COUNTRIES.forEach((c) => c.year && counts.set(c.year, (counts.get(c.year) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
})();

/** Short rate text for a tier, honouring DISCOUNTS_APPROVED. */
export function tierRateText(t: Tier, form: 'short' | 'table' = 'short'): string {
  if (t.id === 'review') return form === 'table' ? 'Reviewed individually' : 'Case by case';
  if (t.discount === 0) return form === 'table' ? '0%' : 'List price';
  if (!DISCOUNTS_APPROVED || t.discount == null) return 'Rate On Request';
  return form === 'table' ? `${t.discount}%` : `${t.discount}% off`;
}
