const assert=require('node:assert/strict');const fs=require('node:fs');const ts=require('typescript');const vm=require('node:vm');
function load(file,modules={},env={}) {const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const ctx={exports:{},require:name=>{assert.ok(name in modules,name);return modules[name];},process:{env},URL,URLSearchParams};vm.runInNewContext(code,ctx);return ctx.exports;}
const {isIndexable}=load('lib/indexing.ts');assert.equal(isIndexable({NODE_ENV:'production'}),true);assert.equal(isIndexable({VERCEL_ENV:'production'}),true);for(const env of [{NODE_ENV:'development'},{VERCEL_ENV:'preview'},{VERCEL_ENV:'development'},{SITE_INDEXABLE:'false',VERCEL_ENV:'production'}])assert.equal(isIndexable(env),false);
const robot=load('app/robots.ts',{'@/lib/constants':{SITE_URL:'https://www.cascondigital.com'},'@/lib/indexing':{INDEXABLE:false}}).default();assert.equal(robot.rules[0].disallow,'/');assert.ok(!robot.sitemap);
const sitemapFn=load('app/sitemap.ts',{'@/lib/indexing':{INDEXABLE:false},'@/lib/sitemap':{getSitemapEntries:()=>{throw Error('Preview should not read public entries');}}}).default;
const {sourceType,contactIntent}=load('lib/analytics.ts');assert.equal(sourceType('https://www.google.co.in/search?q=private'),'organic-search');assert.equal(sourceType('https://www.bing.com/search?q=private'),'organic-search');assert.equal(sourceType('https://chatgpt.com/'),'ai-referral');assert.equal(sourceType('https://www.google.com/','?gclid=private'),'paid-campaign');assert.equal(sourceType('','?utm_medium=cpc'),'paid-campaign');assert.equal(sourceType('','?utm_medium=email'),'campaign');assert.equal(sourceType('https://evilgoogle.com/'),'other-referral');assert.equal(sourceType(''),'direct');assert.equal(contactIntent('/work','https://cal.com/example'),null);for(const url of ['mailto:private@example.com','tel:+9100000','https://wa.me/9100000?text=private']){const event=contactIntent(url,'https://cal.com/example');assert.equal(event.event,'Contact intent');assert.ok(!JSON.stringify(event).includes('private'));}assert.equal(contactIntent('https://cal.com/example?utm_source=test','https://cal.com/example').event,'Booking intent');
assert.equal(sourceType('', '?utm_source=chatgpt.com'), 'ai-referral');
assert.equal(sourceType('', '?utm_source=chatgpt.com&utm_medium=cpc'), 'paid-campaign');
assert.equal(sourceType('https://copilot.com/'), 'ai-referral');
assert.equal(sourceType('https://chat.openai.com/'), 'ai-referral');
assert.equal(sourceType('https://chatgpt.com.evil.example/', '?utm_source=chatgpt.com.evil.example'), 'other-referral');
{
  const { aiEngine, whatsappHref } = load('lib/analytics.ts');
  assert.equal(aiEngine('https://chatgpt.com/'), 'chatgpt');
  assert.equal(aiEngine('', '?utm_source=chatgpt.com'), 'chatgpt');
  assert.equal(aiEngine('https://www.perplexity.ai/search'), 'perplexity');
  assert.equal(aiEngine('https://notchatgpt.com/'), 'none');
  assert.equal(aiEngine(''), 'none');
  const wa = whatsappHref('https://wa.me/9100000?text=Hi', '/shopify-agency/dubai', 'www.example.com');
  assert.equal(new URL(wa).searchParams.get('text'), 'Hi\n\nPage: www.example.com/shopify-agency/dubai');
  assert.equal(whatsappHref(wa, '/contact', 'www.example.com'), wa);
  assert.equal(whatsappHref('https://evil.example/?text=Hi', '/contact', 'www.example.com'), 'https://evil.example/?text=Hi');
}
(async()=>{assert.equal((await sitemapFn()).length,0);const config=(await import('../next.config.mjs')).default;const before=process.env.SITE_INDEXABLE;try{process.env.SITE_INDEXABLE='false';const headers=await config.headers();assert.ok(headers[0].headers.some(h=>h.key==='X-Robots-Tag'&&h.value.includes('noindex')));}finally{if(before===undefined)delete process.env.SITE_INDEXABLE;else process.env.SITE_INDEXABLE=before;}console.log('PASS preview indexability policy, crawler restrictions, header policy and privacy-conscious intent classification');})().catch(error=>{console.error(error);process.exitCode=1;});
