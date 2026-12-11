// Balanced card grids: pick the column count from the number of cards so no row ends with a lone
// card stuck on the left. Every card grid on public pages should use this instead of fixed
// `sm:grid-cols-2 lg:grid-cols-3` classes.
//
//   2 → 2 columns · 3 → 3 · 4 → 2×2, then 4 across on wide screens · 5 → 3 + 2 · 6 → 3 × 2
//   7 → 4 + 3 · 8 → 4 × 2 · 9 → 3 × 3 · 10 → 4 + 3 + 3 (fullest last row wins)
//
// `orphans`:
//   'fill'   (default) cards in a short last row share its width (good for text cards)
//   'center' cards in a short last row keep their width and are centred (good for image cards)
//
// Phones get one column; tablets (md) two, where an odd last card fills (or is centred in) the row.

/** Static class strings so Tailwind can see them. 12-column grid; spans per breakpoint. */
const MD = { 6: 'md:col-span-6', 12: 'md:col-span-12' } as const;
const LG = { 4: 'lg:col-span-4', 6: 'lg:col-span-6', 12: 'lg:col-span-12' } as const;
const XL = { 3: 'xl:col-span-3', 4: 'xl:col-span-4', 6: 'xl:col-span-6', 12: 'xl:col-span-12' } as const;
// Centring a short last row: start columns that centre `rem` items of width `span`.
const LG_START = { 3: 'lg:col-start-3', 5: 'lg:col-start-5' } as const;
const XL_START = { 2: 'xl:col-start-2', 4: 'xl:col-start-4', 5: 'xl:col-start-5' } as const;
const MD_START_CENTER = 'md:col-start-4';
// Undo a start when the md rule set one but the wide layout does not want it.
const LG_RESET = 'lg:col-start-auto';
const XL_RESET = 'xl:col-start-auto';

export type GridOptions = { max?: 2 | 3 | 4; orphans?: 'fill' | 'center'; gap?: string };

export function columnsFor(n: number, max: 2 | 3 | 4 = 4): number {
  if (n <= 1) return 1;
  if (n === 2 || max === 2) return 2;
  if (n === 3) return 3;
  if (n === 4) return max >= 4 ? 4 : 2;
  const options = ([3, 4] as const).filter((c) => c <= max);
  let best: number = options[0];
  let bestFull = -1;
  for (const c of options) {
    const rem = n % c;
    const full = rem === 0 ? 1 : rem / c;
    if (full > bestFull) { best = c; bestFull = full; }
  }
  return best;
}

export function balancedGrid(n: number, opts: GridOptions = {}) {
  const { max = 4, orphans = 'fill', gap = 'gap-4' } = opts;
  const cols = columnsFor(n, max);
  const container = `grid grid-cols-12 ${gap}`;

  const item = (i: number): string => {
    const cls: string[] = ['col-span-12'];
    if (n <= 1) return cls.join(' ');
    // Tablet: two columns; an odd last card fills the row or is centred at half width.
    const lastOdd = n % 2 === 1 && i === n - 1;
    if (lastOdd && orphans === 'center') cls.push(MD[6], MD_START_CENTER);
    else cls.push(lastOdd ? MD[12] : MD[6]);
    if (cols === 2) return cls.join(' ');

    const rem = n % cols;
    const inLast = rem > 0 && i >= n - rem;
    const idxInLast = i - (n - rem);
    if (cols === 3) {
      if (!inLast) cls.push(LG[4], LG_RESET);
      else if (orphans === 'fill') cls.push(LG[(12 / rem) as 6 | 12], LG_RESET);
      else {
        cls.push(LG[4]);
        // rem 1 → start 5; rem 2 → first starts at 3, second follows.
        if (idxInLast === 0) cls.push(LG_START[(rem === 1 ? 5 : 3) as 3 | 5]); else cls.push(LG_RESET);
      }
    } else {
      // Four across from xl; between md and xl the two-column rule above applies.
      if (!inLast) cls.push(XL[3], XL_RESET);
      else if (orphans === 'fill') cls.push(XL[(12 / rem) as 4 | 6 | 12], XL_RESET);
      else {
        cls.push(XL[3]);
        // rem 1 → start 5 (≈ centre); rem 2 → start 4; rem 3 → start 2.
        if (idxInLast === 0) cls.push(XL_START[(rem === 1 ? 5 : rem === 2 ? 4 : 2) as 2 | 4 | 5]); else cls.push(XL_RESET);
      }
    }
    return cls.join(' ');
  };

  return { container, item, cols };
}
