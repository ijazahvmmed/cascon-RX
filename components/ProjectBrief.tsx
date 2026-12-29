'use client';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/constants';
import styles from './ProjectBrief.module.css';

const NEEDS = [
  ['new-store', 'New Shopify store'], ['redesign-cro', 'Redesign or conversion work'], ['migration', 'Move from WooCommerce or another platform'],
  ['ai-media', 'AI product photos or video'], ['marketing', 'Performance marketing'], ['other', 'Something else'],
];
const HEARD = [
  ['google', 'Google search'], ['maps', 'Google Maps'], ['ai-assistant', 'ChatGPT, Gemini, Perplexity or another AI assistant'], ['instagram', 'Instagram'],
  ['linkedin', 'LinkedIn'], ['directory', 'Clutch, Sortlist or another directory'], ['referral', 'Someone recommended you'], ['store-credit', 'Saw your name on a store'], ['other', 'Somewhere else'],
];

/** Prepares a message on the visitor's device. Nothing is posted to or stored by this site. */
export default function ProjectBrief() {
  const [error, setError] = useState('');
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email' ? 'email' : 'whatsapp';
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const need = NEEDS.find(([id]) => id === value('need')), heard = HEARD.find(([id]) => id === value('heard'));
    if (!value('name') || !need || !heard) { setError('Please add your name, what you need and how you heard about us.'); return; }
    setError('');
    const lines = [
      `Hi Cascon, I’m ${value('name')}${value('brand') ? ` from ${value('brand')}` : ''}.`, `I need: ${need[1]}`,
      value('details') && `Details: ${value('details')}`, `I heard about you from: ${heard[1]}`,
    ].filter(Boolean).join('\n');
    window.dispatchEvent(new CustomEvent('cascon:project-brief', { detail: { channel, need: need[0], heard: heard[0] } }));
    if (channel === 'email') location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project brief: ${need[1]}`)}&body=${encodeURIComponent(lines)}`;
    else window.open(`${WHATSAPP_URL.split('?')[0]}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
  };
  return <section className={`shell ${styles.brief}`} id="brief" aria-labelledby="brief-title">
    <div><span className="eyebrow">Project brief</span><h2 id="brief-title">Tell us what you need.</h2><p>A few quick answers. We put them into a message for you to check and send.</p></div>
    <form onSubmit={submit} noValidate>
      <label>Your name<input name="name" autoComplete="name" maxLength={80} required /></label>
      <label><span>Brand or store link <small>optional</small></span><input name="brand" autoComplete="organization" maxLength={160} /></label>
      <label>What do you need?<select name="need" defaultValue="" required><option value="" disabled>Choose one</option>{NEEDS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
      <label>How did you hear about us?<select name="heard" defaultValue="" required><option value="" disabled>Choose one</option>{HEARD.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
      <label className={styles.wide}><span>Anything else? <small>optional</small></span><textarea name="details" rows={3} maxLength={900} placeholder="Products, launch date, budget range or the problem you want solved" /></label>
      <div className={`${styles.wide} ${styles.actions}`}>
        <button type="submit" value="whatsapp" className="pill-button"><Icon name="whatsapp" />Continue in WhatsApp</button>
        <button type="submit" value="email" className="pill-button pill-outline"><Icon name="mail" />Continue by email</button>
      </div>
      <p className={styles.wide} role="status" aria-live="polite">{error || 'Nothing is sent until you press send in WhatsApp or your email app.'}</p>
    </form>
  </section>;
}
