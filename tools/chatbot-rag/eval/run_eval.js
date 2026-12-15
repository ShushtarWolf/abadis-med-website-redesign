#!/usr/bin/env node
/* Offline eval for the Abadis chatbot (core engine). No network, no cost.
 *   cd tools/chatbot-rag/eval && npm i --no-save jsdom   (one-time, dev only)
 *   SITE=/path/to/site node run_eval.js [questions.json]   -> prints PASS/FAIL + score, writes last_run.json
 * It loads site/assets/chatbot/chatbot.js into jsdom, answers each question through window.AbadisChat.ask
 * and checks simple rules (must_any / must_any2 / must_not / must_not_regex / must_max_chars).
 */
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const root=process.env.SITE||path.resolve(__dirname,'../../../site');
const kb=fs.readFileSync(root+'/assets/data/abadis-knowledge-base.json','utf8');
const qs=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,'questions.json'),'utf8'));
const dom=new JSDOM('<!doctype html><html lang="fa" dir="rtl"><body><main></main></body></html>',{url:'https://abadis-med.com/',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;
w.fetch=async(u)=>{const p=decodeURIComponent(new URL(u,'https://abadis-med.com/').pathname);const f=root+p;if(!fs.existsSync(f))return{ok:false,status:404,json:async()=>{throw new Error('404')},text:async()=>''};const b=fs.readFileSync(f,'utf8');return{ok:true,status:200,json:async()=>JSON.parse(b),text:async()=>b};};
w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},addEventListener(){}}));
w.scrollTo=()=>{};
const s=w.document.createElement('script');s.setAttribute('data-kb','/assets/data/abadis-knowledge-base.json');w.document.head.appendChild(s);
Object.defineProperty(w.document,'currentScript',{get:()=>s,configurable:true});
w.eval(fs.readFileSync(root+'/assets/chatbot/chatbot.js','utf8'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fold=t=>t.replace(/\u200c/g,' ').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[٠-٩]/g,d=>'۰۱۲۳۴۵۶۷۸۹'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]).replace(/\s+/g,' ').toLowerCase();
(async()=>{
 const d=w.document;w.AbadisChat.open();await sleep(1500);
 const res=[];let pass=0;
 for(const q of qs){
  w.AbadisChat.setLang(q.lang);
  const before=d.querySelectorAll('.abadis-chat-msg').length;
  w.AbadisChat.ask(q.q);await sleep(700);
  const body=[...d.querySelectorAll('.abadis-chat-msg')].slice(before).filter(m=>/--bot/.test(m.className)).map(m=>{const c=m.cloneNode(true);c.querySelectorAll('.abadis-chat-src').forEach(n=>n.remove());return c.textContent.replace(/\s+/g,' ').trim();}).join(' ');
  const f=fold(body);const has=a=>a.some(x=>f.includes(fold(x)));
  const why=[];
  if(q.must_any&&!has(q.must_any))why.push('missing any of '+JSON.stringify(q.must_any));
  if(q.must_any2&&!has(q.must_any2))why.push('missing any of '+JSON.stringify(q.must_any2));
  (q.must_not||[]).forEach(x=>{if(f.includes(fold(x)))why.push('contains forbidden '+x)});
  (q.must_not_regex||[]).forEach(x=>{if(new RegExp(x).test(body))why.push('matches forbidden /'+x+'/')});
  if(q.must_max_chars&&body.length>q.must_max_chars)why.push('too long ('+body.length+' > '+q.must_max_chars+')');
  const ok=why.length===0;if(ok)pass++;
  res.push({id:q.id,ok,why,answer:body.slice(0,300)});
  console.log((ok?'PASS ':'FAIL ')+q.id+(ok?'':'  <- '+why.join('; ')));
 }
 console.log('\nSCORE '+pass+'/'+qs.length);
 fs.writeFileSync(path.join(__dirname,'last_run.json'),JSON.stringify({score:pass,total:qs.length,results:res},null,1));
 process.exit(0);
})();
