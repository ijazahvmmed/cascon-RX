import Link from 'next/link';
import ContentIntro from '@/components/ContentIntro';
import ContentCta from '@/components/ContentCta';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/constants';
import { pageMetadata, webPageSchema } from '@/lib/seo';
import { CHECKED, MARKETS, PLANS, SCOPES, range, type Market, type Plan, type Scope } from '@/lib/store-cost';
import Calculator from './calculator';

const path = '/tools/shopify-cost-calculator';
const title = 'Shopify Store Cost Calculator for India and the UAE';
const description = 'Work out what a Shopify store costs in its first year in India or the UAE: the build, the Shopify plan, apps and payment fees. Free, with no sign-up.';
export const metadata = pageMetadata(path, 'Shopify Cost Calculator: India and UAE', description);

const faqs: [string, string][] = [
  ['Where do these prices come from?', `The build ranges are Cascon’s own published prices for India and the UAE. The Shopify plan prices are the ones Shopify listed on ${CHECKED} for yearly payment. The apps, orders and provider fee are your numbers.`],
  ['Why does the plan change my payment fees?', 'Shopify adds its own fee when you use another company for online payments: 2% on Basic, 1% on Grow and 0.6% on Advanced. That comes on top of what your payment provider charges. A store with many online orders can save money on a higher plan.'],
  ['Does cash on delivery cost anything?', 'Shopify’s extra fee doesn’t apply to cash on delivery, so the calculator leaves those orders out of payment fees. Couriers usually charge for collecting cash, and refused parcels cost money too. Ask your courier for both.'],
  ['What isn’t included?', 'Tax, product photos, ads, delivery, translation and a custom domain. Moving from another platform is quoted separately.'],
];

export default function CostCalculatorPage() {
  const software = { '@type': 'WebApplication', '@id': `${SITE_URL}${path}#app`, name: title, url: SITE_URL + path, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': `${SITE_URL}/#organization` } };
  const markets = Object.keys(MARKETS) as Market[];
  return <div className="interior-gradient">
    <ContentIntro title={title} label="Cost calculator" description="Pick a market and a type of store. You’ll see the build price and what the first year costs to run. The sums run in your browser, and we don’t receive your numbers unless you send them." crumbs={[{ name: 'Cost calculator', path }]} />
    <div className="shell content-body">
      <Calculator />
      <section className="content-section"><div className="section-heading"><span className="eyebrow">The numbers behind it</span><h2>Build prices.</h2><p>Before tax. Shopify, paid themes and apps are separate.</p></div>
        <div className="guide-table" role="region" aria-label="Build prices by market" tabIndex={0}><table><thead><tr><th scope="col">Store</th>{markets.map(m => <th scope="col" key={m}>{MARKETS[m].name}</th>)}<th scope="col">What it covers</th></tr></thead><tbody>{(Object.keys(SCOPES) as Scope[]).map(id => <tr key={id}><td>{SCOPES[id].name}</td>{markets.map(m => <td key={m}>{range(MARKETS[m].build[id], m)}</td>)}<td>{SCOPES[id].body}</td></tr>)}</tbody></table></div>
        <h3>Shopify plans, paid yearly</h3>
        <div className="guide-table" role="region" aria-label="Shopify plan prices" tabIndex={0}><table><thead><tr><th scope="col">Plan</th><th scope="col">India, a month</th><th scope="col">UAE, a month</th><th scope="col">Shopify’s fee on other payment providers</th></tr></thead><tbody>{(Object.keys(PLANS) as Plan[]).map(id => <tr key={id}><td>{PLANS[id].name}</td><td>₹{MARKETS.india.plans[id].toLocaleString('en-IN')}</td><td>${Math.round(MARKETS.uae.plans[id] / 3.6725)}</td><td>{PLANS[id].fee}%</td></tr>)}</tbody></table></div>
        <p>Read on Shopify’s <a className="context-link" href={MARKETS.india.source} target="_blank" rel="noopener noreferrer">India</a> and <a className="context-link" href={MARKETS.uae.source} target="_blank" rel="noopener noreferrer">UAE</a> price pages on {CHECKED}. Shopify can change them.</p></section>
      <section className="content-section commercial-faq"><h2>How to read your estimate.</h2><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
      <section className="content-section related-content"><div><h2>Read before you ask for quotes.</h2><Link href="/insights/shopify-website-development-cost-india">Shopify website cost in India →</Link><Link href="/insights/shopify-website-development-cost-dubai">Shopify website cost in Dubai →</Link></div><div><h2>Already have a store?</h2><Link href="/tools/cro-audit">Run the free store audit →</Link><Link href="/services/woocommerce-to-shopify">Move from WooCommerce to Shopify →</Link></div></section>
      <ContentCta title="Want a fixed quote?" />
    </div>
    <JsonLd data={webPageSchema(path, title, description, software)} />
  </div>;
}
