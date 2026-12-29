/** Published planning ranges and Shopify's listed plan prices. Update CHECKED when plan prices are read again. */
export const CHECKED = '29 December 2026';
export type Market = 'india' | 'uae';
export type Scope = 'starter' | 'growth' | 'custom';
export type Plan = 'basic' | 'grow' | 'advanced';

export const STARTER_WEEKS = '3 to 5 weeks';

export const SCOPES: Record<Scope, { name: string; body: string }> = {
  starter: { name: 'Starter store', body: `A configured theme, up to about 100 products, payment, delivery and launch checks. Typically ${STARTER_WEEKS}.` },
  growth: { name: 'Growth store', body: 'Custom sections, up to about 1,000 products, reviews, email flows and analytics. Typically 6 to 10 weeks.' },
  custom: { name: 'Custom build', body: 'Custom development, links to stock or accounting systems, or wholesale prices. Scoped after a call.' },
};
export const MARKETS: Record<Market, { name: string; currency: string; locale: string; tax: string; build: Record<Scope, [number, number | null]>; plans: Record<Plan, number>; planNote: string; source: string }> = {
  india: { name: 'India', currency: 'INR', locale: 'en-IN', tax: 'GST', build: { starter: [60000, 150000], growth: [150000, 400000], custom: [400000, null] }, plans: { basic: 1499, grow: 5599, advanced: 22680 }, planNote: 'Shopify’s listed price for India, paid yearly.', source: 'https://www.shopify.com/in/pricing' },
  uae: { name: 'UAE', currency: 'AED', locale: 'en-AE', tax: 'VAT', build: { starter: [6000, 12000], growth: [12000, 30000], custom: [30000, null] }, plans: { basic: 24 * 3.6725, grow: 69 * 3.6725, advanced: 299 * 3.6725 }, planNote: 'Shopify lists UAE plans in US dollars, paid yearly: $24, $69 and $299 a month. We convert at AED 3.67 to $1.', source: 'https://www.shopify.com/ae/pricing' },
};
export const PLANS: Record<Plan, { name: string; fee: number }> = { basic: { name: 'Basic', fee: 2 }, grow: { name: 'Grow', fee: 1 }, advanced: { name: 'Advanced', fee: 0.6 } };

export interface CostInput { market: Market; scope: Scope; plan: Plan; extras: number; orders: number; value: number; online: number; provider: number }
export interface CostResult { build: [number, number | null]; plan: number; extras: number; payments: number; total: [number, number | null] }

const clean = (n: number, max: number) => Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0;
export function storeCost(input: CostInput): CostResult {
  const market = MARKETS[input.market], build = market.build[input.scope];
  const plan = market.plans[input.plan] * 12, extras = clean(input.extras, 1e7) * 12;
  const paidOnline = clean(input.orders, 1e6) * 12 * clean(input.value, 1e7) * clean(input.online, 100) / 100;
  const payments = paidOnline * (clean(input.provider, 20) + PLANS[input.plan].fee) / 100;
  const running = plan + extras + payments;
  return { build, plan, extras, payments, total: [build[0] + running, build[1] === null ? null : build[1] + running] };
}
export const money = (n: number, market: Market) => new Intl.NumberFormat(MARKETS[market].locale, { style: 'currency', currency: MARKETS[market].currency, maximumFractionDigits: 0 }).format(Math.round(n / 10) * 10).replace(/\u00a0/g, ' ');
export const range = ([low, high]: [number, number | null], market: Market) => high === null ? `From ${money(low, market)}` : `${money(low, market)} to ${money(high, market)}`;
