const milk='#fff4db',honey='#ffce79',rose='#ff8397',aqua='#79f4eb',muted='#cec8ec';
function glow(x,y,r,c='#ffcd65',power=1){
 return [1,.77,.55,.33].map((v,k)=>el(x,y,r*v,r*v,c,'none',0,(.036+k*.035)*power)).join('')
}
function heart(x,y,r=12,c='url(#ruby)',edge='#ffd891'){
 return tr(x,y,path('M0 20C-4 16 -25 3 -21 -9C-18 -20 -6 -19 0 -11C7 -19 19 -20 22 -9C26 3 5 16 0 20Z',c,edge,2.6)+ln('M-15 -5Q-12 -13 -6 -10','#fffde9',3,.82),r/22)
}
function crescent(x,y,r,c='#ffdc87',a=-25){
 return tr(x,y,path('M4 -25C-36 -23 -32 29 2 25Q19 24 26 6C5 24 -19 -8 4 -25Z',c),r/25,a)
}
function petal(x,y,z=1,c='#ffabb9',a=0){
 return tr(x,y,path('M0 5Q-12 -4 -4 -7L0 -4Q7 -11 7 -4Q8 0 0 5Z',c),z,a)
}
function bloom(x,y,z=1,a=0){
 let v='';for(let j=0;j<5;j++)v+=tr(0,0,petal(0,-6,1,j%2?'#ffc2c5':'#ff93b4'),1,j*72);
 return tr(x,y,v+dot(0,0,4,'#ffe1a8')+dot(0,0,2,'#ff9158'),z,a)
}
function medal(x,y,s=1){
 return tr(x,y,path('M0 -14L4 -6L13 -5L7 2L8 12L0 8L-9 12L-7 2L-14 -5L-4 -6Z','url(#gold)','#ffedb4',1.2)+star(-2,-3,5,'#fffdec'),s)
}
function eyes(style,shade='#41233a',wide=18){
 let v='';
 for(const sign of [-1,1]){
  let x=sign*wide;
  v+=el(x*1.48,9,8.4,4.5,'#ff8790','none',0,.78)+ln('M'+(x*1.48-3)+' 8l-1 2m5 -2l-1 2','#ffdad2',1.2);
  if(style==='happy'||(style==='wink'&&sign===1))v+=ln('M'+(x-5)+' 0q5 -8 10 0',shade,3.2);
  else if(style==='blink')v+=ln('M'+(x-5)+' 0q5 4 10 0',shade,2.9);
  else v+=el(x,0,5.8,7.7,shade)+dot(x-1.5,-3,2.5,'#fff')+dot(x+2,3,1.35,'#fff4cd')
 }
 return v
}
function traveler(k,pose='idle',t=0,target=0){
 const warm=!k,edge=warm?'#6a2856':'#273467',c=warm?'#f46586':'#41c1cf',dark=warm?'#af3864':'#2773a6',shine=warm?'#ffb4ad':'#abfff0';
 const cloak=warm?'url(#coral)':'url(#blue)';
 const f=warm?1:-1,swish=Math.cos(2*t+k)*5;
 const ear=warm?bloom(-34,-34,1.26):crescent(32,-32,12,'#ffe596',35);
 const isActive=pose==='happy'||pose==='catch';
 let v=tr(0,0,path('M-22 3Q-51 30 -76 '+(18+swish)+'L-66 '+(33+swish)+'L-80 '+(44+swish)+'Q-29 54 -8 16Z',dark,edge,2.6)+ln('M-62 '+(36+swish)+'Q-38 34 -20 15',shine,3),'1 '+(1));
 if(!warm)v=gg(v,'transform="scale(-1 1)"');
 for(const j of [-1,1])v+=el(j*14,50+3*Math.sin(t*4)*j,10,9,edge,'#271a41',2)+el(j*15,48+3*Math.sin(t*4)*j,6,3,shine);
 v+=path('M-18 4Q-29 16 -35 40Q-23 52 0 47Q24 53 35 40Q25 14 17 4Z',cloak,edge,3)+
 path('M-8 19L-10 45Q-2 48 10 45L8 23Z','#fff3ca')+ln('M-31 36Q-8 47 0 38Q16 47 31 36','#ffdb93',2.3);
 for(const j of [-1,1]){
  let a=j===f?-30:17;
  if(isActive)a=-67;
  if(pose==='reach')a=-48;
  v+=tr(j*21,15,rect(-8,-2,16,24,8,c,edge,2.6)+el(0,21,8,7,'#ffdeb8',edge,2.2),1,-j*35+j*a)
 }
 const head=path('M-46 -12C-49 -50 -21 -66 4 -60Q33 -62 45 -27Q57 12 23 20Q0 25 -27 19Q-47 13 -46 -12Z',cloak,edge,3.2)+
 ln('M-37 -32Q-19 -62 14 -52',shine,4)+path('M-36 -16Q-31 -41 1 -40Q30 -38 36 -17Q45 17 0 16Q-44 17 -36 -16Z','#ffe4bf',edge,2.2)+
 (warm?path('M-37 -12C-39 -36 -11 -48 12 -39Q36 -37 37 -13Q29 -12 18 -29Q13 -19 -4 -20L0 -29Q-14 -14 -37 -12Z','#74334b')+ln('M-27 -26Q-22 -32 -16 -32','#b46567',3):
 path('M-37 -13Q-37 -42 2 -42Q38 -39 37 -14L26 -17L18 -28L16 -18L5 -25Q-6 -18 -17 -20L-13 -25Q-24 -22 -37 -13Z','#393054')+ln('M-18 -31l9 -3','#726386',3))+
 tr(2*f+target*2,-6,eyes(pose,edge,16)+(isActive?path('M-6 6Q0 9 6 6Q6 16 0 16Q-6 16 -6 6Z','#cb4e68',edge,1.6):ln('M-4 7Q0 12 5 7',edge,2.1)))+ear+
 (warm?bloom(-43,-20,.65):star(43,-21,6))+
 path('M-24 13Q0 24 24 13L27 20Q0 34 -27 20Z',dark,edge,2)+heart(0,23,7,'#ff8283');
 const cap=warm?tr(-3,-53,leafBud(),.9,-18):star(2,-52,9,'#fff8cf');
 return v+tr(0,0,head+cap,1,target*6+Math.sin(t*1.7)*2)
}
function leafBud(){return path('M0 1Q-16 -22 -19 -8Q-20 -1 0 1M0 1Q8 -26 18 -15Q21 -5 0 1Z','#f98ea6','#a43a64',2)}
function petArt(k,pose='idle',t=0,dir=0,bond=0){
 const cat=k===0,dog=k===1;
 const edge=cat?'#201b45':dog?'#713447':'#644784',body=cat?'url(#fur0)':dog?'url(#fur1)':'url(#fur2)',pale=cat?'#f4dac7':'#fff3de',shade=cat?'#211d42':'#54283d';
 const ear=cat?'#b873a8':dog?'#ed946d':'#ffc5dc',sw=Math.sin(t*4),excited=pose==='happy'||pose==='catch';
 let a=tr(21,40,ln('M3 0Q39 9 35 -22Q34 -32 25 -26',edge,16)+ln('M3 0Q39 9 35 -22Q34 -32 25 -26',cat?'#4d498a':dog?'#efa265':'#eacffc',11)+dot(25,-26,5.6,pale),dog?.83:cat?1:.53,sw*(dog?22:11));
 a+=el(0,26,27,28,body,edge,2.5)+el(0,33,18,19,pale);
 for(const j of [-1,1]){
  a+=el(j*18,49,11,7,pale,edge,2.2);
  const hand=excited?-53:dir*j*18;
  a+=tr(j*23,24,el(0,7,8.6,13,body,edge,2)+el(0,14,7,6,pale),1,hand*j+j*17)
 }
 a+=path('M-23 16Q0 25 23 16Q27 26 0 32Q-27 26 -23 16Z',bond>=3?'#ffd781':'#f96c88',edge,2.1)+heart(0,29,6.5);
 let head='';
 for(const j of [-1,1]){
   let shape=cat?path('M-10 19L-13 -24Q-12 -29 -6 -27L19 0Z',body,edge,2.8)+path('M-7 3L-9 -21L7 -2Z',ear):
    dog?path('M-8 -18Q-34 -9 -30 35Q-25 52 -9 34L7 -4Z','#bd684b',edge,2.7)+el(-24,24,4,9,'#ea855b'):
    el(0,-9,13,30,body,edge,2.6)+el(0,-11,6.8,20,ear);
   head+=gg(tr(-25,-28,shape,1,-12+sw*6+(excited?j*12:0)),'transform="scale('+(-j)+' 1)"')
 }
 head+=path('M-42 -7Q-44 -42 0 -43Q43 -42 42 -8Q51 25 0 24Q-51 25 -42 -7Z',body,edge,2.8);
 if(cat)head+=path('M-34 5Q-30 -11 -10 -3Q0 -11 10 -3Q30 -11 34 5Q37 22 0 23Q-37 22 -34 5',pale)+crescent(1,-27,9);
 if(dog)head+=path('M-33 7Q-30 -4 -14 -5Q-4 -19 1 -36Q5 -12 16 -5Q34 -4 34 7Q33 23 0 23Q-32 23 -33 7',pale)+el(-15,-19,7,3,'#fff1bd')+el(15,-19,7,3,'#fff1bd');
 if(!dog&&!cat)head+=bloom(26,-32,1)+bloom(37,-24,.64);
 head+=tr(dir*2,0,eyes(pose,shade,16)+path('M-4 4Q0 2 4 4Q0 11 -4 4',shade,shade,1.4)+ln('M-7 9Q-4 14 0 8Q4 14 7 9',shade,1.8)+(excited?el(0,14,3.3,4,'#ff8197'):''));
 if(cat)for(const sign of [-1,1])head+=tr(sign*36,7,ln('M0 0l'+(sign*11)+' -3M0 5l'+(sign*10)+' 4','#f6bfaa',1.6));
 if(bond>=8)head+=tr(0,-44,path('M-13 2L-16 -12L-5 -7L0 -18L6 -7L16 -12L12 2Z','url(#gold)','#a35554',1.7)+dot(0,-5,2.5,'#fc637e'));
 return a+tr(0,-3,head,1,dir*9+sw*2)
}
function boat(x,y,r,who){
 const c=who?'#66dbde':'#ffa49f';
 return tr(x,y,el(0,14,72,10,'#261541','none',0,.34)+
 path('M-71 -10Q0 10 71 -10Q62 17 0 18Q-62 17 -71 -10Z',who?'#37568b':'#80395b','#f6b787',2.8)+ln('M-64 -4Q0 13 64 -4',c,4)+heart(0,5,10,who?'#4bc7ce':'#f66585')+star(-36,6,5)+star(36,6,5),r)
}
function lamp(x,y,r,a=0){
 return tr(x,y,glow(0,0,55)+rect(-11,-17,22,35,8,'url(#lantern)','#ae5459',2)+path('M-9 -16L0 -25L9 -16ZM-9 16H9L6 20H-6Z','#663255')+ln('M-6 -9V10M6 -9V10','#e88353',1.5)+star(0,0,10,'#fff8d4')+ln('M0 20V30','#ff9368',2.6),r,a)
}
function loveLight(x,y,r,side=0){
 const col=side?'#97ffed':'#ff789a';
 return tr(x,y,glow(0,0,62,col,1.12)+glow(0,0,39,'#ffcc73')+dot(0,0,22,'#fff4c8','#ffcc8d',1.4)+heart(0,-1,17,side?'#3ccdcf':'url(#ruby)','#cc6c64')+star(-17,-16,7,'white')+star(21,11,6,'#fff5bd'),r)
}

