export const HERO_IMAGES = [
  '/images/wide.jpg',
  '/images/site-2.jpg',
  '/images/board.jpg',
  '/images/site-3.jpg',
];

export const PLOT_SIZES = [3, 4, 5, 10, 15, 20, 30, 40, 50, '70+'] as const;

// Indicative range supplied by the client: BDT 20–60 lakh.
// These numbers are not quotations for individual plots.
export const MIN_PLOT_PRICE = 2_000_000;
export const MAX_PLOT_PRICE = 6_000_000;
export const PLOT_PRICE_STEP = 500_000;
export const DEFAULT_PLOT_PRICE = 3_000_000;
export const DOWN_PAYMENT_RATE = 0.33;
