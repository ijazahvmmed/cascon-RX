import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import CaseCard from '@/components/CaseCard';
import ContentCta from '@/components/ContentCta';
import JsonLd from '@/components/JsonLd';
import { commercialServices } from '@/data/commercial-services';
import { services } from '@/data/services';
import { allWorkCards } from '@/data/work';
import { SITE_URL } from '@/lib/constants';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/services', 'Shopify Stores and AI Product Images', 'One team builds the Shopify store and makes the product images in it. See where to start, published prices and typical timing for India and the UAE.');

const starts: { need: string; label: string; href: string; price: string; time: string }[] = [
  { need: 'You need a first store', label: 'Shopify development', href: '/services/shopify-development', price: 'From ₹60,000 in India or AED 6,000 in the UAE', time: '3 to 5 weeks' },
  { need: 'Your store looks dated or is hard to edit', label: 'Shopify redesign', href: '/services/shopify-redesign', price: 'Quoted after a review of the store', time: 'Timing agreed in the quote' },
  { need: 'You get visits but few orders', label: 'Shopify CRO', href: '/services/shopify-cro', price: 'Free audit tool, then quoted by scope', time: 'Timing agreed in the quote' },
  { need: 'You sell on WooCommerce', label: 'WooCommerce to Shopify', href: '/services/woocommerce-to-shopify', price: 'Most moves in India: ₹40,000 to ₹2,00,000', time: '2 to 6 weeks' },
  { need: 'Your product pictures are weak or don’t match', label: 'AI product photography', href: '/services/ai-product-photography', price: 'Quoted once we’ve seen your photos', time: 'A sample first, then the set' },
  { need: 'You need product videos for the store or ads', label: 'AI video production', href: '/services/ai-video-production', price: 'Quoted from the story and length', time: 'A storyboard first, then the film' },
  { need: 'You’re ready to pay for traffic', label: 'Performance marketing', href: '/services/performance-marketing', price: 'Fee quoted after a look at your accounts', time: 'Reviewed every month' },
];
const together: [string, string][] = [
  ['The page is planned around the pictures.', 'We decide how many images a product needs, and in which shape and order, before anyone makes them. The page template and the pictures then fit each other.'],
  ['Missing photos show up early.', 'One team has the product list and the shot list, so you hear which products still need photos before the build starts, not the week before launch.'],
  ['The ad and the product page agree.', 'We can cut the same images and videos for Meta, Google and TikTok, so a shopper lands on the product they saw in the ad.'],
];
const steps: [string, string][] = [
  ['List', 'Send us your products and the photos you have. We mark which photos are good enough and which products need new ones.'],
  ['Agree', 'You see the page design and a sample image. We don’t make the full set until you’ve approved both.'],
  ['Make and launch', 'We build the store and the images side by side, checking each image against your real product. Then we test buying on a phone and show your team how to edit the store.'],
];
const faqs: [string, string][] = [
  ['Do I have to take the store and the images together?', 'No. Many projects are only a store, a redesign or a set of images. Taking both helps most when you’re launching, or when your current pictures are holding back the pages.'],
  ['Can you use the product photos I already have?', 'Yes, if they’re sharp, true in colour and show the whole product. We look at them first. Good photos can go straight into the store, and they’re also what we work from when we make new scenes.'],
  ['What does a store with product images cost?', 'The store follows our published ranges, from ₹60,000 in India or AED 6,000 in the UAE before tax. The images depend on how many products and shots you need, so we quote them after seeing your list and photos.'],
  ['When should I book a real photo shoot instead?', 'For sheer or heavily textured fabric, fine jewellery, exact fit claims, or products with no usable photo. We tell you at the brief stage, and we can still build the store around your shoot.'],
];
const projects = ['finewares', 'slept-club', 'hanbee'].flatMap(slug => allWorkCards.filter(p => p.slug === slug));
const more = services.filter(s => ['seo-aeo', 'automation', 'content-strategy'].includes(s.id));

export default function ServicesPage() {
  return <div className="interior-gradient">
    <PageIntro label="Services" path="/services" title={<>Your Shopify store and its product images, from one team.</>} description="Cascon builds Shopify stores, makes the product photos and videos that go in them, and runs the ads that bring buyers. Take one service or the whole job. We work with ecommerce brands in India and the UAE." />
    <div className="shell content-body">
      <section className="content-section" id="shopify"><div className="section-heading"><span className="eyebrow">Where to start</span><h2>Find your situation.</h2><p>Prices exclude GST or VAT, and Shopify, theme and app subscriptions.</p></div>
        <div className="guide-table stack-table" role="region" aria-label="Services by situation" tabIndex={0}><table><thead><tr><th scope="col">Your situation</th><th scope="col">Start with</th><th scope="col">Price</th><th scope="col">Typical time</th></tr></thead><tbody>{starts.map(s => <tr key={s.href}><td>{s.need}</td><td><Link href={s.href}>{s.label}</Link></td><td>{s.price}</td><td>{s.time}</td></tr>)}</tbody></table></div>
        <p><Link className="context-link" href="/tools/shopify-cost-calculator">Work out a store’s first-year cost →</Link></p><p><Link className="context-link" href="/tools/cro-audit">Already selling? Run the free store audit →</Link></p></section>
      <section className="content-section" id="ai-media"><div className="section-heading"><span className="eyebrow">Store and images together</span><h2>Why one team helps.</h2></div><ul className="process-list">{together.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul></section>
      <section className="content-section"><div className="section-heading"><span className="eyebrow">Selected work</span><h2>Stores where we did both.</h2></div><div className="case-grid content-projects">{projects.map(p => <CaseCard key={p.name} {...p} />)}</div></section>
      <section className="content-section"><div className="section-heading"><span className="eyebrow">How it runs</span><h2>From product list to launch.</h2></div><ol className="process-list">{steps.map(([title, body], i) => <li key={title}><span className="eyebrow">0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol></section>
      <section className="content-section"><div className="section-heading"><span className="eyebrow">Around the store</span><h2>Also part of the work.</h2></div><ul className="process-list">{more.map(s => <li key={s.id} id={s.id}><h3>{s.name}</h3><p>{s.description}</p></li>)}</ul></section>
      <section id="collaboration-models" className="content-section"><div className="section-heading"><span className="eyebrow">How we work together</span><h2>One project, or every month.</h2></div><div className="detail-grid"><section><h3>A defined project</h3><p>A clear brief, scope, quote and milestones. A good fit for a store launch, redesign, migration or set of images.</p></section><section><h3>An ongoing collaboration</h3><p>A shared plan for regular improvements, new images or ads, with priorities reviewed together.</p></section></div></section>
      <section className="content-section commercial-faq"><h2>Questions before you start.</h2><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
      <ContentCta />
    </div>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: commercialServices.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', '@id': `${SITE_URL}/services/${s.slug}#service`, name: s.name, description: s.description, url: `${SITE_URL}/services/${s.slug}`, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: ['India', 'United Arab Emirates'] } })) }} />
  </div>;
}
