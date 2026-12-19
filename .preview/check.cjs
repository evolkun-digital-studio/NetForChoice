const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe'});
try{
const p=await b.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log(e.message.slice(0,140)));
await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1')?r.continue():r.abort());
for(let path of ['','solutions/cyber-security']){
const res=await p.goto('http://127.0.0.1:5182/'+path,{waitUntil:'domcontentloaded',timeout:60000});
console.log(res.status(),(await res.text()).match(/<details/g)?.length,await p.title());
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(3200);
await p.screenshot({path:'.preview/'+(path?'security':'home')+'.png'});
}
console.log(await p.evaluate(()=>[document.querySelectorAll('h1').length,document.querySelectorAll('details').length,document.querySelectorAll('tr').length,document.querySelector('script[type="application/ld+json"]')?.textContent.slice(0,100),document.querySelector('h1')?.getBoundingClientRect().height]));
const compare=await b.newPage({viewport:{width:1920,height:640}});
await compare.setContent('<body style="margin:0;display:flex">'+['home','security'].map(n=>'<img width="960" src="data:image/png;base64,'+fs.readFileSync('.preview/'+n+'.png').toString('base64')+'">').join(''));
await compare.screenshot({path:'.preview/comparison.png'});
for(let width of [1440,1024,768,375]){
await p.setViewportSize({width,height:900});
console.log(width,await p.evaluate(()=>[document.body.scrollWidth,...Array.from(document.querySelectorAll('main *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('table')).map(e=>e.tagName).slice(0,5)]));
if(width===375)await p.screenshot({path:'.preview/mobile.png'});
const trigger=p.getByRole('button',{name:'Enterprise Services',exact:true});
if(width===1440){await trigger.press('Enter');await p.waitForTimeout(300);await p.keyboard.press('End');console.log(await p.evaluate(()=>document.activeElement.textContent));await p.keyboard.press('Escape')}
else{await p.getByLabel('Open menu',{exact:true}).click();await p.waitForTimeout(300);if(await trigger.getAttribute('aria-expanded')==='false')await trigger.click();console.log(await p.locator('aside a[href="/solutions/cyber-security"]').count());await p.keyboard.press('Escape');await p.waitForTimeout(400)}
}
await p.locator('main [role=tab]').first().press('ArrowDown');await p.waitForTimeout(350);console.log(await p.locator('main [role=tabpanel]:visible').innerText());await p.locator('summary').first().press('Enter');console.log('faq',await p.locator('details[open]').count());
await p.evaluate(async()=>Promise.all(Array.from(document.querySelectorAll('main img')).map(i=>{i.loading='eager';return i.decode()})))
await p.setViewportSize({width:1440,height:960});await p.locator('summary').first().press('Enter');await p.locator('main [role=tab]').first().click();await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80))}window.scrollTo(0,0)});await p.waitForTimeout(1200);await p.screenshot({path:'.preview/full.png',fullPage:true});}finally{await b.close()}
})()


