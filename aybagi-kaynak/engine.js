'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function mixSeed(n){n=(n+0x6d2b79f5)|0;n=Math.imul(n^n>>>15,n|1);n^=n+Math.imul(n^n>>>7,n|61);return (n^n>>>14)>>>0}
const dayId=(d=new Date())=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
const realm=['Gül Koyu','Fısıltı Ormanı','Kutup Sarayı'];
const stageNames=['İlk ışık','İki kıyı','Kayan yıldız','Gül feneri','Koruluk','Esinti','Rüzgâr çanı','Gizli köprü','Kuzey yıldızı','Ay salıncağı','Gökyüzü dansı','Kalp Adası'];
const petNames=['Zeytin','Badem','Papatya'];
const giftNames=['Yıldız mıknatısı','Sadık koruyucu','Yumuşak zaman'];
const giftDesc=['Yakındaki yıldızları uzaktan toplar.','Her bölümde ilk düşüşü kurtarır.','Sana gelen ışığı yavaşlatır.'];
const YS=[673,164],tick=1/90;
const homeX=210;
function newGame(mode='solo',level=0,pet=0,seed=1707,day=dayId()){
 const party=mode==='cup',today=mode==='today';
 return {mode,level,pet,seed,day,time:0,age:0,phase:'start',score:0,lives:3,streak:0,best:0,passes:0,perfect:0,stars:0,misses:0,saves:0,boost:0,stepAt:0,
  goal:party?14:today?16:6+2*Math.floor(level/2),x:[210,210],to:[210,210],hops:[0,0],direction:1,side:0,
  ball:{x:210,y:YS[0],vx:0,vy:0},trail:[],orbs:[],log:[],charges:0,held:0,waiting:false,aim:0,wind:0,windPhase:0,target:210,twins:0,synced:false,rhythm:[0,0],syncOK:false}
}
function isPet(s){return s.mode!=='pair'}
function talent(s,p){return s.mode==='solo'&&s.pet===p}
function logMove(s,kind,x,y,n=0){s.log.push({kind,x,y,n,t:s.time});if(s.log.length>14)s.log.shift()}
function levelSpeed(s){return 252+s.level*14+Math.min(s.passes,16)*7}
function aimAt(s,player,x){
 if(player===1&&isPet(s))return;
 if(s.phase==='done'||s.phase==='lost')return;
 s.to[player]=clamp(x,41,379)
}
function launchPass(s){
 let side=s.side,target=1-side,key=mixSeed(s.seed+s.passes*53+s.level*271+s.misses*1009);
 let first=(s.level===0&&s.passes===0);
 s.aim=(key%2?1:-1);
 const v=levelSpeed(s),x=s.x[side];
 let vx=s.passes===0&&s.misses===0?(first?76:s.aim*128):clamp((s.held*.026)*142+(s.aim*(65+(key>>>9)%56)), -300,300);
 if(isPet(s)&&side===1){
   const targetX=62+(key>>>5)%297;
   vx=(targetX-x)*v/(YS[0]-YS[1])
 }
 if(Math.abs(vx)<52)vx=(vx<0?-1:1)*62;
 s.wind=s.level>=4?(s.aim*(s.level>=8?84:48)):0;
 s.windPhase=key%60/10;
 s.direction=target;s.age=0;s.phase='flight';s.orbs=[];
 const orbX=first?286:(50+(key>>>10)%321);
 if(s.passes%2===0||s.level>=5){
  s.orbs.push({x:orbX,y:375+key%106,ox:orbX,hit:false})
 }
 s.ball={x,y:YS[side],vx,vy:(target===0?1:-1)*v};
 s.hops[side]=.37;
 logMove(s,'throw',x,YS[side]);
}
function start(s){if(s.phase!=='start')return;s.phase='count';s.age=0}
function activate(s){
 if(s.charges<1||s.boost>0||s.phase!=='flight')return false;
 s.charges--;s.boost=2.7;logMove(s,'magic',210,388);return true
}
function travel(s,b,age,ds){
 b.vx=clamp(b.vx+s.wind*Math.cos(age*3+s.windPhase)*ds,-345,345);
 b.x+=b.vx*ds;b.y+=b.vy*ds;
 if(b.x<20){b.x=40-b.x;b.vx=Math.abs(b.vx)}
 if(b.x>400){b.x=800-b.x;b.vx=-Math.abs(b.vx)}
}
function predict(s){
 let b={...s.ball},a=s.stepAt;
 const limit=YS[s.direction];
 for(let i=0;i<208;i++){
  if((b.y-limit)*b.vy>=0)break;
  a+=tick;travel(s,b,a,tick)
 }
 return b.x
}
function endMove(s){
 const i=s.direction,b=s.ball,dx=b.x-s.x[i];
 let caught=Math.abs(dx)<=(s.boost>0?78:Math.max(41,59-s.level*1.35));
 if(i===1&&isPet(s))caught=true;
 if(!caught&&talent(s,1)&&s.saves===0){s.saves=1;caught=true;logMove(s,'rescue',b.x,YS[i])}
 s.age=0;s.stepAt=0;s.hops[i]=.55;s.side=i;
 if(caught){
  s.held=clamp(dx,-42,42);s.passes++;s.streak++;s.best=Math.max(s.best,s.streak);
  let exact=Math.abs(dx)<19&&(!isPet(s)||i===0);
  if(exact){s.perfect++;if(s.perfect%2===0)s.charges=Math.min(s.charges+1,2)}
  const earned=75+(exact?65:0)+Math.min(s.streak-1,7)*10;
  s.score+=earned;s.phase=s.passes>=s.goal?'done':'catch';
  if(!s.synced&&s.passes===Math.floor(s.goal/2)&&['pair','solo'].includes(s.mode)){
   s.synced=true;s.phase='sync';s.rhythm=[0,0]
  }
  logMove(s,exact?'perfect':'catch',s.x[i],YS[i],earned)
 }else{
  s.misses++;s.streak=0;s.lives--;s.held=0;
  s.phase=s.lives===0?'lost':'miss';logMove(s,'miss',b.x,YS[i])
 }
}
function beatTouch(s,i){
 if(s.phase!=='sync'||s.rhythm[i]||s.age<.45||s.age>=3.1)return;
 s.rhythm[i]=Math.abs(s.age-2.25)<.4?1:-1
}
function simulate(s){
 if(s.phase==='lost'||s.phase==='done')return;
 s.time+=tick;s.age+=tick;s.boost=Math.max(0,s.boost-tick);
 for(let i=0;i<2;i++){
  s.hops[i]=Math.max(0,s.hops[i]-tick);
  s.x[i]+=clamp((s.to[i]-s.x[i])*.26,-13.5,13.5)
 }
 if(s.phase==='start')return;
 if(s.phase==='sync'){
  if(isPet(s)&&s.age>=2.25)beatTouch(s,1);
  if(s.age>=3.1){
   s.syncOK=s.rhythm[0]===1&&s.rhythm[1]===1;
   if(s.syncOK){s.score+=250;s.charges=Math.min(2,s.charges+1)}
   logMove(s,s.syncOK?'duet':'almost',210,365);
   s.phase='catch';s.age=-.3
  }
  return
 }
 if(s.phase==='count'||s.phase==='miss'||s.phase==='catch'){
  s.ball.x=s.x[s.side];s.ball.y=YS[s.side];
  if(s.age>=(s.phase==='count'?.9:s.phase==='miss'?1.04:.36)){
   s.stepAt=0;launchPass(s);s.target=predict(s)
  }
  return
 }
 const ds=tick*(s.boost>0?.64:1)*(talent(s,2)&&!s.direction?.76:1);
 s.stepAt+=ds;
 let b=s.ball;
 travel(s,b,s.stepAt,ds);
 s.trail.push([b.x,b.y]);if(s.trail.length>13)s.trail.shift();
 if(isPet(s)&&s.direction===1)s.to[1]=clamp(s.target,41,379);
 for(const star of s.orbs){
  if(star.hit)continue;
  if(s.level>1)star.x=star.ox+Math.sin(s.time*2.4)*29;
  if(Math.hypot(star.x-b.x,star.y-b.y)<(talent(s,0)?116:s.boost?84:40)){
    s.stars++;s.score+=125;star.hit=true;logMove(s,'star',star.x,star.y,125)
  }
 }
 if((b.y-YS[s.direction])*b.vy>=0){b.y=YS[s.direction];endMove(s);s.trail=[]}
}
function grade(s){return s.phase==='done'?1+Number(s.misses===0)+Number(s.stars>=1||s.perfect>=Math.ceil(s.goal*.32)):0}
function routeCode(seed,score){
 const a=String(seed).padStart(5,'0'),b=String(score).padStart(5,'0');
 return a+b+((mixSeed(seed+score*11))%10)
}
function parseCode(v){
 const c=v.replace(/[\s-]/g,'');
 if(!/^\d{11}$/.test(c))return null;
 const seed=Number(c.slice(0,5)),score=Number(c.slice(5,10));
 return seed&&routeCode(seed,score)===c?{seed,score}:null
}

