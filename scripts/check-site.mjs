import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const base = process.argv[2] || 'http://localhost:3000';
const canonical = 'https://www.cascondigital.com';
const manifest = JSON.parse(await readFile(new URL('../data/sitemap-manifest.json',import.meta.url),'utf8'));
const paths = manifest.entries.map(entry => entry.path);
const titles = new Set();
const imageUrls = new Set();
const documents = new Map();
for (const path of paths) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path + ' must load');
  const html = await response.text();
  const document = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  documents.set(path || '/', document);
  for (const match of document.matchAll(/<(?:img|image)[^>]+(?:src|href)="([^"]+)"/g)) imageUrls.add(match[1].replaceAll('&amp;', '&'));
  assert.ok(!/Antigravity|Pause motion|Resume motion/i.test(document), path + ' contains a removed element');
  assert.ok(document.includes('https://wa.me/918281663376?text='), path + ' needs the WhatsApp contact link');
  assert.ok(/<a [^>]*href="https:\/\/cal\.com\/cascon-haw2fz\/15min"[^>]*>Book a 15-minute call/.test(document), path + ' needs a booking link that says what it is');
  const header = document.match(/<header class="site-nav[\s\S]*?<\/header>/)?.[0] || '';
  assert.ok(header.includes('href="https://cal.com/cascon-haw2fz/15min"'), path + ' header button needs to open the booking page');
  for (const label of ['Discuss your project', 'Tell us about your project', 'Discuss the fit for your business']) assert.ok(!document.includes(label), path + ' still sends "' + label + '" to the contact page');
  assert.ok(!document.includes('Work with us'), path + ' still hides the booking link behind a vague name');
  if (['', '/work', '/clients'].includes(path)) for (const name of ['Finewares', 'WearSlept', 'Lumy Dates', 'Citysky Builders']) assert.ok(document.includes(name), path + ' missing ' + name);
  const title = document.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path + ' needs a unique title');
  titles.add(title);
  assert.equal((document.match(/<h1\b/g) || []).length, 1, path + ' needs one visible H1');
  assert.ok(document.includes(`rel="canonical" href="${canonical}${path}"`), path + ' canonical mismatch');
  assert.ok(/<meta name="description" content="[^"]{30,}/.test(document), path + ' description missing');
  assert.ok(!/href="\/careers"|See all roles|Join our network/i.test(document), path + ' still links to hiring');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const organizations = schemas.filter(s => s['@type'] === 'Organization');
  assert.equal(organizations.length,1);
  assert.equal(organizations[0]['@id'],canonical+'/#organization');
  assert.ok(!schemas.some(s=>['Review','AggregateRating','Person'].includes(s['@type'])));
  assert.ok(!document.includes('name="robots" content="noindex'),path+' unexpectedly noindex');
  if(path.startsWith('/services/')) { const service=schemas.find(s=>s['@type']==='Service');assert.ok(service);assert.equal(service.url,canonical+path);assert.equal(service.provider['@id'],canonical+'/#organization');assert.ok(document.includes('aria-label="Breadcrumb"')); }
  if(path.startsWith('/insights/')) {const article=schemas.find(s=>s['@type']==='Article');assert.ok(article);assert.equal(article.author['@id'],canonical+'/#organization');}
  if(path.startsWith('/work/')) assert.ok(schemas.some(s=>s['@type']==='CreativeWork'));

  if (path === '/services') {
    assert.ok(!schemas.some(s => s['@type'] === 'FAQPage'), '/services should not repeat the homepage FAQ');
    assert.equal(schemas.find(s => s['@type'] === 'ItemList').itemListElement.length, 7);
    assert.ok(/₹60,000/.test(document) && /AED 6,000/.test(document), '/services needs the published starting prices');
  }
  if (path === '') {
    const faq = schemas.find(s => s['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 6);
    const open = document.replace(/<details\b[\s\S]*?<\/details>/g, '').replace(/<!-- -->/g, '');
    // The owner chose to keep prices off the open home page. They stay in the questions, on the other pages and in the AI files.
    assert.ok(!/₹60,000|AED 6,000/.test(open), 'Home should not show store prices outside the closed questions');
    assert.equal((document.match(/<details class="faq-item">/g) || []).length, 6);
  }
  for (const schema of schemas) assert.ok(!JSON.stringify(schema).includes('cascon.systems'));
  console.log('PASS', path || '/', title);
}
const internalLinks = new Set();
for (const [path, document] of documents) {
  const ids = [...document.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, path + ' contains duplicate IDs');
  for (const match of document.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), new URL(path, base));
    if (url.origin !== new URL(base).origin) continue;
    internalLinks.add(url.pathname + url.hash);
  }
}
for (const target of internalLinks) {
  const url = new URL(target, base);
  const document = documents.get(url.pathname);
  if (!document) { assert.equal((await fetch(url)).status, 200, target); continue; }
  if (url.hash) assert.ok(document.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), 'Missing anchor ' + target);
}
console.log('PASS', internalLinks.size, 'internal destinations and project/service anchors');
const robot = await (await fetch(base+'/robots.txt')).text();
assert.ok(robot.includes('OAI-SearchBot') && robot.includes(canonical+'/sitemap.xml'));
const sitemap = await (await fetch(base+'/sitemap.xml')).text();
assert.equal((sitemap.match(/<loc>/g)||[]).length, paths.length);
for(const path of paths) assert.ok(sitemap.includes('<loc>'+canonical+path+'</loc>'),'Missing sitemap route '+path);
assert.ok(!sitemap.includes('/careers') && !sitemap.includes('cascon.systems'));
for (const path of ['/llms.txt','/llms-full.txt']) {
  const response = await fetch(base+path);
  assert.ok(response.headers.get('content-type').startsWith('text/plain'));
  const text = await response.text();
  assert.ok(text.includes(canonical+'/services') && !text.includes('cascon.systems'));
  for (const fact of ['₹60,000 to ₹1,50,000','AED 6,000 to AED 12,000','3 to 5 weeks','https://cal.com/cascon-haw2fz/15min',canonical+'/tools/shopify-cost-calculator',canonical+'/tools/cro-audit']) assert.ok(text.includes(fact),path+' is missing '+fact);
}
const careers = await fetch(base+'/careers', {redirect:'manual'});
assert.equal(careers.status, 301);
assert.equal(careers.headers.get('location'), '/about');
assert.equal((await fetch(base+'/missing-page')).status, 404);
console.log('PASS robots, sitemap, AI documents, careers redirect and 404');

