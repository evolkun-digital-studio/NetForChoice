const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe'});
try{
const assert=require('node:assert/strict');
const base='http://127.0.0.1:5182';
const p=await b.newPage({viewport:{width:375,height:667},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
p.setDefaultTimeout(12000);p.on('pageerror',e=>console.log(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,190))});p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().split('?')[0].slice(0,100))})
let failures=[],requests=0;
p.on('pageerror',e=>failures.push(e.message.slice(0,90)));
p.on('request',req=>{
if(/generativelanguage\.googleapis\.com|GEMINI_API_KEY|xeno-bundle-check-sentinel|x-goog-api-key/.test([req.url(),req.postData(),JSON.stringify(req.headers())].join(' ')))failures.push('private request');
if(req.url()===base+'/api/chat'){
 requests++;assert.deepEqual(Object.keys(req.postDataJSON()),['messages']);
}
});
await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
let go=async path=>{await p.goto(base+path,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>Object.keys(document.querySelector("#ask-input")||{}).some(k=>k.startsWith("__reactProps")),undefined,{timeout:45000});await p.locator('#ask-input').click();await p.locator('#assistant-panel').waitFor()};
await go('/');
const input=p.locator('#ask-input'),panel=p.locator('#assistant-panel');
const btn=name=>p.getByRole('button',{name,exact:true});
assert.equal(await btn('Send question').isDisabled(),true);
await p.screenshot({path:'.preview/chat-mobile.png'});
await p.setViewportSize({width:375,height:372});
await p.waitForTimeout(200);
const box=await panel.boundingBox(),ib=await input.boundingBox();
assert(box.y>=0&&box.y+box.height<=ib.y&&ib.y+ib.height<=372);
await p.screenshot({path:'.preview/chat-keyboard.png'});
await p.setViewportSize({width:375,height:667});
await input.fill('a'.repeat(510));assert.equal((await input.inputValue()).length,500);
await input.fill('first');await input.press('Shift+Enter');assert.equal(await input.inputValue(),'first\n');
await input.fill('');await btn('I need GPU servers').click();
await panel.locator('a[href="/ai-gpu-server"]').waitFor();
await go('/services/data-migration');
await panel.locator('a[href="/ai-gpu-server"]').waitFor();
await btn('Clear chat').click();
await input.fill('Do you monitor servers?');await input.press('Enter');
await btn('Retry').waitFor();
await btn('Clear chat').click();
await p.route('**/api/chat',r=>r.abort('internetdisconnected'),{times:1});
await input.fill('thanks');await input.press('Enter');await btn('Retry').waitFor();
await btn('Retry').click();await panel.getByText(/welcome!/).waitFor();
await input.press('Escape');await panel.waitFor({state:'hidden'});
await btn('Minimize assistant').click();await btn('Ask Xeno, NetForChoice assistant').click();
await btn('Clear chat').click();
await p.setViewportSize({width:1440,height:920});
await p.screenshot({path:'.preview/chat-desktop.png'});
await p.route('**/api/chat',async r=>{await new Promise(resolve=>setTimeout(resolve,1000));await r.abort().catch(()=>{})},{times:1});
await input.fill('hello');await input.press('Enter');await btn('Stop').click();assert.equal(await btn('Send question').isDisabled(),true);
await input.fill('hello');await input.press('Enter');await panel.getByText(/Hi! I/).waitFor();
for(let i=0;i<9;i++){
const status=await p.evaluate(async()=>{let r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:[{role:'user',content:'hi'}]})});await r.text();return r.status});
if(status===429)break;
}
await input.fill('hi');await input.press('Enter');await panel.getByText(/Chat limit reached/).waitFor();
assert.deepEqual(failures,[]);console.log('PASS UI, mobile fit, keyboard, local reply, history, missing key, disconnect, retry, stop, 429, network inspection',requests)
}finally{await b.close()}
})()



