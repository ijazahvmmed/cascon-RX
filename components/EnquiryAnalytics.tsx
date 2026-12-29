'use client';
import { useEffect } from 'react';
import { CAL_LINK, PLAUSIBLE_DOMAIN } from '@/lib/constants';
import { aiEngine, contactIntent, sourceType, whatsappHref } from '@/lib/analytics';
type Properties = Record<string,string>;
type Plausible = ((name: string, options?: { props?: Properties }) => void) & { q?: unknown[][] };
declare global { interface Window { plausible?: Plausible; } }
export default function EnquiryAnalytics({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    if (!enabled || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)) return;
    if (!window.plausible) { const queued: Plausible = (name, options) => { (queued.q ||= []).push([name,options]); }; window.plausible = queued; }
    // Only a public path and a broad referral category are retained. No queries or contact details.
    let landing = { path: location.pathname, source: sourceType(document.referrer,location.search), engine: aiEngine(document.referrer,location.search) };
    try {
      const stored = sessionStorage.getItem('cascon:landing');
      if (stored) { const parsed = JSON.parse(stored); if (typeof parsed.path === 'string' && /^\/[a-z0-9/-]*$/i.test(parsed.path) && ['organic-search','ai-referral','other-referral','direct','paid-campaign','campaign'].includes(parsed.source)) landing = { path: parsed.path, source: parsed.source, engine: /^[a-z]{4,12}$/.test(parsed.engine) ? parsed.engine : 'none' }; }
      else sessionStorage.setItem('cascon:landing',JSON.stringify(landing));
    } catch { /* Measurement still works without storage. */ }
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.hasAttribute('data-cro-booking')) return;
      const path = location.pathname;
      const intent = contactIntent(link.getAttribute('href') || '', CAL_LINK);
      if (!intent && (path.startsWith('/work/') || path.startsWith('/insights/'))) {
        const destination = new URL(link.href);
        if (destination.origin === location.origin && /^\/services\/[a-z0-9-]+$/.test(destination.pathname)) {
          window.plausible?.('Editorial service click', { props: { content_path: path, service_path: destination.pathname } });
        }
      }
      if (intent) {
        const props = { channel: intent.channel, landing_path: landing.path, source_type: landing.source, ai_engine: landing.engine, content_path: location.pathname };
        if (intent.channel === 'whatsapp') link.href = whatsappHref(link.href, location.pathname, PLAUSIBLE_DOMAIN);
        window.plausible?.(intent.event, { props });
        window.dispatchEvent(new CustomEvent('cascon:enquiry-intent', { detail: props }));
      }
    };
    // The project brief on the contact page reports its own completed hand-off. No answers other than the two choices are kept.
    const brief = (event: Event) => {
      const { channel, need, heard } = (event as CustomEvent<Properties>).detail;
      const props = { channel, need, heard, landing_path: landing.path, source_type: landing.source, ai_engine: landing.engine, content_path: location.pathname };
      window.plausible?.('Project brief', { props });
      window.dispatchEvent(new CustomEvent('cascon:enquiry-intent', { detail: { ...props, channel: 'brief-' + channel } }));
    };
    document.addEventListener('click',click);
    window.addEventListener('cascon:project-brief',brief);
    return () => { document.removeEventListener('click',click); window.removeEventListener('cascon:project-brief',brief); };
  },[enabled]);
  return null;
}