for (const src of imageUrls) { const image = await fetch(new URL(src, base)); assert.equal(image.status,200,src); assert.ok(image.headers.get('content-type')?.startsWith('image/'),src); assert.ok((await image.arrayBuffer()).byteLength > 100,src+' is a placeholder'); }
const og = await fetch(base+'/opengraph-image'); assert.equal(og.status,200); assert.ok(og.headers.get('content-type').startsWith('image/png'));
console.log('PASS',imageUrls.size,'responsive image variants and social preview');

for (const path of ['/services/not-a-service','/work/not-a-project','/insights/not-a-guide']) assert.equal((await fetch(base+path)).status,404,path);
const reachable = new Set(['/']);
const queue = ['/'];
while(queue.length) {
 const path=queue.shift(), document=documents.get(path);
 for(const match of (document || '').matchAll(/<a[^>]+href="([^"]+)"/g)) {const url=new URL(match[1].replaceAll('&amp;','&'),new URL(path,base));if(url.origin!==new URL(base).origin || !documents.has(url.pathname) || reachable.has(url.pathname))continue;reachable.add(url.pathname);queue.push(url.pathname);}
}
for(const path of paths)assert.ok(reachable.has(path||'/'),'Orphaned route '+path);
console.log('PASS sitemap completeness, unknown dynamic-route 404s and crawl discovery from home');
