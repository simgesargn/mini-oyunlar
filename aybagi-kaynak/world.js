const colors=[
 ['#17173f','#542c76','#c24f88','#ff946f','#ffc38c','#563265','#853672','#b24a72','#ef83a4','#ffbd97'],
 ['#10173c','#263d75','#306994','#58bbab','#f5ce94','#173959','#294064','#24577a','#64cfb4','#94f4ce'],
 ['#16174b','#43367e','#5f75bf','#e59fc9','#ffe0ad','#362967','#50327e','#8555ac','#e2a1ef','#95e3fe']
];
function definitions(w){
 const c=colors[w];
 return '<defs>'+grad('horizon',c.slice(0,5))+grad('water',[c[7],c[5],'#211837','#110f2b'])+
  grad('blue',['#85f7ed','#40c3dc','#4250a6'])+grad('coral',['#ffbe9b','#fb6c89','#a63268'])+grad('fur0',['#8775ba','#4b477e','#332955'],true)+
  grad('fur1',['#ffe9ad','#ffc26e','#de7950'],true)+grad('fur2',['#fff9ff','#f7e2fb','#c898e2'],true)+
  grad('gold',['#fff8c8','#ffe197','#ffa25b'])+grad('ruby',['#ffb5ac','#ff6584','#cb3468'])+grad('lantern',['#ffd36c','#fffddd','#ffbd48'])+
  grad('plate',['#493569','#2b214f'])+grad('navy',['#302858','#1c183f'])+grad('action',['#ff9e8e','#fc6482','#df4075'])+
  grad('teal',['#94fff0','#54d5d4','#48bacc'])+grad('violet',['#8372c9','#574098'])+grad('textgold',['#fffde7','#ffe4a3'])+'</defs>'
}
function spire(x,y,s,c,top){
 const stone=rect(-12,-57,24,57,3,c)+path('M-18 -55L0 -96L18 -55Z',top)+ln('M0 -105V-87',top,1.8)+dot(0,-105,2.4,'#ffd8a0');
 return tr(x,y,stone+rect(-4,-45,8,14,4,'#ffe797')+rect(-7,-23,4,8,2,'#ffc881')+rect(3,-23,4,8,2,'#ffc881'),s)
}
function willowTree(x,y,s,c){
 return tr(x,y,path('M0 0L-4 -18L-26 -22L-17 -24L-26 -28L-14 -40L-19 -41L-8 -57L-14 -57L0 -84L12 -58L8 -58L19 -42L13 -42L25 -28L17 -28L25 -20L5 -20L4 0Z',c),s)
}
function branch(w,side=0){
 const c=colors[w],b='#2b1942';
 let s=ln('M-22 -6Q18 39 119 16Q155 8 166 -4',b,7)+ln('M0 -23Q9 61 57 69Q74 72 99 55',b,4)+ln('M5 34Q38 78 39 136',b,3);
 for(let i=0;i<37;i++){
  let n=mixSeed(i+side*300),x=n%117,y=(n>>>13)%44+10-x*.12;
  if(i%4===1){x=n%37;y=41+(n>>>12)%103}
  s+=el(x,y,10+i%9,9+i%5,i%3?c[6]:c[7]);
  if(w===0||w===2)s+=bloom(x+5,y+4,.39+(i%5)*.086,(n%60));
  else s+=star(x,y+8,2+i%5,'#9bf6d5')
 }
 for(let i=0;i<4;i++){
  let x=side?68+i*18:51+i*21,y=32+mixSeed(i+side*11)%57;
  s+=ln('M'+x+' 11V'+y,c[7],1.5)+dot(x,y,2.6,honey);
 }
 return gg(s,'transform="translate('+(side?420:0)+' 0) scale('+(side?-1:1)+' 1)"')
}
function world(w,playing=false){
 const c=colors[w];
 let a=rect(0,0,420,475,0,'url(#horizon)');
 const mx=w===0?307:w===1?120:291,my=playing?286:255;
 a+=glow(mx,my,136,'#ffcf94',.72)+crescent(mx,my,w===2?49:38,'#fff1bf',-18);
 if(w===2)a+=path('M0 238Q160 74 242 143Q348 229 420 29L420 87Q345 297 226 161Q165 101 0 273Z','#73fff0','none',0,.23)+ln('M0 251Q166 103 238 154Q348 250 420 55','#93ffe6',6,.24);
 for(let i=0;i<90;i++){
  const n=mixSeed(i*17+17*w),x=n%420,y=(n>>>10)%369;
  a+=i%9===0?star(x,y,4+(i%5),i%2?milk:honey):el(x,y,i%3*.35+.45,i%3*.35+.45,milk,'none',0,.55+(i%3)*.18)
 }
 a+=ln('M26 181L59 133L93 147L130 87M286 106L322 133L350 119L383 187',vanilla,1,.23);
 for(const [x,y] of [[26,181],[59,133],[93,147],[130,87],[286,106],[322,133],[350,119],[383,187]])a+=star(x,y,4.2);
 for(let i=0;i<7;i++){
  let x=i%2?390-i*9:i*12,y=257+i*21;
  a+=tr(x,y,path('M-97 4Q-81 -4 -36 -5Q-28 -17 9 -15Q31 -30 55 -9L108 4Z','#fff0cd','none',0,.22),.6+(i%4)*.18)
 }
 a+=path('M0 351Q55 311 91 363L166 406Q221 381 259 374Q346 271 420 366V471H0Z',c[7],'none',0,.73);
 if(w===1){for(let i=0;i<19;i++)a+=willowTree(i*24,441,1.05+Math.cos(i*.72)*.58,c[5])}
 else {
  const x=w===0?37:330;
  a+=spire(x+38,414,.94,c[6],c[5])+spire(x+14,413,1.15,c[6],c[5])+spire(x,423,.83,c[6],c[5])+spire(x+62,429,.73,c[6],c[5]);
  if(w===2)for(let i=0;i<5;i++)a+=spire(12+i*16,425,.84+(i%3)*.26,c[5],c[6])
 }
 a+=path('M0 391Q46 402 88 407Q143 435 178 455H269Q341 390 420 379V475H0Z',c[5]);
 for(let i=0;i<10;i++)a+=willowTree(i%2?410-i*6:i*9,439,.6+Math.sin(i*3.4)*.21,c[5]);
 a+=rect(0,444,420,396,0,'url(#water)')+ln('M0 444H420',c[9],2,.65);
 for(let j=0;j<55;j++){
  const n=mixSeed(j+6),x=n%410,y=450+(n>>>10)%175;
  a+=el(x,y,6+(n>>>17)%31,j%2?1.1:1.6,Math.abs(x-250)<62?honey:c[9],'none',0,.12+j%3*.085)
 }
 for(let j=0;j<7;j++){
  let x=[23,94,386,361,126,269,306][j],y=[279,242,361,205,321,388,333][j];
  a+=lamp(x,y,[.55,.28,.54,.45,.39,.3,.28][j],j%2?-6:4)
 }
 if(playing){
  a+=rect(0,0,420,840,0,'#171339','none',0,.39);
  for(let i=0;i<10;i++)a+=star(26+(mixSeed(i)%372),254+mixSeed(i+71)%308,3.8,c[9]);
 }else{
  a+=branch(w)+branch(w,1);
  for(let j=0;j<10;j++)a+=petal(mixSeed(j)%390,189+mixSeed(j+42)%289,.36+j%3*.14,c[8],mixSeed(j)%300)
 }
 return a
}
function headingArt(){
 let v=path('M53 148Q30 144 27 168M367 148Q390 144 393 168','none','#ffc994',1.4);
 const label=(y,c,stroke,w)=>txt(209,y,'Aybağı',76,c,800,'middle','class="brand" font-style="italic" font-family-override="Georgia" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round"');
 v+=label(178,'#462047','#462047',9)+label(173,'#fff1cb','#994361',4)+label(172,'url(#textgold)','#ffedc5',.8);
 v+=tr(210,93,heart(0,0,12)+ln('M-56 0Q-23 6 -17 0M56 0Q23 6 17 0',honey,1.6)+star(-58,0,5)+star(58,0,5));
 v+=rect(115,205,190,30,15,'#56274f','none',0,.73)+txt(211,225,'14 ŞUBAT GECESİ',14,'#ffe4ab',800,'middle','letter-spacing="2"')+star(96,220,8)+star(324,220,8);
 return v
}
function lovers(){
 let v=el(210,481,137,14,'#ffb88e','none',0,.27)+el(210,477,112,8,'#271534','none',0,.48);
 const cord=ln('M112 395Q196 429 208 343Q223 426 308 395','#ffedc9',3.1,.88);
 v+=glow(210,347,138,'#ffb97e',.54)+cord+
 gg(boat(128,465,1.09,0)+tr(128,397,traveler(0,'idle',.3,1),1.26,5),'class="floatA"')+
 gg(boat(292,465,1.09,1)+tr(292,397,traveler(1,'idle',1,-1),1.26,-5),'class="floatB"');
 v+=ln('M126 301Q153 278 180 289Q209 243 246 274Q271 259 282 291',honey,1.2,.65);
 for(const [x,y] of [[126,301],[180,289],[246,274],[282,291]])v+=star(x,y,6);
 v+=gg(glow(210,333,96,'#ffd690')+star(210,334,56,'#fff5c2'),'class="pulse"')+heart(210,334,33,'url(#ruby)','#fff4b1')+star(240,306,10)+star(175,346,6);
 return v
}
function iconScene(){
 return rect(0,0,420,420,0,'url(#horizon)')+star(54,81,23)+star(350,121,18)+glow(210,186,183)+
 tr(92,294,traveler(0,'idle',.2,1),2.26,8)+tr(331,294,traveler(1,'happy',.4,-1),2.26,-8)+heart(210,131,83,'url(#ruby)','#fff6cd')+star(268,74,32,'#fff7d3')
}

