export function projectId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export function serviceHref(tag: string) {
  const pages: Record<string, string> = {
    shopify: '/shopify-development', cro: '/shopify-cro', 'ai-media': '/ai-video-production', 'ai-photography': '/ai-product-photography',
    content: '#content-strategy', 'content-strategy': '#content-strategy', 'performance-marketing': '/performance-marketing',
    automation: '#automation', 'seo-aeo': '#seo-aeo',
  };
  return `/services${pages[tag] ?? ''}`;
}
