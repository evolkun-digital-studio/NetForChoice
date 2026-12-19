const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe'});
try{
const assert=require('node:assert/strict');
const base='http://127.0.0.1:5182';
const p=await b.newPage({viewport:{width:375,height:667},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
let exposed=false;
p.on('request',r=>{if(/generativelanguage\.googleapis\.com|GEMINI_API_KEY|x-goog-api-key/i.test(r.url()+JSON.stringify(r.headers())+r.postData())) exposed=true});
await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
await p.goto(base+'/',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>Object.keys(document.querySelector('#ask-input')||{}).some(k=>k.startsWith('__reactProps')),undefined,{timeout:45000});
await p.route('**/api/chat',r=>r.fulfill({contentType:'application/x-ndjson',body:'{"delta":"Xeno isn’t connected right now. Please use Talk to an Expert."}\n{"error":true}\n'}),{times:1});
await p.fill('#ask-input','What is included in server monitoring?');
await p.locator('#ask-input').press('Enter');
const retry=p.getByRole('button',{name:"Retry"});
await retry.waitFor();
assert.equal(await p.getByText(/couldn’t finish that answer/).count(),0);
assert.equal(await p.getByText(/connected right now/).count(),1);
assert.equal(await p.locator('#assistant-panel a[href$="contact.php"]').count(),1);
await retry.click();
await p.locator('#assistant-panel a[href="/services/server-monitoring"]').waitFor({timeout:25000});
assert.equal(await p.getByText(/connected right now/).count(),0);
assert.equal(exposed,false);
console.log('PASS one error, contact, successful live retry and service link');
}finally{await b.close()}
})()
