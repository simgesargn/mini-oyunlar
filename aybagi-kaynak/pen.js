const ink='#271d48',vanilla='#fff2cb';
const gg=(body,attr='')=>'<g '+attr+'>'+body+'</g>';
const tr=(x,y,body,z=1,a=0)=>gg(body,'transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')"');
const el=(x,y,rx,ry,c,s='none',w=0,op=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+op+'"/>';
const dot=(x,y,r,c,s='none',w=0)=>el(x,y,r,r,c,s,w);
const rect=(x,y,w,h,r,c,s='none',sw=0,op=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'" opacity="'+op+'"/>';
const path=(d,c,s='none',w=0,o=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ln=(d,c=ink,w=3,o=1)=>path(d,'none',c,w,o);
const txt=(x,y,v,n=16,c=ink,weight=800,anc='middle',rest='')=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="'+weight+'" fill="'+c+'" text-anchor="'+anc+'" '+rest+'>'+v+'</text>';
const grad=(id,arr,radial=false)=>'<'+(radial?'radialGradient cx=".42" cy=".25" r=".8"':'linearGradient x1="0" x2="0" y1="0" y2="1"')+' id="'+id+'">'+arr.map((c,i)=>'<stop offset="'+Math.round(100*i/(arr.length-1))+'%" stop-color="'+c+'"/>').join('')+'</'+(radial?'radialGradient':'linearGradient')+'>';
const star=(x,y,r,c='#fff4af')=>tr(x,y,path('M0 -14Q2 -3 11 0Q2 2 0 14Q-2 2 -11 0Q-2 -2 0 -14',c),r/14);
const twinkle=(x,y,s=1)=>tr(x,y,star(0,0,13)+star(13,-14,5,'white')+dot(14,8,2.7,'white'),s);
function symbol(id,c=ink){
 const L=(d,w=3.1)=>ln(d,c,w);
 const icons={
  play:path('M-7 -12Q-7 -15 -3 -13L13 -3Q16 0 13 3L-3 13Q-7 15 -7 11Z',c),
  pause:rect(-10,-11,7,22,2.5,c)+rect(3,-11,7,22,2.5,c),
  home:path('M-15 -1L0 -14L15 -1L11 -1V12H4V3H-4V12H-11V-1Z',c,c,2),
  back:L('M4 -10L-6 0L4 10',4),
  x:L('M-8 -8L8 8M8 -8L-8 8',4),
  swap:L('M-13 -5H11L5 -11M13 5H-11L-5 11',3.7),
  sound:path('M-13 -4H-8L0 -11V11L-8 4H-13Z',c,c,2)+L('M5 -5Q10 0 5 5M10 -10Q20 0 10 10',2.8),
  mute:path('M-13 -4H-8L0 -11V11L-8 4H-13Z',c,c,2)+L('M5 -4L13 4M13 -4L5 4'),
  replay:L('M-10 -5A11 11 0 1 1 -10 6M-12 -13V-4H-3',3.5),
  help:dot(0,0,13,'none',c,2.9)+L('M-4 -4Q-3 -9 2 -7Q8 -4 2 0L0 2',3.1)+dot(0,7,1.9,c),
  cog:Array.from({length:8},(_,i)=>tr(0,0,rect(-3,-15,6,8,1.5,c),1,45*i)).join('')+dot(0,0,8.6,'none',c,6),
  duo:dot(-5,-5,5.6,c)+dot(7,-4,4.7,c)+path('M-16 11Q-16 1 -5 1Q6 1 6 11Z M6 2Q16 1 16 11H9Q9 5 6 2Z',c),
  book:rect(-11,-13,22,26,4,'none',c,3)+L('M-5 -12V12M-14 -7H-9M-14 0H-9M-14 7H-9',2.4)+star(3,-1,6,c),
  chart:rect(-12,0,6,12,2,c)+rect(-3,-12,6,24,2,c)+rect(6,-5,6,17,2,c),
  tick:L('M-11 -1L-3 8L12 -9',4.1),
  lock:rect(-10,-1,20,15,4,c)+L('M-6 0V-6Q-6 -14 0 -14Q6 -14 6 -6V0'),
  calendar:rect(-12,-10,24,22,4,'none',c,2.8)+L('M-6 -13V-7M6 -13V-7M-11 -3H11M-5 3L-1 7L5 0',2.8),
  cup:ln('M-11 -9H-16Q-16 2 -8 2M11 -9H16Q16 2 8 2M0 4V12M-8 13H8','#8e522d',4)+path('M-11 -12H11Q11 5 0 6Q-11 5 -11 -12Z','#ffcb48','#b35a26',2.4)+star(0,-5,6,'#fff7bd'),
  code:L('M-4 -12L-9 12M9 -12L4 12M-12 -5H13M-14 5H11',3.3),
  send:path('M-14 -3L14 -13L5 14L-1 3Z',c)+ln('M-1 3L8 -6',vanilla,2),
  bell:ln('M-12 5Q-12 -8 0 -8Q12 -8 12 5Z M0 -12V-9M-15 10H15',c,3),
  gift:rect(-12,-5,24,18,2,'none',c,3)+L('M-15 0H15M0 -5V13M0 -5C-14 -5 -9 -19 -4 -13L0 -5C14 -5 9 -19 4 -13Z'),
  heart:path('M0 13C-6 8 -21 -3 -12 -11Q-6 -16 0 -9Q7 -16 12 -11C21 -3 6 8 0 13Z',c)
 };
 return icons[id]||''
}
const ic=(id,x,y,z=1,c=ink)=>tr(x,y,symbol(id,c),z);
