const $=id=>document.getElementById(id),stage=$('stage'),field=$('field'),saveKey='aybagi-v1';
const empty=()=>Array(12).fill(0);
function restore(){try{return JSON.parse(localStorage.getItem(saveKey))||{}}catch(_){return {}}}
let db={solo:empty(),pair:empty(),pet:0,bond:[0,0,0],fav:0,names:petNames.slice(),daily:{},records:{},sound:true,fx:true,note:'',delivered:'',count:0,code:'',...restore()};
let view='home',modal='',mode='pair',level=0,game=null,party=null,match=null,card=0,selector=0,codeBuffer='',err='',resumeFrom='home',portraitIndex=0,animT=0,saved=true,arrived='',inbox=false;
const showN=n=>Number(n||0).toLocaleString('tr-TR');
const clean=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const nickname=i=>clean(db.names[i]||petNames[i]);
function persist(){try{localStorage.setItem(saveKey,JSON.stringify(db));saved=true}catch(_){saved=false}}
function activeMap(){return mode==='pair'?db.pair:db.solo}
function total(m){return m.reduce((a,b)=>a+b,0)}
function nextStage(m){const k=m.indexOf(0);return k<0?11:k}
function press(id,art,title){
 return gg(art,'data-do="'+id+'" tabindex="0" aria-label="'+clean(title)+'" role="button" class="tap"')
}
function box(x,y,w,h,r=22,c='plate'){
 const paint={plate:['#221736','#8567a9'],navy:['#131027','#584580'],action:['#912c57','#ffbaab'],teal:['#246686','#c9fff5'],gold:['#994052','#ffedaa'],violet:['#41307c','#b2a5f9']}[c];
 return rect(x,y+4,w,h,r,paint[0])+rect(x,y,w,h,r,'url(#'+c+')',paint[1],1.65)+ln('M'+(x+r)+' '+(y+3)+'h'+Math.max(1,w-2*r),'#fff',1.8,.2)
}
function paw(x,y,z=1,c=milk){
 return tr(x,y,el(0,6,9,7,c)+el(-5,4,6,6,c)+el(5,4,6,6,c)+el(-12,-4,3.4,4.4,c)+el(-4,-10,3.6,4.8,c)+el(4,-10,3.6,4.8,c)+el(12,-4,3.4,4.4,c),z)
}
function envelope(x,y,z=1){
 return tr(x,y,rect(-17,-12,34,24,4,'#ffecc5','#c68069',1.5)+ln('M-16 -10L0 3L16 -10M-16 10L-5 1M16 10L5 1','#ca805f',1.55)+heart(0,2,6,'#ff6780','#a54660'),z)
}
function glyph(id,x,y,z=1,c=milk){
 if(id==='paw')return paw(x,y,z,c);
 if(id==='love')return heart(x,y,14*z);
 if(id==='letter')return envelope(x,y,z);
 if(id==='star')return medal(x,y,z);
 if(id==='map')return tr(x,y,path('M-15 -10L-5 -14L5 -10L15 -14V10L5 14L-5 10L-15 14Z','none',c,2.4)+ln('M-5 -12V9M5 -9V12',c,2),z);
 return ic(id,x,y,z,c)
}
function button(id,x,y,w,h,label,c='plate',ico='',sz=17){
 const col=c==='teal'?'#18364c':c==='gold'?'#673142':milk;
 const xp=ico?12:0,yp=y+h/2+sz*.34;
 const g=ico?glyph(ico,x+Math.min(w*.22,36),y+h/2,.94,col):'';
 return press(id,box(x,y,w,h,Math.min(25,h/2),c)+g+txt(x+w/2+xp,yp,label,sz,col,800),label)
}
function circle(id,x,y,ico,title,d=42){
 return press(id,box(x-d/2,y-d/2,d,d,d/2,'navy')+glyph(ico,x,y,d/52,milk),title)
}
function panel(y,h){
 return box(20,y,380,h,30,'navy')+rect(26,y+6,368,h-12,25,'none','#b095ca',1,.34)
}
function title(t,back='home'){
 return circle(back,42,53,'back','Geri')+txt(210,63,t,25,milk,900)
}
function sub(y,msg,n=15,col=muted){return txt(210,y,msg,n,col,600)}
function mainUI(){
 let v=headingArt()+lovers()+press('stats',box(20,25,99,38,19,'navy')+medal(42,44,.86)+txt(78,50,total(db.solo)+total(db.pair),17,milk),'Yıldızlarım');
 v+=circle('sound',323,44,db.sound?'sound':'mute','Ses',38)+circle('options',379,44,'cog','Ayarlar',38);
 const mainChoice=(id,y,c,ico,name,desc)=>{
  const col=c==='action'?'#fff8e8':'#193b52';
  return press(id,box(31,y,358,71,26,c)+el(77,y+35,27,26,c==='action'?'#ad245a':'#297793','none',0,.54)+glyph(ico,77,y+35,1.23,'#fff3df')+txt(116,y+32,name,21,col,900,'start')+txt(116,y+53,desc,13.5,col,700,'start')+ln('M353 '+(y+28)+'l7 7l-7 7',col,3),name)
 };
 v+=mainChoice('pair',506,'action','love','Sevgilimle oyna','Aynı ekranda iki gezgin');
 v+=mainChoice('animals',593,'teal','paw','Dostumla oyna','Bir evcil hayvan seç');
 v+=button('friends',31,683,207,48,'Arkadaş kupası','plate','duo',16)+button('today',251,683,138,48,'Günlük','plate','calendar',16);
 const nav=(x,id,ico,label)=>press(id,rect(x-48,752,96,82,18,'#fff','none',0,0)+glyph(ico,x,778,1,db.note&&id==='letters'?rose:honey)+txt(x,814,label,13.7,milk),label);
 v+=nav(58,'collection','star','Hatıralar')+nav(159,'letters','letter','Mektup')+nav(261,'help','help','Kurallar')+nav(363,'stats','chart','Karnem');
 return v
}
function animalUI(){
 let v=title('Yol arkadaşın')+panel(99,639)+sub(139,'Üçünden birini seç. Her birinin farklı bir gücü var.',14);
 for(let i=0;i<3;i++){
  const on=i===selector,y=166+i*155;
  let content=rect(34,y,352,143,21,on?'#49396d':'#312553',on?'#ffde98':'#554378',on?2.5:1.4);
  content+=glow(97,y+72,56,['#ebaeef','#ffc487','#ffaaea'][i],.65)+gg(tr(97,y+72,petArt(i,on?'happy':'idle',1.5,0,db.bond[i]),.93),'id="pet'+i+'"');
  content+=txt(165,y+36,nickname(i),20,milk,900,'start')+txt(165,y+62,giftNames[i],14,honey,800,'start');
  const lines=[['Yakındaki yıldızları','uzaktan toplar.'],['Her bölümde ilk düşüşü','kurtarır.'],['Sana gelen ışığı','yavaşlatır.']][i];
  content+=txt(165,y+87,lines[0],14,muted,600,'start')+txt(165,y+106,lines[1],14,muted,600,'start')+heart(174,y+125,7)+txt(190,y+130,db.bond[i]+' bağ puanı',12,'#ffc6cf',700,'start');
  content+=dot(359,y+28,13,on?'#82e6d9':'#493465',on?'#c1fff0':'#9272bb',1.8)+(on?ic('tick',359,y+28,.67,'#225361'):'');
  v+=press('pet'+i,content,petNames[i])
 }
 v+=button('rename',54,653,312,52,'Adını değiştir','plate','paw',16)+button('solo',35,759,350,59,'Yola çık','teal','play',20);
 return v
}
function routeUI(){
 const m=activeMap(),next=nextStage(m);
 let v=title(mode==='pair'?'İkimizin yolu':'Yıldız yolu',mode==='pair'?'home':'animals');
 v+=box(44,100,332,52,24,'navy')+medal(72,125,.95)+txt(97,132,total(m)+' / 36',17,honey,800,'start')+txt(346,132,mode==='pair'?'İki gezgin':nickname(db.pet)+' ile',16,milk,800,'end');
 for(let w=0;w<3;w++){
  const y=170+178*w;
  v+=rect(16,y,388,163,26,'#181332','#baa2ec',1.5,.86)+txt(39,y+36,realm[w],21,milk,800,'start')+txt(379,y+34,['İlk paslar','Rüzgâr','Hızlı akıntı'][w],13,[rose,aqua,honey][w],700,'end');
  v+=ln('M71 '+(y+84)+'q49 27 94 0t94 0t94 0','#7564a1',3);
  for(let j=0;j<4;j++){
   const i=4*w+j,x=69+j*94,active=i<=next,mark=m[i],sel=i===level;
   let body=rect(x-42,y+47,84,110,21,'#000','none',0,0);
   if(sel)body+=glow(x,y+87,45,'#ffdf9c')+dot(x,y+86,32,'none','#ffdfa2',1.9);
   body+=dot(x,y+86,25,active?mark?'url(#gold)':'url(#ruby)':'#3a315c',active?milk:'#605481',1.7);
   body+=active?txt(x,y+93,i+1,19,mark?ink:'white'):ic('lock',x,y+85,.74,'#a594bc');
   for(let n=0;n<3;n++)body+=n<mark?medal(x+(n-1)*17,y+132,.54):dot(x+(n-1)*17,y+132,3.7,'#7d6e9c');
   v+=press('level'+i,body,stageNames[i])
  }
 }
 v+=box(38,714,344,38,19,'navy')+txt(210,739,stageNames[level]+'  •  '+(6+Math.floor(level/2)*2)+' pas',16,milk);
 return v+button('enterRun',34,764,352,56,'Bölümü aç','action','play',20)
}
function statsUI(){
 let v=title('Karnem')+panel(124,646)+tr(172,222,traveler(0,'happy',1,1),.83)+tr(253,222,petArt(db.pet,'happy',1,-1,db.bond[db.pet]),.76);
 const vals=[['İki kişilik yıldızlar',total(db.pair)+' / 36'],['Tek kişilik yıldızlar',total(db.solo)+' / 36'],['Tamamlanan rota',db.count],['En uzun pas serisi',db.records.best||0],['Günün rekoru',db.daily[dayId()]||0],['Arkadaş kupası rekoru',db.records.cup||0]];
 vals.forEach(([k,vv],i)=>{v+=txt(50,333+51*i,k,16,muted,700,'start')+txt(370,333+51*i,vv,18,honey,900,'end')+ln('M52 '+(348+51*i)+'h316','#735887',1,.7)});
 return v+sub(660,saved?'Kayıt bu cihazda saklanır.':'Bu oturumda kalıcı kayıt kapalı.',14)+button('home',50,688,320,53,'Ana menü','plate','home')
}
function treasures(){
 let v=title('Hatıralar')+panel(108,653)+sub(149,'Her adanın son bölümünde bir hatıra kazan.',15);
 for(let i=0;i<3;i++){
  let y=177+128*i,won=!!(db.pair[4*i+3]||db.solo[4*i+3]);
  v+=rect(43,y,334,110,20,'#413461','#6b588b',1.4)+
  (won?glow(96,y+55,49)+[bloom(96,y+55,2),lamp(96,y+55,1.2),crescent(96,y+55,26)][i]:ic('lock',96,y+53,1.24,muted))+
  txt(152,y+41,['Sonsuz gül','Orman feneri','Ay kolyesi'][i],19,milk,800,'start')+
  txt(152,y+68,realm[i],15,muted,600,'start')+txt(152,y+91,won?'Senin oldu':(i*4+4)+'. bölümü geç',14,won?aqua:honey,800,'start')
 }
 return v+sub(604,'Dostunla bitirdiğin her bölüm 1 bağ puanı verir.',14)+sub(634,'3 puanda altın fular, 8 puanda taç kazanırsın.',14,honey)+button('animals',53,676,314,55,'Dostlarımı gör','teal','paw')
}
function friendUI(){
 let v=title('Arkadaş kupası')+panel(110,676)+ic('cup',210,182,2.3)+sub(252,'Aynı telefonda',23,milk)+sub(284,'Herkes aynı 14 pası sırayla dener.',15);
 for(let i=0;i<3;i++)v+=button('cup'+(2+i),39+i*117,316,107,63,(i+2)+' kişi',['action','teal','gold'][i],'',17);
 v+=sub(423,'Kupa maçlarında yardımcı güçler kapalı.',14)+ln('M51 454H370','#766290',1.5)+sub(498,'Ayrı telefonlarda',22,milk)+sub(531,'Oyna, çıkan kodu gönder ve puanını karşılaştır.',14);
 v+=button('duel',52,568,316,57,'Meydan oku','action','play',18)+button('code',52,648,316,54,'Kod gir','plate','code',17);
 if(db.code)v+=press('lastCode',rect(73,719,274,46,20,'#42335f')+txt(210,749,'Son kodumu göster',15,honey),'Son kodumu göster');
 return v
}
function helpUI(){
 let s=title('Nasıl oynanır?')+panel(107,653);
 const rows=[['Işığı karşıla','Ekranın sana ait yarısında parmağını','sağa sola kaydır. Kalp sana yaklaşınca','ışık halkanın içinde kalsın.'],
 ['İkiniz de oyundasınız','Pembe gezgin altta, mavi gezgin üstte.','Aynı anda hareket edebilirsiniz. Dostunla','oynarken üst tarafı o yönetir.'],
 ['Pası yönlendir','Işığı halkanın kenarıyla yakalarsan','dönüş açısı değişir. Ortadan yakalarsan','tam isabet bonusu kazanırsın.'],
 ['Kalp gücünü kullan','Her iki tam isabette bir güç kazanırsın.','Kalp havadayken Güç düğmesine bas.','Zaman yavaşlar, halkanız genişler.']];
 rows.forEach(([head,...lines],i)=>{
  const y=155+i*145;
  s+=dot(61,y-6,15,'#684573')+txt(61,y,i+1,15,honey)+txt(87,y,head,18,milk,900,'start');
  lines.forEach((l,j)=>{s+=txt(49,y+33+24*j,l,15,muted,600,'start')})
 });
 return s+sub(726,'Yıldızı topla, hiç kaçırma ve bölümü bitir.',14,honey)+button('home',46,776,328,48,'Anladım','teal','tick')
}
function noteUI(){
 let n=db.note;
 let body=title('Gizli mektup')+panel(113,642)+glow(210,210,88,'#ffb56a')+envelope(210,211,3)+sub(310,'Bölüm bitince açılır',21,milk)+sub(350,'Sevgilinle tamamlayacağın ilk bölümün',15)+sub(374,'sonunda bu not ikinize gösterilecek.',15);
 body+=sub(571,'Yalnızca bu cihazda kalır. En fazla 115 karakter.',13);
 return body+button('keepNote',46,600,328,58,'Mektubu mühürle','action','letter',18)+button('erase',46,680,328,46,n?'Bekleyen notu sil':'Vazgeç','plate','',16)
}
function codeUI(){
 return title('Arkadaş kodu','friends')+panel(134,553)+ic('code',210,202,1.75,honey)+sub(267,'11 haneli kodu yaz.',21,milk)+sub(299,'Aynı rotada yüksek puanı hedefle.',15)+sub(471,err,15,rose)+button('accept',45,510,330,58,'Oyna','teal','play',19)+button('friends',45,592,330,51,'Vazgeç')
}
function linesFor(t,width=28){
 let left=Array.from(t.trim()),out=[];
 while(left.length){
  let n=Math.min(width,left.length);
  if(n<left.length){let found=left.slice(0,n+1).lastIndexOf(' ');if(found>=18)n=found}
  out.push(left.splice(0,n).join('').trim());while(left[0]===' ')left.shift()
 }
 return out
}
function letterCard(){
 let rows=linesFor(arrived,24),v=title('Bir mektubun var','toResult')+panel(127,622);
 v+=rect(43,185,334,429,26,'#ffefcc','#ffb698',2)+tr(210,185,heart(0,0,34))+
 txt(210,267,'Sana…',25,'#ae4261')+bloom(74,209,.94)+bloom(345,581,1.28);
 rows.forEach((r,j)=>v+=txt(210,318+j*32,clean(r),16,'#512c46',700,'middle','textLength="'+Math.min(284,Math.max(12,Array.from(r).length*8.4))+'" lengthAdjust="spacingAndGlyphs"'));
 return v+button('toResult',52,662,316,56,'Sonuca dön','action','love')
}

