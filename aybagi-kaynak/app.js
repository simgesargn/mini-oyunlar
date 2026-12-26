let ac=null,lastFrame=0,bucket=0,grab=new Map(),keys=new Set(),stamp='',animCache='',fxStamp=0,lastSnap=-1,toast=0,homeBeat=0;
const players=[0,1];
function sound(notes,vol=.042,space=.08){
 if(!db.sound)return;
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;if(!ac)ac=new Audio();
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  notes.forEach((n,i)=>{
   const t=ac.currentTime+space*i;
   const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(n,t);o.frequency.exponentialRampToValueAtTime(n*1.008,t+.16);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.021);g.gain.exponentialRampToValueAtTime(.0001,t+.61);
   o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.65)
  })
 }catch(_){}
}
function toastText(t){
 if(!$('notice'))return;
 $('notice').innerHTML=rect(33,85,354,50,25,'#2e2052','#c591a5',1.5)+sub(116,clean(t),15,milk);
 $('status').textContent=t;
 clearTimeout(toast);toast=setTimeout(()=>{if($('notice'))$('notice').innerHTML=''},2100)
}
function fieldBox(){
 if(!field||!['rename','note','code'].includes(field.dataset.kind))return;
 const f=field.dataset.kind;
 const r=stage.getBoundingClientRect(),sx=r.width/420,sy=r.height/840;
 Object.assign(field.style,{display:'block',left:(r.left+46*sx)+'px',top:(r.top+(f==='note'?401:f==='rename'?406:350)*sy)+'px',
 width:(328*sx)+'px',height:Math.max(43,(f==='note'?145:59)*sy)+'px',textAlign:f==='note'?'left':'center',fontSize:f==='code'?'19px':'16px'})
}
function fields(){
 let f=modal==='rename'?'rename':modal?'':view==='letters'?'note':view==='code'?'code':'';
 if(f!==field.dataset.kind){
  field.dataset.kind=f;field.value=f==='rename'?db.names[selector]:f==='code'?codeBuffer:'';
  field.placeholder=f==='note'?db.note?'Yeni bir mektup yaz…':'Birlikte en sevdiğim an…':f==='rename'?'Dostunun adı':'00000 000000';
  field.maxLength=f==='note'?115:f==='rename'?10:14;
  field.inputMode=f==='code'?'numeric':'text';
  field.setAttribute('aria-label',f==='code'?'Arkadaş kodu':f==='note'?'Gizli mektubun':'Dostunun adı');
 }
 if(f)fieldBox();else{field.blur();field.style.display='none'}
}
function draw(){
 stamp='';lastSnap=-1;animCache='';grab.clear();keys.clear();lastFrame=0;bucket=0;
 stage.innerHTML=page();fields();
 document.body.classList.toggle('quiet',!db.fx);
 if(modal)stage.querySelectorAll('[data-do]').forEach(el=>{if(!$('modal').contains(el))el.setAttribute('tabindex','-1')})
}
function goto(v,m=''){view=v;modal=m;draw()}
function openModal(m){modal=m;draw()}
function home(){game=null;arrived='';party=null;match=null;goto('home')}
function journey(k){
 mode=k;level=nextStage(activeMap());goto('route')
}
function prepare(k,l,seed){
 const loop=dayId();game=newGame(k,l,db.pet,seed,loop);
 level=l;mode=k;arrived='';fxStamp=-1;homeBeat=-1;
 goto('run')
}
function classic(){prepare(mode,level,2271+level*991)}
function cup(n,seed){
 party={count:n,index:0,rows:[],seed:seed||1+Math.floor(Math.random()*99999)};
 prepare('cup',3,party.seed)
}
function finish(){
 const s=game,won=s.phase==='done';
 db.records.best=Math.max(s.best,db.records.best||0);
 if(won)db.count++;
 if(['solo','pair'].includes(s.mode)){
  const map=db[s.mode];map[s.level]=Math.max(map[s.level],grade(s));
  if(won&&s.mode==='solo')db.bond[s.pet]++;
  if(won&&s.mode==='pair'&&db.note){arrived=db.note;db.note=''}
 }else if(s.mode==='cup'){
  party.rows.push({i:party.index,n:s.score});db.records.cup=Math.max(db.records.cup||0,s.score)
 }else if(s.mode==='today'){
  db.daily[s.day]=Math.max(db.daily[s.day]||0,s.score);
  for(const d of Object.keys(db.daily).sort().slice(0,-35))delete db.daily[d]
 }else if(s.mode==='duel')db.code=routeCode(s.seed,s.score);
 persist();sound(won?[392,493.88,587.33,784,987.77]:[440,369.99,293.66],.063,.14);
 goto(s.mode==='cup'?'rank':arrived?'letter':'result')
}
function confirmInput(){
 const s=field.value.replace(/[\u0000-\u001f\s]+/g,' ').trim();
 if(modal==='rename'){
  if(!s){toastText('Dostun için kısa bir ad yaz.');return}
  db.names[selector]=Array.from(s).slice(0,10).join('');persist();openModal('');return
 }
 if(view==='letters'){
  if(!s){toastText('Önce küçük bir not yaz.');return}
  db.note=Array.from(s).slice(0,115).join('');persist();openModal('noteOK')
 }else if(view==='code'){
  codeBuffer=s;const parsed=parseCode(s);
  if(!parsed){err='Rakamları kontrol et.';draw();return}
  match=parsed;prepare('duel',3,match.seed)
 }
}
function action(a){
 if(a!=='sound'&&!['ready0','ready1','start'].includes(a))sound([523],.022);
 if(['animals','help','stats','collection','letters','friends'].includes(a)){
  if(a==='animals')selector=db.pet;
  if(a==='friends')party=null;
  goto(a);return
 }
 if(['options','rename','pause','rules','confirm','lastCode'].includes(a)){openModal(a);return}
 if(a.startsWith('level')){
  const i=Number(a.slice(5));
  if(i>nextStage(activeMap())){toastText('Önce '+i+'. bölümü tamamla.');return}
  level=i;draw();return
 }
 if(a.startsWith('pet')){
  selector=+a.slice(3);draw();sound([[660,880],[349,523],[784,1175]][selector]);return
 }
 if(a.startsWith('cup')){cup(+a.slice(3));return}
 switch(a){
 case 'home':home();break;
 case 'pair':journey('pair');break;
 case 'solo':db.pet=selector;persist();journey('solo');break;
 case 'today':prepare('today',4,mixSeed(dayId())%99999+1);break;
 case 'duel':match=null;prepare('duel',3,1+Math.floor(Math.random()*99999));break;
 case 'code':codeBuffer='';err='';goto('code');break;
 case 'accept':case 'keepNote':case 'saveName':confirmInput();break;
 case 'erase':db.note='';persist();home();break;
 case 'toResult':arrived='';goto('result');break;
 case 'close':openModal('');break;
 case 'dismiss':openModal(['confirm','rules'].includes(modal)?'pause':'');break;
 case 'motion':db.fx=!db.fx;persist();draw();break;
 case 'sound':db.sound=!db.sound;if(db.sound)sound([392,587]);persist();draw();break;
 case 'route':goto('route');break;
 case 'enterRun':classic();break;
 case 'ready0':case 'ready1':
  if(game.phase!=='start')break;
  game.twins|=1<<Number(a.slice(-1));sound([a==='ready0'?440:554]);
  if(game.twins===3){start(game);sound([440,554,659])}
  draw();break;
 case 'start':start(game);draw();sound([392,494,587]);break;
 case 'magic':
  if(activate(game)){sound([660,784,988,1319]);paint(true)}
  else if(game.boost<=0)toastText(game.charges?'Kalp havadayken dokun.':'İki tam isabetle güç kazan.');
  break;
 case 'retry':prepare(game.mode,game.level,game.seed);break;
 case 'continue':level=Math.min(11,level+1);classic();break;
 case 'nextPlayer':party.index++;prepare('cup',3,party.seed);break;
 case 'rematch':cup(party.count,party.seed);break
 }
}
function goBack(){
 if(modal){action('dismiss');return true}
 if(view==='home')return false;
 if(view==='run')openModal('pause');
 else if(view==='route'&&mode==='solo')goto('animals');
 else if(view==='letter')action('toResult');
 else if(view==='code')goto('friends');
 else home();return true
}
function paint(force=false){
 const s=game;if(!s||view!=='run'||s.phase==='start')return;
 const state=[s.score,s.passes,s.lives,s.charges,s.boost>0,s.perfect,s.phase].join(':');
 if(force||state!==stamp){
  $('scoreTop').innerHTML=scoreTop(s);$('scoreBottom').innerHTML=scoreBottom(s);
  stamp=state
 }
 const update=force||s.time-lastSnap>.065;
 for(const i of players){
  const el=$('ship'+i);
  el.setAttribute('transform','translate('+s.x[i].toFixed(1)+' 0)');
  if(update)el.innerHTML=player(s,i)
 }
 if(update)lastSnap=s.time;
 $('trail').innerHTML=lightTrail(s)+duet(s)
}
function heard(s){
 for(const e of s.log)if(e.t>fxStamp){
  if(e.kind==='catch'||e.kind==='perfect')sound(e.kind==='catch'?[494,659]:[587,740,880],.041,.065);
  else if(e.kind==='duet')sound([659,784,988,1318],.044);
  else if(e.kind==='miss')sound([277,220],.049);
  else if(e.kind==='star')sound([880,1175],.031,.069);
  else if(e.kind==='throw')sound([370],.018)
 }
 if(s.log.length)fxStamp=s.log[s.log.length-1].t;
 const beat=Math.floor(s.time/.82);
 if(beat!==homeBeat){
  homeBeat=beat;const scale=[220,330,440,494,370,330,247,293,220,277,330,415,440,370,330,247];
  sound([scale[beat%16]],.012)
 }
}
function frame(now){
 if(!lastFrame)lastFrame=now;
 const elapsed=clamp((now-lastFrame)/1000,0,.09);lastFrame=now;
 if(!modal&&!document.hidden){
  if(view==='run'&&game.phase!=='start'){
   const s=game;bucket+=elapsed;
   while(bucket>=tick&&!['lost','done'].includes(s.phase)){
    if(keys.has('ArrowLeft'))aimAt(s,0,s.to[0]-5.2);if(keys.has('ArrowRight'))aimAt(s,0,s.to[0]+5.2);
    if(keys.has('a'))aimAt(s,1,s.to[1]-5.2);if(keys.has('d'))aimAt(s,1,s.to[1]+5.2);
    simulate(s);bucket-=tick
   }
   heard(s);
   if(s.phase==='done'||s.phase==='lost')finish();else paint()
  }else if(view==='animals'&&db.fx&&now-animT>80){
   animT=now;const t=now/1000;
   for(let i=0;i<3;i++){
    const selected=i===selector,v=selected&&t%3<1.1?'happy':(t+i*.61)%3<.14?'blink':'idle';
    $('pet'+i).innerHTML=tr(97,238+i*155,petArt(i,v,t,Math.sin(t+i)*.36,db.bond[i]),.93)
   }
  }
 }
 requestAnimationFrame(frame)
}
function coords(e){
 const b=stage.getBoundingClientRect();return [(e.clientX-b.left)*420/b.width,(e.clientY-b.top)*840/b.height]
}
stage.addEventListener('pointerdown',e=>{
 if(modal||view!=='run')return;
 if(game.phase==='start'){
  const b=e.target.closest('[data-do]'),v=b&&b.getAttribute('data-do');
  if(v==='ready0'||v==='ready1'){e.preventDefault();action(v)}
  return
 }
 if(!e.target.closest('[data-input]')||e.button>0)return;
 const [x,y]=coords(e),who=y<420?1:0;
 if(isPet(game)&&who===1)return;
 if(game.phase==='sync'){e.preventDefault();beatTouch(game,who);sound([who?660:494]);return}
 if(Array.from(grab.values()).includes(who))return;
 grab.set(e.pointerId,who);aimAt(game,who,x);e.preventDefault();
 try{stage.setPointerCapture(e.pointerId)}catch(_){}
});
stage.addEventListener('pointermove',e=>{
 if(!grab.has(e.pointerId)||view!=='run'||modal)return;
 e.preventDefault();aimAt(game,grab.get(e.pointerId),coords(e)[0])
});
for(const id of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(id,e=>grab.delete(e.pointerId));
stage.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');
 if(!b||modal&&!$('modal').contains(b))return;
 action(b.getAttribute('data-do'))
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();goBack();return}
 if(e.target===field||e.ctrlKey||e.altKey||e.metaKey)return;
 const b=e.target.closest?.('[data-do]');
 if(b&&(e.key==='Enter'||e.key===' ')&&(!modal||$('modal').contains(b))){e.preventDefault();if(!e.repeat)action(b.getAttribute('data-do'));return}
 if(modal||view!=='run')return;
 if(game.phase==='sync'&&!e.repeat){
  if(['a','d'].includes(e.key)&&game.mode==='pair')beatTouch(game,1);
  if(['ArrowLeft','ArrowRight',' '].includes(e.key)){e.preventDefault();beatTouch(game,0)}
  return
 }
 if(e.key===' '&&!e.repeat){e.preventDefault();action(game.phase==='start'?'start':'magic')}
 if(['ArrowLeft','ArrowRight','a','d'].includes(e.key)){e.preventDefault();keys.add(e.key)}
});
document.addEventListener('keyup',e=>keys.delete(e.key));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&view==='run'&&!modal&&game.phase!=='start')openModal('pause')
});
window.addEventListener('blur',()=>{keys.clear();grab.clear()});
field.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&field.dataset.kind!=='note'){e.preventDefault();confirmInput()}
});
if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)db.fx=false;
persist();draw();requestAnimationFrame(frame)

