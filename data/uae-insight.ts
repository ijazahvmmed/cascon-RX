import type { Insight } from './insights';

export const uaeInsight: Insight = {
  slug: 'uae-shopify-product-pages-study',
  title: 'What 40 UAE Shopify Stores Tell Shoppers Before Checkout',
  seoTitle: 'UAE Shopify Product Page Study (40 Stores)',
  summary: 'We read one product page on each of 40 UAE Shopify stores. On 18 of them, we found no delivery time on the page. On 16, we found nothing about returns.',
  description: 'A one-day check of 40 UAE Shopify stores: how many show delivery times, returns, Tabby or Tamara, cash on delivery and Arabic before checkout.',
  category: 'Storefront research',
  published: '2026-12-29',
  reader: 'For founders and ecommerce managers selling on Shopify in the UAE.',
  relatedServices: ['shopify-cro', 'shopify-development'],
  relatedArticles: ['shopify-website-development-cost-dubai'],
  cta: 'See what your own product pages leave out.',
  sections: [
    {
      id: 'results',
      title: 'What we found',
      paragraphs: [
        'Every store in the study priced in dirhams and ran on Shopify. We looked at the first product each store linked from its homepage, on 29 December 2026.',
      ],
      table: {
        columns: ['On the store', 'Found', 'Share of 40'],
        rows: [
          ['Refund policy page at Shopify’s standard address', '37', '93%'],
          ['Returns or exchanges mentioned on the product page', '24', '60%'],
          ['Tabby or Tamara named in the product page code', '24', '60%'],
          ['Delivery time stated on the product page', '22', '55%'],
          ['Arabic version with mostly or partly Arabic text', '16', '40%'],
          ['Review rating that search engines can read', '9', '23%'],
          ['Cash on delivery named on the product page', '4', '10%'],
        ],
      },
    },
    {
      id: 'delivery-returns',
      title: 'Delivery and returns are the common gap',
      paragraphs: [
        'Twelve of the 40 product pages showed neither a delivery time nor anything about returns. Eighteen showed both.',
        'The answer usually exists. Fourteen stores had a refund policy page but did not mention returns beside the product, so a shopper has to go to the footer to find it.',
        'Menus, footers and site-wide banners were left out of this count, so a store that only gives its delivery time in the top bar counts as not found.',
      ],
      checks: [
        ['Delivery', 'Write the time for Dubai and for the other Emirates next to the button. “Dubai: next day. Other Emirates: 2 to 3 days” is enough, if it is true.'],
        ['Returns', 'Put the number of days and who pays for the return in one line, then link to the full policy.'],
        ['Search results', 'Google can read shipping and return details from product markup. Add them once the visible text is right, and keep the two the same.'],
      ],
    },
    {
      id: 'payments',
      title: 'Tabby is far more common than Tamara',
      paragraphs: [
        'Tabby was named on 22 product pages and Tamara on seven. Five stores named both.',
        'Only four stores named cash on delivery on the product page. Others may offer it at checkout, which we did not open. If you accept it, say so before the shopper gets there.',
      ],
    },
    {
      id: 'arabic',
      title: 'Two in five stores had a working Arabic version',
      paragraphs: [
        'We counted a store when its Arabic page loaded and at least a quarter of its words were in Arabic. Sixteen stores passed.',
        'Two more had an Arabic address that still showed almost all of its text in English. Check yours by opening it on a phone and reading the product page through to the cart, because a language switch can load before the translation is finished.',
      ],
    },
    {
      id: 'content',
      title: 'Many product pages are thin',
      paragraphs: [
        'More than half of the products (23) had four images or fewer, and five had only one. Seventeen descriptions were under 50 words long, and four were empty or close to it.',
        'Some stores keep details in tabs outside the description, so a short description does not always mean a short page. It does mean that a shopping feed or an AI assistant that reads the description gets very little to work with.',
      ],
    },
    {
      id: 'check-yours',
      title: 'Check your own page in five minutes',
      paragraphs: [
        'Open your best-selling product on a phone and try to answer these without leaving the page.',
      ],
      checks: [
        ['When will it arrive?', 'A number of days for Dubai and for the other Emirates.'],
        ['Can I send it back?', 'How many days, and who pays.'],
        ['How can I pay?', 'Cards, Tabby or Tamara, and cash on delivery if you take it.'],
        ['Can I read it in Arabic?', 'The product, size and delivery details, as well as the menu.'],
      ],
      link: ['Run the free store check', '/tools/cro-audit'],
    },
  ],
  sources: [
    ['Google: product markup with shipping and returns', 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing'],
    ['Google: return policy markup', 'https://developers.google.com/search/docs/appearance/structured-data/return-policy'],
    ['Google: shipping policy markup', 'https://developers.google.com/search/docs/appearance/structured-data/shipping-policy'],
  ],
  research: {
    methodology: 'A script read the homepage, one product page, the Arabic address and the refund policy page of each store on 29 December 2026. It identified itself as a study bot, followed robots.txt and did not try to get past a block. Pages were read as the store sent them, without running scripts, so “not found” means not found in that version of the page. We compared ten randomly chosen stores with the saved page text by eye. A further measure, WhatsApp links, was wrong on more than one of the ten and was dropped.',
    sample: 'We checked 97 store addresses. They came from UAE Shopify agencies’ public portfolios, brand lists in The National, Harper’s Bazaar Arabia and other UAE publications, and shopping searches. Forty met every rule: the store loaded, ran on Shopify, priced in AED and had a product page to read. Most of the rest priced in another currency or did not run on Shopify.',
    findings: [
      'Delivery time on the product page: 22 of 40. Returns or exchanges on the product page: 24 of 40. Both: 18. Neither: 12.',
      'Tabby: 22 of 40. Tamara: 7 of 40. Either: 24 of 40.',
      'The middle product had four images and a description of 60 words.',
    ],
    limitations: 'This is one product per store on one day, read from outside the UAE. It is not a random sample. Many of the stores work with an agency or have been in the press, so the results may not match the average UAE store. We did not open checkout, measure sales or test whether any gap changes them. Cascon Digital ran the study and sells Shopify services. None of the 40 is on our published client list. We do not name the stores because one product page is not a fair review of a business.',
    downloads: [],
    versions: [{ date: '2026-12-29', changes: 'First version.' }],
  },
};
