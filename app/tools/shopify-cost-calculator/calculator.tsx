'use client';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { WHATSAPP_URL } from '@/lib/constants';
import { CHECKED, MARKETS, PLANS, SCOPES, money, range, storeCost, type CostInput, type Market, type Plan, type Scope } from '@/lib/store-cost';
import styles from './calculator.module.css';

const START: CostInput = { market: 'india', scope: 'starter', plan: 'basic', extras: 0, orders: 0, value: 0, online: 100, provider: 2 };
const NUMBERS: { name: 'extras' | 'orders' | 'value' | 'online' | 'provider'; label: string; hint: string; max: number; step?: string }[] = [
  { name: 'extras', label: 'Apps and support a month', hint: 'Paid apps, theme updates or a support plan', max: 10000000 },
  { name: 'orders', label: 'Orders a month', hint: 'Your best guess for the first year', max: 1000000 },
  { name: 'value', label: 'Average order value', hint: 'What a customer usually spends', max: 10000000 },
  { name: 'online', label: 'Paid online, %', hint: 'The rest is cash on delivery', max: 100 },
  { name: 'provider', label: 'Payment provider fee, %', hint: 'Ask your provider. 2 is only a starting point', max: 20, step: '0.1' },
];

export default function Calculator() {
  const [input, setInput] = useState<CostInput>(START);
  const [text, setText] = useState<Record<string, string>>({ online: '100', provider: '2' });
  const market = MARKETS[input.market], result = storeCost(input), show = (n: number) => money(n, input.market);
  const set = (patch: Partial<CostInput>) => setInput(current => ({ ...current, ...patch }));
  const message = [`Hi Cascon, I used your store cost calculator.`, `${market.name}, ${SCOPES[input.scope].name.toLowerCase()}, Shopify ${PLANS[input.plan].name}`, `Build: ${range(result.build, input.market)}`, `First year: ${range(result.total, input.market)} before ${market.tax}`, `My store or brand: `].join('\n');
  return <div className={styles.tool}>
    <form onSubmit={event => event.preventDefault()} aria-label="Store cost calculator">
      <fieldset><legend>Where do you sell?</legend><div className={styles.choices}>{(Object.keys(MARKETS) as Market[]).map(id => <label key={id}><input type="radio" name="market" checked={input.market === id} onChange={() => set({ market: id })} /><span>{MARKETS[id].name}</span></label>)}</div></fieldset>
      <fieldset><legend>What kind of store?</legend><div className={styles.cards}>{(Object.keys(SCOPES) as Scope[]).map(id => <label key={id}><input type="radio" name="scope" checked={input.scope === id} onChange={() => set({ scope: id })} /><span><strong>{SCOPES[id].name}</strong>{SCOPES[id].body}</span></label>)}</div></fieldset>
      <fieldset><legend>Which Shopify plan?</legend><div className={styles.choices}>{(Object.keys(PLANS) as Plan[]).map(id => <label key={id}><input type="radio" name="plan" checked={input.plan === id} onChange={() => set({ plan: id })} /><span>{PLANS[id].name}</span></label>)}</div><p className={styles.hint}>{market.planNote} Read on {CHECKED}. <a href={market.source} target="_blank" rel="noopener noreferrer">Check today’s price ↗</a></p></fieldset>
      <fieldset><legend>Running the store <small>optional</small></legend><div className={styles.numbers}>{NUMBERS.map(field => <label key={field.name}>{field.label}<input type="number" inputMode="decimal" min={0} max={field.max} step={field.step ?? '1'} name={field.name} value={text[field.name] ?? ''} placeholder="0" onChange={event => { setText(current => ({ ...current, [field.name]: event.target.value })); set({ [field.name]: Number(event.target.value) || 0 }); }} /><small>{field.hint}</small></label>)}</div></fieldset>
    </form>
    <section className={styles.result} aria-live="polite" aria-label="Your estimate">
      <span className="eyebrow">First year, before {market.tax}</span>
      <p className={styles.total}>{range(result.total, input.market)}</p>
      <dl><div><dt>Store build, once</dt><dd>{range(result.build, input.market)}</dd></div><div><dt>Shopify {PLANS[input.plan].name}, 12 months</dt><dd>{show(result.plan)}</dd></div><div><dt>Apps and support, 12 months</dt><dd>{result.extras ? show(result.extras) : 'Not added yet'}</dd></div><div><dt>Payment fees, 12 months</dt><dd>{result.payments ? show(result.payments) : 'Add orders to see this'}</dd></div></dl>
      <p className={styles.hint}>A planning range, not a quote. Product photos, ads, delivery and translation are extra.</p>
      <a className="pill-button" href={`${WHATSAPP_URL.split('?')[0]}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Ask us about this estimate</a>
    </section>
  </div>;
}
