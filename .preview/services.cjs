const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe'});
try{
const assert=require('node:assert/strict'),urls=["/services/managed-services","/services/server-monitoring","/services/data-migration","/services/security-audits","/services/soc-as-a-service","/services/network-operations","/services/remote-hands","/solutions/cloud-migration","/solutions/cyber-security"],base='http://127.0.0.1:5182';
const ctx=await b.newContext({reducedMotion:'reduce',viewport:{width:1440,height:920}});
await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
let errors=[];ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
const ref=await ctx.newPage(),draft=await ctx.newPage(),board=await ctx.newPage();
const titles=new Set,descs=new Set;
async function visit(p,path){
let res=await p.goto(base+path,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200);
await p.waitForSelector('main h1');await p.evaluate(()=>document.fonts.ready);
assert.equal(await p.locator('h1').count(),1);
assert.deepEqual(await p.locator('footer div:has(> h3:text-is("Services")) a').evaluateAll(a=>a.map(l=>l.pathname)),urls);
if(p===draft){
assert.equal((await res.text()).match(/<details/g)?.length,5);
assert.equal(await p.locator('meta[name=robots]').getAttribute('content'),'noindex');
titles.add(await p.title());descs.add(await p.locator('meta[name=description]').getAttribute('content'));
let links=await p.locator('main h3 a').evaluateAll(a=>a.map(l=>l.pathname));assert.equal(new Set(links).size,3);assert(links.every(l=>urls.includes(l)&&l!==path));
assert.equal(await p.locator('main a[href="https://www.netforchoice.com/contact.php"]').count(),4);
}}
async function styles(p,width){
await p.setViewportSize({width,height:920});
return p.evaluate(async()=>{await document.fonts.ready;
let out={};for(let selector of ['main h1','main h2','main h3','main .eyebrow','main h1+p','main h1+p+div a:first-child','main h1+p+div a:last-child','main .container-x','main li:has(>h3)','main section:has(details)','main summary']){
let s=getComputedStyle(document.querySelector(selector));out[selector]=['fontFamily','fontSize','lineHeight','letterSpacing','fontWeight','backgroundColor','color','borderRadius','border','padding','marginTop','boxShadow','gap'].map(k=>s[k]);}
if(document.body.scrollWidth>innerWidth||document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+innerWidth);
return out;});
}
await visit(ref,urls.at(-1));const refs={};for(const w of [375,768,1024,1440])refs[w]=await styles(ref,w);
await ref.waitForTimeout(1300);
const shot=async p=>(await p.screenshot()).toString('base64');const home=await shot(ref);
for(let path of urls.slice(0,-1)){
await visit(draft,path);
for(const w of [375,768,1024,1440]){const actual=await styles(draft,w);for(const k in actual)assert.deepEqual(actual[k],refs[w][k],path+' '+w+' '+k+' '+JSON.stringify([actual[k],refs[w][k]]))}
await draft.waitForTimeout(1250);const slug=path.split('/').pop();
await board.setContent('<body style="margin:0;display:flex">'+[home,await shot(draft)].map(n=>'<img width="720" height="460" src="data:image/png;base64,'+n+'">').join(''));
await board.screenshot({path:'.preview/'+slug+'.png',clip:{x:0,y:0,width:1440,height:460}});
const sig=draft.locator('main section').nth(2);await sig.scrollIntoViewIfNeeded();await draft.waitForTimeout(700);
await sig.screenshot({path:'.preview/'+slug+'-section.png'});
const summary=draft.locator('summary').first();await summary.press('Enter');assert.equal(await draft.locator('details[open]').count(),1);await summary.press('Space');assert.equal(await draft.locator('details[open]').count(),0);
console.log('PASS',path)}
assert.equal(titles.size,8);assert.equal(descs.size,8);assert.deepEqual(errors,[]);
await draft.setViewportSize({width:375,height:900});
await draft.getByLabel('Open menu',{exact:true}).click();
await draft.getByRole('button',{name:'Enterprise Services',exact:true}).click();
for(const i of [1,4,8])assert.equal(await draft.locator('aside a[href="'+urls[i]+'"]').count(),1);
await draft.keyboard.press('Escape');
await ref.getByRole('button',{name:'Enterprise Services',exact:true}).press('Enter');
await ref.waitForTimeout(350);await ref.keyboard.press('End');
for(const i of [4,8])assert.equal(await ref.locator('#mega-panel a[href="'+urls[i]+'"]').count(),1);
await ref.getByRole('tab',{name:'Automate'}).hover();await ref.waitForTimeout(200);
assert.equal(await ref.locator('#mega-panel a[href="'+urls[1]+'"]').count(),1);
console.log('PASS mobile and desktop service links')
}finally{await b.close()}
})()

