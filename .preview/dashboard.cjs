const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe'});
try{
const assert=require('node:assert/strict'),base='http://127.0.0.1:5182';
const p=await b.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
let errors=[];
p.setDefaultTimeout(9000);
p.on('pageerror',e=>{console.log(e.message.slice(0,120));errors.push("page error")});
p.on('request',r=>{if(/demo1234|demo(@|%40)example|private-check|wrong-pass/i.test(r.url()+r.postData()+JSON.stringify(r.headers()))||r.method()==='POST')errors.push("form network")});
await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
const btn=name=>p.getByRole('button',{name,exact:true});
const click=async name=>btn(name).click();
const screen=async name=>{
assert.equal(await p.locator('meta[name=robots]').getAttribute('content'),'noindex');
await p.evaluate(()=>document.fonts.ready);
for(const width of [1440,1024,768,375]){
await p.setViewportSize({width,height:width===375?812:1000});
await p.waitForTimeout(250);
const dims=await p.evaluate(()=>[document.body.scrollWidth,document.documentElement.scrollWidth,document.body.scrollHeight]);
console.log(name,width,dims);assert.equal(dims[0],width);assert.equal(dims[1],width);
await p.screenshot({path:'.preview/'+name+'-'+width+'.png',fullPage:true});
}
};
await p.goto(base+'/dashboard',{waitUntil:'domcontentloaded'});
await p.waitForURL('**/login');await btn('Log in').waitFor();
await screen('login');
await click('Log in');await p.getByText('Enter both your email and password.').waitFor();
await p.fill('#email','private-check');await p.fill('#password','wrong-pass');await click('Log in');await p.getByText('Enter a valid email address.').waitFor();
await p.fill('#email','private-check@example.org');await click('Log in');await p.getByText(/Those details/).waitFor();
await click('Forgot password?');await p.getByText(/Password recovery/).waitFor();
await click('Use demo account');await click('Show password');assert.equal(await p.getAttribute('#password','type'),'text');await click('Hide password');
await p.locator('#password').press('Enter');await p.getByText('Logging in…').waitFor();
await p.waitForURL('**/dashboard');await p.getByText('Welcome back, Aarav').waitFor();
assert.equal(await p.evaluate(()=>JSON.stringify([...Object.entries(sessionStorage),...Object.entries(localStorage)]).match(/demo1234|demo@example|private-check|wrong-pass/)),null);
assert.equal(await p.evaluate(()=>sessionStorage.getItem('nfc.customer.demo')),'active');
await p.reload({waitUntil:'domcontentloaded'});await p.getByText('Welcome back, Aarav').waitFor();
await p.getByText('₹49,560',{exact:true}).waitFor();await screen('overview');
await click('Open navigation');await p.getByRole('dialog').waitFor();await p.keyboard.press('Escape');
await click('Pay now');await p.getByText(/No payment will be taken/).waitFor();await click('Back to overview');
await click('Account menu');await p.getByRole('menuitem',{name:'Reset demo'}).click();await p.getByText(/Demo reset/).waitFor();
await click('Account menu');await p.getByRole('menuitem',{name:'Log out'}).click();await p.waitForURL('**/login');
assert.equal(await p.evaluate(()=>sessionStorage.getItem('nfc.customer.demo')),null);
assert.deepEqual(errors,[]);console.log('PASS login states, access guard, private fields, reload, drawer, unavailable action, reset and logout');
}finally{await b.close()}
})()
