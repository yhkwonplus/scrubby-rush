/* The game talks to "Android" (the phone app).  Here the same calls go to the Poki SDK.  Without it (a blocked script) the game runs with no ads: every reward is free. */
const P=window.PokiSDK,safe=f=>{try{return f()}catch(e){}},nap=ms=>new Promise(r=>setTimeout(r,ms)),app=()=>window.__app;
let up=false;
window.Android={
  sells:()=>false,owned:()=>!up,has:()=>false,price:()=>'',buy(){},happy(){},toast:window.__say,
  async reward(){app().sound(false);const ok=await P.rewardedBreak().catch(()=>false);app().sound(true);app().reward(ok?'ok':'none')},
  async rest(){app().sound(false);await P.commercialBreak().catch(()=>{});app().sound(true);app().rested()}};
/* the page around the game must not scroll; a list that is longer than the screen still can */
const stays=(e,dy)=>{for(let o=e.target;o&&o.nodeType===1;o=o.parentElement)if(o.scrollHeight>o.clientHeight+1&&/auto|scroll/.test(getComputedStyle(o).overflowY))return dy<0?o.scrollTop<=0:o.scrollTop+o.clientHeight>=o.scrollHeight-1;return true};
addEventListener('keydown',e=>{const dy=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(dy&&stays(e,dy)||e.key===' '&&!e.target.closest?.('button'))e.preventDefault()});
addEventListener('wheel',e=>{if(stays(e,e.deltaY))e.preventDefault()},{passive:false});
if(P)await Promise.race([P.init().then(()=>{up=true},()=>{}),nap(6000)]);
await Promise.race([document.fonts.load('20px Jua'),nap(4000)]).catch(()=>{});
window.__game();
for(const end=Date.now()+30e3;document.body.style.pointerEvents==='none'&&Date.now()<end;)await nap(100);
safe(()=>P.gameLoadingFinished());
/* Poki wants to know when somebody really plays: not on the first screen, not in the pause, not on the end screen */
let on=false;setInterval(()=>{const v=app().playing();if(v!==on){on=v;safe(()=>v?P.gameplayStart():P.gameplayStop())}},200);
