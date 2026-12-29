/* The game talks to "Android" (the phone app).  This is our own page, where our children play and where the newest game can be looked at.  The shop and the ads look as they do in the stores, but both are only practice: nothing is ever charged, and no ad is ever loaded */
const nap=ms=>new Promise(r=>setTimeout(r,ms)),app=()=>window.__app,$=i=>document.getElementById(i),W=(k,...a)=>{const w=app().words(k);return a.length?w(...a):w},ko=()=>document.documentElement.lang==='ko';
/* what each thing brings in pearls, won, US cents: the prices of the stores */
const WARE={pearl_100:[100,1500,119],pearl_350:[350,4900,379],pearl_750:[750,9900,749],pearl_1600:[1600,19900,1499],first_pack:[150,2500,199],remove_ads_2:[100,5900,449],all_heroes:[0,5900,449],all_in_one_2:[100,9900,749]};
const price=id=>!WARE[id]?'':ko()?'₩'+WARE[id][1].toLocaleString('en'):'$'+(WARE[id][2]/100).toFixed(2);
/* the purse lives in this browser: there is no server that has to believe a payment */
window.__purse=async m=>{const M=window.Gem,g=M.n(),o=M.packs(),w=M.things(),had=w.includes(m.w);if(m.op!=='use'||(g<m.n&&!had))return{ok:0,g,o,w};return had?{ok:1,g,o,w}:{ok:1,g:g-m.n,o,w:m.w.startsWith('soap')?w:[...w,m.w]}};
/* one window at a time; stop: what the Escape key and the way out do */
let stop=null;const shut=id=>{$(id).hidden=true;stop=null};
const buy=id=>{const M=window.Gem;if(stop||!WARE[id]||M.packs().includes(id))return;const g=$('payG'),x=$('payX'),n=WARE[id][0];
  $('payN').textContent=id.startsWith('pearl')?W('gemN',n.toLocaleString()):W('ware')[id][0];$('payD').textContent=id.startsWith('pearl')?W('gemUse'):W('ware')[id][1];$('payW').textContent=price(id);
  g.textContent=W('pyGo');g.disabled=x.disabled=false;$('pay').hidden=false;stop=x.onclick=()=>{if(!x.disabled)shut('pay')};
  g.onclick=async()=>{g.disabled=x.disabled=true;g.textContent=W('pyWait');await nap(900);shut('pay');M.own({g:M.n()+n,o:id.startsWith('pearl')?M.packs():[...M.packs(),id],w:M.things()},'paid');app().shop()}};
/* the place of an ad.  gift: a present waits at the end, and who leaves before does not get it.  True: seen to the end */
const show=(gift,s)=>new Promise(ok=>{const x=$('adX'),c=$('adC'),end=r=>{clearInterval(t);shut('ad');app().sound(true);ok(r)};let left=s;app().sound(false);
  const draw=()=>{c.textContent=left>0?W(gift?'prWait':'prRest').replace('#',left):gift?W('prGot'):'';x.textContent=left>0?W('prSkip'):gift?W('get'):W('close');x.className=left>0?'sm':'big';x.hidden=left>0&&!gift};
  const t=setInterval(()=>{left--;draw()},1000);$('ad').hidden=false;draw();stop=x.onclick=()=>{if(!x.hidden)end(left<1)}});
const GAP=3*60e3;let last=performance.now();
window.Android={sells:()=>true,owned:()=>false,has:id=>window.Gem.packs().includes(id),price,buy,pays(){},done(){},happy(){},toast:window.__say,
  async reward(){const r=await show(true,5);last=performance.now();app().reward(r?'ok':'skip')},
  async rest(){if(performance.now()-last>GAP){await show(false,3);last=performance.now()}app().rested()}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&stop){e.stopImmediatePropagation();e.preventDefault();stop()}},true);
/* always the newest game: a page that is old, or was left open, opens itself again, but only on the first screen */
const fresh=async()=>{try{const v=(await(await fetch('ver.txt',{cache:'no-store'})).text()).trim();if(!v||v.length>40||v===window.__ver||sessionStorage.up===v)return;if(app().save){if($('title').hidden)return;app().save()}sessionStorage.up=v;location.reload();await nap(9000)}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()});
/* the page must not scroll while somebody plays; a list that is longer than the screen still can */
addEventListener('keydown',e=>{if((e.key==='ArrowDown'||e.key==='ArrowUp'||e.key===' ')&&app().playing())e.preventDefault()});
await Promise.race([Promise.all([document.fonts.load('20px Jua'),Promise.race([fresh(),nap(3000)])]),nap(12000)]).catch(()=>{});
window.__game();
