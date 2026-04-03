import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const s = http.createServer(async (req,res) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    const rel = u.pathname === '/' ? '/index.html' : u.pathname;
    const f = path.join(root, decodeURIComponent(rel));
    res.end(await fs.readFile(f));
  }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r=>s.listen(0,r));
const {port}=s.address();
const b=await chromium.launch({headless:true});
const p=await b.newPage();
p.on('pageerror', e => console.error('PAGE ERROR:', e.message));
p.on('console', m => { if(m.type()==='error') console.error('CONSOLE ERR:', m.text()); });
await p.route('https://unpkg.com/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js',route=>route.fulfill({status:200,contentType:'application/javascript',body:'window.html2pdf=()=>({set:function(){return this;},from:function(){return this;},save:()=>Promise.resolve()});'}));
await p.goto('http://127.0.0.1:'+port+'/', {waitUntil:'networkidle'});
const html = await p.content();
console.log('Body snippet:', html.slice(html.indexOf('<div id="tabs"'), html.indexOf('<div id="tabs"')+500));
const tabs=await p.locator('.tab-btn').allTextContents();
console.log('TABS:', JSON.stringify(tabs,null,2));
const secs=await p.locator('.section').evaluateAll(els=>els.map(e=>e.id));
console.log('SECTIONS:', secs);
await b.close(); await new Promise(r=>s.close(r));
