/* The game talks to "Android" (the phone app).  This is our own page, where our children play and where the newest game can be looked at: no ads, and the shop simply gives everything.  Nothing here ever asks for money */
const nap=ms=>new Promise(r=>setTimeout(r,ms)),app=()=>window.__app,$=i=>document.getElementById(i);
const GIVE={pearl_100:100,pearl_350:350,pearl_750:750,pearl_1600:1600,first_pack:150,all_heroes:0};
/* the purse lives in this browser: there is no server that has to believe a payment */
window.__purse=async m=>{const M=window.Gem,g=M.n(),o=M.packs(),w=M.things(),had=w.includes(m.w);if(m.op!=='use'||(g<m.n&&!had))return{ok:0,g,o,w};return had?{ok:1,g,o,w}:{ok:1,g:g-m.n,o,w:m.w.startsWith('soap')?w:[...w,m.w]}};
const buy=id=>{const M=window.Gem,o=M.packs();if(!(id in GIVE)||o.includes(id))return;M.own({g:M.n()+GIVE[id],o:id.startsWith('pearl')?o:[...o,id],w:M.things()},'paid');app().shop()};
window.Android={sells:()=>true,owned:()=>true,has:id=>window.Gem.packs().includes(id),price:id=>id in GIVE?app().words?.('free')||'':'',buy,pays(){},done(){},happy(){},toast:window.__say,reward(){app().reward('ok')},rest(){app().rested()}};
/* always the newest game: a page that is old, or was left open, opens itself again, but only on the first screen */
const fresh=async()=>{try{const v=(await(await fetch('ver.txt',{cache:'no-store'})).text()).trim();if(!v||v.length>40||v===window.__ver||sessionStorage.up===v)return;if(app().save){if($('title').hidden)return;app().save()}sessionStorage.up=v;location.reload();await nap(9000)}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()});
/* the page must not scroll while somebody plays; a list that is longer than the screen still can */
addEventListener('keydown',e=>{if((e.key==='ArrowDown'||e.key==='ArrowUp'||e.key===' ')&&app().playing())e.preventDefault()});
await Promise.race([Promise.all([document.fonts.load('20px Jua'),Promise.race([fresh(),nap(3000)])]),nap(12000)]).catch(()=>{});
window.__game();
