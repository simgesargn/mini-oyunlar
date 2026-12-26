const cupNames=['Gül','Ay','Deniz','Güneş'];
function player(s,i){
 const h=s.hops[i],busy=h>0,dir=clamp((s.to[i]-s.x[i])/39,-1,1),t=db.fx?s.time:0;
 const pose=busy?(s.phase==='miss'?'blink':'happy'):((t+i*1.22+.51)%3.8<.14?'blink':s.phase==='flight'&&s.direction===i?'reach':'idle');
 const who=s.mode==='solo'?s.pet:0;
 const figure=isPet(s)&&i?petArt(who,pose,t,dir,s.mode==='solo'?db.bond[who]:0):traveler(i,pose,t,dir);
 const leap=db.fx?Math.sin(Math.min(1,h/.55)*Math.PI)*13:0;
 const y=i?111:719;
 let v=boat(0,y+31,.61,i)+tr(0,y-leap,figure,.62,dir*8);
 const active=s.direction===i&&s.phase==='flight',r=s.boost>0?78:Math.max(41,59-s.level*1.35),col=i?aqua:rose;
 v+=el(0,YS[i],r,10,col,'none',0,active?.37:.13)+ln('M-'+r+' '+(YS[i]+(i?-4:4))+'q'+r+' '+(i?18:-18)+' '+(2*r)+' 0',active?'#fff3cb':col,active?4:2.5);
 if(active)v+=star(-r,YS[i],8,col)+star(r,YS[i],8,col);
 return v
}
function lightTrail(s){
 const b=s.ball;let out='';
 if(db.fx)s.trail.forEach(([x,y],j)=>{out+=el(x,y,2+j*.65,2+j*.65,s.direction?rose:aqua,'none',0,.058+j*.04)});
 if(s.phase==='flight'){
  const dist=Math.abs(YS[s.direction]-b.y);
  if(dist<380){
   const x=s.target,y=YS[s.direction];
   out+=el(x,y,17,6,'none','#ffe19b',2.2,.96)+star(x,y,7);
   const sign=s.direction?1:-1;
   out+=ln('M'+(x-7)+' '+(y+22*sign)+'l7 '+(-6*sign)+'l7 '+(6*sign),'#ffffdc',2.5)
  }
 }
 for(const o of s.orbs)if(!o.hit&&s.phase==='flight')out+=glow(o.x,o.y,43,'#ffc85a')+medal(o.x,o.y,1.03);
 for(const e of s.log){
  const t=(s.time-e.t);if(t>.78||e.kind==='throw')continue;
  let v='';
  if(db.fx)for(let j=0;j<9;j++){
    let a=j*Math.PI*2/9,r=14+63*t;
    v+=star(e.x+Math.cos(a)*r,e.y+Math.sin(a)*r,6-j%3,e.kind==='miss'?rose:j%2?honey:milk)
  }
  let text=e.kind==='perfect'?'Tam isabet!  +'+e.n:e.kind==='rescue'?'Badem kurtardı!':e.kind==='miss'?'Kaçtı!':e.kind==='star'?'Yıldız  +125':e.kind==='magic'?'Kalp gücü!':'+'+e.n;
  if(e.kind==='rescue')text='Dostun kurtardı!';
  if(e.kind==='duet')text='Uyum!  +250';
  if(e.kind==='almost')text='Paslara dön!';
  const x=clamp(e.x,95,325),y=e.y+(e.y>450?-1:1)*(40+26*t);
  v+=rect(x-80,y-18,160,30,15,'#2c1c48','none',0,.94)+txt(x,y+3,text,14,e.kind==='miss'?rose:milk);
  out+=gg(v,'opacity="'+Math.min(1,(.78-t)*3)+'"')
 }
 if(s.phase==='count')out+=rect(100,376,220,63,30,'#291d48')+txt(210,416,'Başlıyoruz!',23,honey);
 if(s.phase!=='miss')out+=loveLight(b.x,b.y,.83,s.side);
 return out
}
function scoreTop(s){
 let v=rect(0,0,420,66,0,'#191432','none',0,.85)+circle('pause',33,31,'pause','Mola',40);
 for(let i=0;i<3;i++)v+=heart(79+i*26,32,11,i<s.lives?'url(#ruby)':'#524065',i<s.lives?'#ffdcb4':'#72628b');
 v+=txt(237,38,showN(s.score),21,milk)+txt(392,38,s.passes+' / '+s.goal+' pas',16,honey,800,'end')+rect(0,62,420,4,2,'#584172')+rect(0,62,420*s.passes/s.goal,4,2,'#ffe2a0');
 return v
}
function scoreBottom(s){
 const charge=s.charges,txt1=s.boost>0?'Etkin':charge?'Güç ×'+charge:'Güç '+s.perfect%2+'/2';
 let v=rect(0,766,420,74,0,'#17132e','none',0,.93)+medal(35,801,1.1)+txt(58,808,s.stars,19,honey,900,'start');
 let label=s.mode==='cup'?cupNames[party.index]:s.mode==='duel'&&match?'Hedef '+(match.score+1):s.mode==='today'?'Günün rotası':s.mode==='solo'?nickname(s.pet):'İkiniz';
 return v+txt(181,798,label,15,milk)+txt(181,819,s.streak+' paslık seri',13,muted,600)+button('magic',280,780,123,43,txt1,charge||s.boost>0?'gold':'plate','',15)
}
function duet(s){
 if(s.phase!=='sync')return '';
 const q=clamp(s.age,0,2.75),hit=Math.abs(q-2.25)<.4;
 let v=rect(0,67,420,697,0,'#1b1234','none',0,.84);
 for(let i=0;i<2;i++){
  let y=i?253:566,c=i?aqua:rose,val=s.rhythm[i];
  v+=glow(210,y,101,c,.7)+dot(210,y,48,val===1?'#257671':'#453266',val===1?milk:c,3)+heart(210,y,28,i?'#49c5c5':'url(#ruby)')+
   dot(210,y,121-32.5*q,'none',hit?'#fff9ce':honey,hit?7:3.2)+sub(y+6,val?val===1?'Harika!':'Erken':hit?'Şimdi!':i&&isPet(s)?'Dostun':i?'Mavi':'Pembe',16,milk);
 }
 return v+rect(20,355,380,107,25,'#261c46','#a789bc',1.6)+sub(394,'Uyum anı',24,honey)+sub(425,'Halkalar çakışınca kalbine dokun.',16,milk)+sub(449,isPet(s)?'Dostun sana eşlik edecek.':'Birlikte 250 puan kazanın.',14,muted)
}
function fieldArt(s,still=false){
 let v=gg(scoreTop(s),'id="scoreTop"')+gg(scoreBottom(s),'id="scoreBottom"');
 if(!isPet(s))v+=ln('M14 420H406','#fff2b9',.9,.23)+
   tr(22,420,star(0,0,8))+tr(398,420,star(0,0,8));
 for(let i=0;i<2;i++)v+=gg(player(s,i),'id="ship'+i+'" transform="translate('+s.x[i]+' 0)"');
 v+=gg(lightTrail(s)+duet(s),'id="trail"');
 if(still)return v;
 v+=gg(rect(0,67,420,697,0,'transparent'),'id="pad" data-input="1" pointer-events="all"');
 if(s.phase==='start'){
  const pair=!isPet(s);
  let startTitle=s.mode==='cup'?cupNames[party.index]+' oynuyor':s.mode==='today'?'Günün rotası':s.mode==='duel'?'Meydan okuma':stageNames[s.level];
  v+=rect(23,231,374,369,30,'#241c45','#b297d0',1.9,.96)+txt(210,280,startTitle,24,milk)+sub(311,s.goal+' pas  •  3 can'+(s.level>=4?'  •  Rüzgâr':''),16,honey);
  v+=sub(356,pair?'Biri üstteki mavi gezgini, diğeri':'Üstteki dostun pası geri yollar.',15)+sub(380,pair?'alttaki pembe gezgini yönetsin.':'Sen alttaki gezgini kaydır.',15)+
   sub(422,'Kalp yaklaşınca gezgini sağa sola kaydır.',15,milk)+sub(447,'Altın işareti halkanın içine al.',15,milk);
  if(pair){
   v+=sub(486,'İkiniz de hazır olduğunuzda dokunun.',14,honey);
   [0,1].forEach(i=>{v+=button('ready'+i,42+175*i,510,161,58,s.twins&(1<<i)?'Hazırım!':i?'Mavi':'Pembe',i?'teal':'action',s.twins&(1<<i)?'tick':'',17)})
  }else{
   v+=sub(483,s.mode==='solo'?giftNames[s.pet]+' etkin':'Herkes aynı pas dizisinde yarışır.',14,honey);
   v+=button('start',62,511,296,57,'Başla','action','play',19)
  }
 }
 return v
}
function resultUI(){
 const s=game,pass=s.phase==='done',gradeN=grade(s);
 const duo=s.mode==='pair',homeRoute=duo||s.mode==='solo';
 let h=pass?(duo?'Birlikte başardınız!':'Rota tamam!'):'Işık söndü';
 if(s.mode==='duel'&&match)h=match.score===s.score?'Berabere!':match.score<s.score?'Öne geçtin!':'Rövanş zamanı';
 let v=panel(105,655)+circle('home',371,55,'home','Ana menü');
 v+=tr(158,204,traveler(0,pass?'happy':'idle',.54,1),.94)+
 tr(261,204,duo?traveler(1,pass?'happy':'idle',1,-1):petArt(s.mode==='solo'?s.pet:0,pass?'happy':'idle',.8,-1,s.mode==='solo'?db.bond[s.pet]:0),.95)+heart(210,162,18)+
 sub(316,h,26,milk);
 for(let j=0;j<3;j++)v+=j<gradeN?medal(210+(j-1)*56,372+(j===1?-8:0),j===1?1.94:1.52):dot(210+(j-1)*56,371,14,'#554574');
 v+=sub(452,showN(s.score)+' puan',28,honey)+sub(493,s.passes+' pas    •    '+s.perfect+' tam isabet    •    '+s.stars+' yıldız',15);
 const detail=pass&&homeRoute&&s.level%4===3?['Sonsuz gül','Orman feneri','Ay kolyesi'][Math.floor(s.level/4)]+' hatıran oldu.':
  s.mode==='solo'&&pass?nickname(s.pet)+' ile bağın  +1':s.mode==='duel'&&match?'Arkadaşının puanı  '+showN(match.score):pass?(s.syncOK?'Uyum anında 250 puan kazandınız!':'Her iki tam isabette bir güç kazanırsın.'):'Altın işaret kalbin ineceği yeri gösterir.';
 v+=sub(536,detail,14,aqua);
 const next=homeRoute&&pass&&s.level<11;
 v+=button(next?'continue':'retry',49,578,322,60,next?'Sonraki bölüm':'Tekrar oyna','action',next?'play':'replay',19);
 if(s.mode==='duel')v+=button('lastCode',49,665,322,53,'Kodumu göster','teal','code',17);
 else if(homeRoute)v+=button('retry',48,664,154,52,'Tekrar','plate','replay',16)+button('route',218,664,154,52,'Harita','plate','map',16);
 else v+=button('home',48,665,324,52,'Ana menü','plate','home',17);
 return v
}
function matchUI(){
 const rows=party.rows.slice().sort((a,b)=>b.n-a.n);
 const rank=rows.length===party.count;
 let v=panel(112,634)+ic('cup',210,189,2.08)+sub(264,rank?(rows[0].n===rows[1].n?'Beraberlik!':cupNames[rows[0].i]+' kazandı!'):'Tur bitti',26,milk);
 rows.forEach((r,i)=>{let y=326+59*i;v+=rect(48,y-32,324,49,20,i===0?'#694360':'#423567')+txt(76,y,cupNames[r.i],17,milk,800,'start')+txt(346,y,showN(r.n),18,honey,800,'end')});
 v+=button(rank?'rematch':'nextPlayer',52,571,316,60,rank?'Aynı rotada rövanş':'Sıradaki oyuncu','action',rank?'replay':'duo',17);
 return v+button('friends',52,661,316,49,'Kupadan çık')
}
function popUI(){
 let d='',y=162,h=510;
 const headline=t=>sub(229,t,24,milk);
 if(modal==='pause'){
  d=headline('Yıldız molası')+button('close',49,270,322,60,'Devam et','action','play',20)+button('sound',49,353,322,55,db.sound?'Sesi kapat':'Sesi aç','plate',db.sound?'sound':'mute')+
  button('rules',49,430,322,55,'Kurallar','plate','help')+button('confirm',49,532,322,59,'Turu bırak','plate','home')
 }else if(modal==='confirm')d=headline('Tur bırakılsın mı?')+sub(312,'Bu turun puanı kaydedilmeyecek.',16)+button('home',51,386,318,58,'Turu bırak','action')+button('pause',51,479,318,53,'Vazgeç');
 else if(modal==='options')d=headline('Ayarlar')+button('sound',51,298,318,55,db.sound?'Ses açık':'Ses kapalı','plate',db.sound?'sound':'mute')+
 button('motion',51,381,318,55,db.fx?'Hareketli efektler açık':'Hareketli efektler kapalı','plate','',16)+sub(509,'Müzik ve ses efektleri cihazda üretilir.',14)+sub(540,'İlerlemen bu cihazda saklanır.',14)+sub(614,'Aybağı  •  0.1.0',15,honey);
 else if(modal==='rules')d=headline('Pas rehberi')+sub(301,'Işık sana gelirken altın işarete kay.',16)+sub(340,'Ortadan yakala ve iki tam isabetle',16)+sub(367,'bir kalp gücü kazan.',16)+sub(423,'Güç ile zamanı yavaşlatıp halkayı büyüt.',15)+sub(467,'Klavyede yön tuşlarını ve A, D’yi kullan.',14)+button('pause',54,541,312,55,'Molaya dön','teal');
 else if(modal==='rename')d=headline('Dostunun adı')+tr(210,316,petArt(selector,'happy',.2,0,db.bond[selector]),.91)+sub(490,'En fazla 10 karakter',14)+button('saveName',52,539,316,55,'Kaydet','teal','tick');
 else if(modal==='noteOK')d=headline('Mektup mühürlendi')+glow(210,339,90)+envelope(210,337,3.2)+sub(453,'İkiniz bir bölümü tamamladığınızda',15)+sub(481,'mektubu birlikte açacaksınız.',15)+button('pair',52,550,316,56,'Sevgilimle oyna','action','love');
 else if(modal==='lastCode')d=headline('Meydan okuma kodun')+ic('code',210,320,1.34,honey)+sub(397,db.code.slice(0,5)+'  '+db.code.slice(5),27,honey)+sub(459,'Arkadaşın kendi cihazında',15)+sub(486,'Arkadaş kupası → Kod gir yolunu izlesin.',15)+button('close',56,549,308,56,'Tamam','teal');
 return rect(0,0,420,840,0,'#0f092b','none',0,.72)+panel(y,h)+d+circle('dismiss',365,y+34,'x','Kapat',36)
}
function page(){
 const w=view==='run'||view==='result'?Math.floor(game.level/4):view==='route'?Math.floor(level/4):0;
 const screens={home:mainUI,animals:animalUI,route:routeUI,help:helpUI,stats:statsUI,friends:friendUI,run:()=>fieldArt(game),result:resultUI,rank:matchUI,letters:noteUI,letter:letterCard,collection:treasures,code:codeUI};
 return definitions(w)+world(w,view==='run')+gg(screens[view](),view==='run'?'':'class="lift"')+gg(modal?popUI():'','id="modal"')+gg('','id="notice" pointer-events="none"')
}

