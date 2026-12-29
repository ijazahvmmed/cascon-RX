import Image from 'next/image';
import Link from 'next/link';
import ClientLogoGrid from '@/components/ClientLogoGrid';
import Toolkit from '@/components/Toolkit';
import FeaturedProjects from '@/components/FeaturedProjects';
import VideoShowcase from '@/components/VideoShowcase';
import Icon from '@/components/Icon';
import { commercialServices } from '@/data/commercial-services';
import { services } from '@/data/services';
import { allWorkCards } from '@/data/work';
import { CONTACT_EMAIL } from '@/lib/constants';
import { serviceHref } from '@/lib/links';
import { MARKETS, STARTER_WEEKS, range } from '@/lib/store-cost';
import CaseCard from '@/components/CaseCard';
import MorphButton from '@/components/MorphButton';
import ScrollReveal from '@/components/ScrollReveal';
import HeroMedia from '@/components/HeroMedia';
import Faq from '@/components/Faq';

const allWork = allWorkCards;
const featured = ['Finewares', 'WearSlept', 'Lumy Dates', 'Citysky Builders', 'Bagus', 'Vibezon'].map(name => allWork.find(work => work.name === name)!);

export default function Home() {
  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <HeroMedia /><div className="hero-shade" />
      <div className="hero-copy"><h1 id="home-title">Cascon is a Shopify agency working across design, AI media, marketing and ecommerce growth.</h1><div className="hero-locations"><Link href="/contact#bangalore"><Icon name="pin" /> Bangalore</Link><Link href="/contact#dubai"><Icon name="pin" /> Dubai</Link><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div></div>
    </section>
    <div className="home-gradient">
      <section className="home-statement shell"><ScrollReveal><h2>We’re building a <strong>benchmark agency</strong> to help ambitious brands look better. And sell more.</h2><p className="home-price">A starter Shopify store costs {range(MARKETS.india.build.starter, 'india')} in India or {range(MARKETS.uae.build.starter, 'uae')} in the UAE, before tax. It typically takes {STARTER_WEEKS}. <Link href="/tools/shopify-cost-calculator">Work out your cost</Link></p><MorphButton href="/about" label="About us" /></ScrollReveal></section>
      <section className="home-work shell" aria-label="Selected Shopify and creative projects"><div className="case-grid">{featured.map(work => <ScrollReveal key={work.name}><CaseCard {...work} /></ScrollReveal>)}</div><div className="center-action"><MorphButton href="/work" label="More work" /></div></section>
      <section className="home-clients shell" aria-labelledby="clients-title"><ScrollReveal><h2 id="clients-title">We work with <strong>ambitious brands</strong><br />in India, the UAE and beyond.</h2></ScrollReveal><ClientLogoGrid /><Toolkit /><div className="center-action"><MorphButton href="/clients" label="Our clients" /></div></section>
    </div>
    <FeaturedProjects />
    <VideoShowcase />
    <section className="home-services shell section-space"><ScrollReveal><h2>We build stores, content<br />and the connections<br />that help brands grow.</h2><p>Great ecommerce brings the whole picture together. From the first impression to the next order, we connect strategy, Shopify development and creative production.</p></ScrollReveal><ScrollReveal><span className="eyebrow">Services</span><ul>{services.map(service => <li key={service.id}><Link href={serviceHref(service.id)} className="service-link"><span className="service-link__label"><span className="service-link__text">{service.name}</span><span className="service-link__measure" aria-hidden="true">{service.name}</span></span></Link></li>)}</ul><MorphButton href="/services" label="All services" /><nav className="service-specialisms" aria-label="Specialist Shopify and creative services">{commercialServices.map(s => <Link href={'/services/' + s.slug} key={s.slug}>{s.name}</Link>)}</nav></ScrollReveal></section>
    <section className="image-ribbon" aria-label="A closer look at our work">{featured.slice(0, 4).map((work, i) => <Link href="/work" key={work.name} className={`ribbon-image ribbon-${i}`}><Image src={work.image} alt={`${work.name} brand creative`} fill sizes="(max-width: 640px) 46vw, 25vw" /></Link>)}</section>
    <Faq />
  </>;
}
