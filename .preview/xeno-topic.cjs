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
const input=p.locator('#ask-input'),panel=p.locator('#assistant-panel');
await p.addInitScript(()=>sessionStorage.setItem('nfc.xeno.v1',JSON.stringify([{question:'pm of india',answer:'I am not sure about that. Please visit our contact page:',complete:true,link:{url:'/solutions/cyber-security',title:'Managed Cyber Security Services in India'}}])));
await p.reload({waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>Object.keys(document.querySelector('#ask-input')||{}).some(k=>k.startsWith('__reactProps')));
await p.waitForTimeout(650);await input.click();await p.waitForTimeout(300);console.log(await panel.innerText({timeout:3000}));
await panel.getByText(/Please visit our contact page\./).waitFor({timeout:3500});
assert.equal(await panel.locator('a[href="/solutions/cyber-security"]').count(),0);
await p.getByRole('button',{name:'Clear chat'}).click();
async function ask(q){await input.fill(q);await input.press('Enter');await p.locator('[role="log"][aria-busy="false"]').waitFor()}
await ask('hello');
await panel.getByText(/Hi! I/).waitFor();
await ask('pm of india');
await panel.getByText(/I can help with NetForChoice services/).waitFor();
assert.equal(await panel.locator('[role="log"] a').count(),0);
assert.equal(await panel.locator('a[href="https://www.netforchoice.com/contact.php"]').count(),1);
await p.screenshot({path:'.preview/xeno-topic.png'});
await ask('I need GPU servers');
await panel.locator('a[href="/ai-gpu-server"]').waitFor();
console.log('PASS restored history, hello, pm of india, contact CTA and GPU link');
}finally{await b.close()}
})()
