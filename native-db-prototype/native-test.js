import { registerPlugin } from '@capacitor/core';
const DB = registerPlugin('HKNativeDatabase');
const $ = id => document.getElementById(id);
const out = $('out');
function show(x){out.textContent=typeof x==='string'?x:JSON.stringify(x,null,2)}
async function call(method){try{const r=await DB[method]();show(r);return r}catch(e){show('ERROR: '+(e?.message||String(e)));throw e}}
$('open').onclick=()=>call('open');
$('version').onclick=()=>call('version');
$('seed').onclick=()=>call('seed');
$('read').onclick=()=>call('read');
$('rollback').onclick=()=>call('rollback');
$('all').onclick=async()=>{const results=[];for(const m of ['open','seed','read','rollback','version']){try{results.push({test:m,result:await DB[m]()})}catch(e){results.push({test:m,error:e?.message||String(e)});break}}show(results)};
(async()=>{try{const r=await DB.open();$('status').textContent='Native SQLite Plugin সংযুক্ত। '+(r.message||'Database ready');$('status').className='ok';show(r)}catch(e){$('status').textContent='Native Plugin পাওয়া যায়নি: '+(e?.message||e);$('status').className='bad';show('এটি Android Test APK-তে চালাতে হবে; সাধারণ Browser-এ Native SQLite চলবে না।')}})();
