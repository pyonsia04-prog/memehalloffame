const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const data=JSON.parse(fs.readFileSync(path.join(root,'atlas-data.js'),'utf8').replace(/^globalThis.MemeAtlasData = /,'').replace(/;\s*$/,''));
const scenes=new Map();
for(const line of fs.readFileSync(path.join(root,'gallery-scenes.txt'),'utf8').trim().split(/\r?\n/)){
  const [id,scene]=line.trim().split(/\s+/);
  scenes.set(id.startsWith('HOF-')?id:'EX-'+id,scene);
}
const palettes=[
  ['#243355','#5478cf','#87b9ee','#ffb96f','#e6efff','#f8f4e9'],
  ['#342b54','#7960c9','#b2a0eb','#ff9d80','#eee8ff','#fff3e6'],
  ['#243d42','#43988f','#9cd9c4','#ffc278','#dff5ed','#fff6e7'],
  ['#442e42','#c46680','#efabb7','#ffd07f','#fce7ec','#fff4eb'],
  ['#29374d','#537eab','#a8cce3','#ffbf70','#e3eff6','#fff6e6'],
  ['#41324e','#906caa','#cba8d6','#ffab82','#f5e9f7','#fff4e9'],
  ['#3c3631','#b47745','#e5ad71','#8ecdc9','#fff0db','#fff8ed'],
  ['#233d51','#427f9e','#85c5d0','#f7ab89','#e0f4f5','#fff4e6']
];
function makeArt(e,scene,index){
  const [ink,main,light,accent,soft,paper]=palettes[index%palettes.length];
  const T='url(#tone)', W='url(#warm)', B='url(#blue)';
  const P=(d,f='none',extra='')=>'<path d="'+d+'" fill="'+f+'" '+extra+'/>';
  const C=(x,y,r,f,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+extra+'/>';
  const E=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
  const R=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const G=(s,x=0,y=0,k=1,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+k+')">'+s+'</g>';
  const shine=P('M-34 -29 Q-24 -41 -9 -43','none','stroke="#fff" stroke-opacity=".7" stroke-width="4"');
  const eyes=(mood='calm')=>{
    if(mood==='surprise')return C(-15,-9,7,paper)+C(15,-9,7,paper)+C(-14,-9,2,ink)+C(15,-9,2,ink)+E(0,14,6,9,ink);
    if(mood==='frown')return P('M-25 -13 l15 5 M10 -8 l15 -5','none')+C(-16,-4,3,ink)+C(16,-4,3,ink)+P('M-12 16 Q0 8 12 16');
    return C(-15,-8,3.5,ink)+C(15,-8,3.5,ink)+P('M-12 10 Q0 22 12 10');
  };
  function person(mood='calm',clothes=T){
    return P('M-48 55 Q-46 18 -23 13 L23 13 Q46 18 48 55Z',clothes)+
      P('M-20 17 L0 38 20 17',paper)+P('M-7 30 L0 40 7 30 5 22 -5 22Z',W)+
      E(-34,-5,6,10,W)+E(34,-5,6,10,W)+P('M-34 -18 Q-34 -48 0 -49 Q36 -48 35 -15 L31 5 Q28 27 0 29 Q-27 25 -32 5Z',paper)+
      P('M-35 -12 Q-42 -45 -15 -53 Q12 -66 35 -40 Q42 -27 33 -10 L26 -28 Q3 -20 -17 -35 Q-23 -19 -35 -12Z',ink)+eyes(mood);
  }
  function animal(kind){
    let ears=kind==='cat'||kind==='fox'?P('M-36 -17 L-43 -49 -13 -31 M13 -31 L43 -49 36 -15',W):
      kind==='rabbit'?P('M-27 -27 Q-41 -78 -22 -76 Q-10 -74 -9 -35 M9 -35 Q11 -77 25 -76 Q39 -72 27 -26',W):
      kind==='deer'?P('M-29 -25 l-17 -27 2 -12 M-43 -46 l-13 -8 M29 -25 l17 -27 -2 -12 M43 -46 l13 -8','none','stroke-width="5"'):
      P('M-32 -25 Q-58 -32 -48 1 Q-43 10 -32 8 M32 -25 Q58 -32 48 1 Q43 10 32 8',T);
    const face=kind==='owl'?C(-17,-8,15,paper)+C(17,-8,15,paper)+C(-17,-8,5,ink)+C(17,-8,5,ink)+P('M-7 4 L0 15 7 4Z',W):
      C(-16,-7,4,ink)+C(16,-7,4,ink)+P('M-7 4 Q0 0 7 4 L0 10Z',ink)+P('M-13 13 Q0 22 13 13');
    return E(0,45,43,16,T)+ears+P('M-39 -12 Q-37 -41 0 -42 Q38 -40 40 -10 Q46 24 19 34 Q0 43 -23 31 Q-44 21 -39 -12Z',T)+face+P('M-32 -22 Q-21 -34 -9 -35','none','stroke="#fff" stroke-opacity=".7" stroke-width="4"');
  }
  function bubble(mark){
    const b=P('M-48 -32 Q-48 -45 -34 -45 H34 Q48 -45 48 -31 V9 Q48 23 34 23 H-4 L-24 41 -22 23 H-34 Q-48 23 -48 9Z',B);
    if(mark==='question')return b+P('M-11 -23 Q-10 -36 3 -36 Q18 -36 18 -24 Q18 -15 7 -10 Q0 -6 0 0','none','stroke-width="5"')+C(0,10,3.5,ink);
    if(mark==='stamp')return b+P('M-15 -7 l10 10 23 -23','none','stroke-width="6"');
    return b+[-20,0,20].map(x=>C(x,-11,4,ink)).join('');
  }
  function ball(kind){
    let s=C(0,0,43,kind==='basketball'?W:paper);
    if(kind==='basketball')s+=P('M-42 0 Q0 0 42 0 M0 -42 Q-17 0 0 42 M-30 -30 Q2 0 -30 30 M30 -30 Q-2 0 30 30');
    else if(kind==='baseball')s+=P('M-27 -33 Q-4 0 -27 33 M27 -33 Q4 0 27 33','none','stroke="'+main+'" stroke-width="3"')+[-22,-11,0,11,22].map(y=>P('M-27 '+(y-3)+' l8 6 M27 '+(y-3)+' l-8 6','none','stroke="'+accent+'" stroke-width="3"')).join('');
    else s+=P('M0 -19 L18 -7 12 14 -12 14 -18 -7Z',T)+P('M0 -19 L0 -42 M18 -7 L39 -14 M12 14 L24 35 M-12 14 L-24 35 M-18 -7 L-39 -14');
    return s;
  }
  function notes(){return P('M-19 22 V-30 L30 -41 V11 M-19 -20 L30 -31','none','stroke-width="6"')+E(-29,24,13,9,W)+E(20,13,13,9,W);}
  function star(){return P('M0 -48 L10 -15 43 -16 17 4 27 37 0 17 -27 37 -17 4 -43 -16 -10 -15Z',W);}
  function book(open=false){
    return open?P('M0 -25 Q-19 -43 -45 -32 V30 Q-19 20 0 37 Q20 20 45 30 V-32 Q19 -43 0 -25Z',paper)+P('M0 -25 V37 M-35 -17 Q-20 -24 -9 -15 M-35 -5 Q-20 -12 -9 -3 M9 -15 Q23 -24 35 -17 M9 -3 Q23 -12 35 -5'):
      R(-33,-43,66,86,8,T)+R(-26,-37,53,68,4,B)+P('M-24 33 H27 M-19 -25 H17 M-19 -14 H9');
  }
  function screen(kind){
    let frame=R(-47,-36,94,63,8,T)+R(-40,-29,80,48,4,paper)+P('M-15 27 L-20 37 H20 L15 27',T);
    if(kind==='game')return frame+G(P('M-22 -10 Q-32 -10 -34 7 Q-35 17 -25 17 L-14 7 H14 L25 17 Q35 17 34 7 Q32 -10 22 -10Z',W)+P('M-22 -2 v10 M-27 3 h10')+C(20,1,3,ink)+C(26,7,3,ink),0,-5,.72);
    if(kind==='tv'||kind==='film')return frame+P('M-10 -23 L16 -5 -10 12Z',W);
    return frame+P('M-28 -15 H8 M-28 -5 H25 M-28 5 H15','none','stroke="'+main+'" stroke-width="4"');
  }
  function food(kind){
    if(kind==='icecream')return P('M-20 -1 L0 45 20 -1Z',W)+P('M-12 9 l23 14 M-6 23 l15 -13')+C(0,-17,23,B)+C(-19,-11,11,B)+C(18,-10,12,B);
    if(kind==='sushi')return E(0,25,45,13,B)+R(-32,-4,64,24,10,paper)+P('M-34 -4 Q-20 -24 2 -14 Q26 -19 35 -3 L29 5 H-28Z',W)+P('M-21 -8 l9 9 M-6 -12 l10 12 M10 -12 l9 12');
    return E(0,19,44,14,B)+P('M-39 9 Q-32 40 0 42 Q33 40 39 9Z',T)+E(0,8,39,11,paper)+P('M-27 7 Q-18 -8 -7 5 Q0 -12 11 3 Q23 -7 29 8',W);
  }
  function motif(n){
    if(n==='arrow')return P('M-43 -10 H9 V-28 L45 0 9 28 V10 H-43Z',W)+P('M-32 -4 H5','none','stroke="#fff" stroke-opacity=".7" stroke-width="4"');
    if(n==='line'||n==='distance')return P('M-43 0 H43 M-43 -12 V12 M43 -12 V12','none','stroke="'+main+'" stroke-width="6"')+P('M-28 -7 l-10 7 10 7 M28 -7 l10 7 -10 7');
    if(n==='pause')return C(0,0,42,B)+R(-18,-22,12,44,4,T)+R(6,-22,12,44,4,T);
    if(n==='mute')return P('M-39 -10 H-22 L-3 -28 V28 L-22 10 H-39Z',B)+P('M10 -12 l25 25 M35 -12 l-25 25','none','stroke="'+accent+'" stroke-width="6"');
    if(n==='wheel')return C(0,0,39,B)+C(0,0,30,paper)+P('M0 -29 V29 M-29 0 H29 M-21 -21 L21 21 M21 -21 L-21 21')+C(0,0,6,W);
    if(n==='brain')return P('M-2 -35 Q-20 -48 -29 -31 Q-48 -24 -43 -8 Q-53 9 -35 20 Q-30 38 -8 34 L0 27 Q16 39 31 26 Q48 19 43 2 Q51 -15 36 -25 Q25 -43 8 -35Z',W)+P('M0 -35 Q-7 -20 0 -8 T0 27 M-29 -27 Q-13 -27 -16 -12 M-40 1 Q-25 -3 -21 10 M-30 22 Q-18 13 -8 22 M29 -25 Q12 -20 16 -8 M39 4 Q23 -1 21 11 M29 24 Q17 14 8 24');
    if(n==='board')return R(-44,-34,88,57,5,T)+R(-37,-28,74,44,3,B)+P('M-26 -14 H16 M-26 -3 H3 M-26 8 H25 M-19 23 l-7 18 M19 23 l7 18');
    if(n==='bag')return R(-33,-23,66,62,9,T)+P('M-18 -23 V-31 Q-18 -43 0 -43 Q18 -43 18 -31 V-23','none','stroke-width="5"')+R(-22,3,44,26,5,B);
    if(n==='hat')return P('M-34 13 Q-38 -28 0 -32 Q38 -28 34 13Z',T)+P('M-46 12 Q0 3 46 12 Q44 25 0 26 Q-44 25 -46 12Z',W)+P('M-22 -18 Q-4 -29 10 -24');
    if(n==='gloves')return G(P('M-17 24 Q-31 11 -28 -2 L-21 -26 Q-18 -32 -13 -28 L-10 -10 -6 -35 Q-3 -42 3 -36 L5 -10 10 -29 Q14 -35 19 -29 L20 -4 27 -15 Q32 -20 36 -12 L30 13 Q21 34 1 36Z',T),-14,0,.78,-20)+G(P('M-17 24 Q-31 11 -28 -2 L-21 -26 Q-18 -32 -13 -28 L-10 -10 -6 -35 Q-3 -42 3 -36 L5 -10 10 -29 Q14 -35 19 -29 L20 -4 27 -15 Q32 -20 36 -12 L30 13 Q21 34 1 36Z',W),20,5,.72,20);
    if(n==='mask')return P('M-44 -18 Q-23 -35 0 -17 Q24 -35 44 -18 L35 12 Q18 23 0 7 Q-18 23 -35 12Z',T)+E(-21,-6,10,7,paper)+E(21,-6,10,7,paper);
    if(n==='leaf')return P('M-38 33 Q-46 -26 37 -38 Q43 28 -38 33Z',T)+P('M-38 33 Q-2 -1 29 -25 M-15 10 L-17 -11 M3 -6 L22 -5');
    if(n==='river')return P('M-14 -43 Q35 -28 0 -12 Q-23 2 18 13 Q47 24 35 43 H-34 Q-43 24 -12 12 Q-40 0 -17 -15 Q13 -29 -14 -43Z',B)+P('M-10 -23 Q8 -19 -4 -12 M-18 18 Q-29 26 -14 33','none','stroke="#fff" stroke-width="4"');
    if(n==='flag')return P('M-30 42 V-40 M-30 -35 Q-8 -45 8 -32 Q25 -20 40 -31 V1 Q21 14 6 1 Q-10 -10 -30 0Z',W)+C(-30,-42,4,T);
    if(n==='sky')return C(19,-21,14,W)+P('M-42 13 Q-51 0 -39 -8 Q-27 -18 -17 -8 Q-12 -31 9 -26 Q24 -21 25 -9 Q46 -10 46 5 Q46 17 30 18Z',B);
    if(n==='toy')return R(-35,-20,70,54,12,T)+C(-17,-1,9,paper)+C(17,-1,9,paper)+P('M-15 19 Q0 28 15 19 M0 -20 V-36')+C(0,-40,5,W);
    if(n==='stamp')return P('M-14 1 Q-13 -9 -20 -17 Q-26 -37 0 -40 Q26 -37 20 -17 Q13 -9 14 1Z',W)+R(-34,0,68,16,5,T)+R(-40,19,80,13,4,B);
    if(n==='sound')return P('M-39 -13 H-22 L-5 -29 V29 L-22 13 H-39Z',T)+P('M8 -14 Q23 0 8 14 M18 -25 Q44 0 18 25','none','stroke="'+accent+'" stroke-width="5"');
    if(n==='number'){
      const digits=(e.name.match(/\d+/)?.[0]||'1').slice(0,4);
      return R(-43,-32,86,64,12,T)+'<text x="0" y="13" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="'+(digits.length>2?25:38)+'" stroke="none" fill="'+paper+'">'+digits+'</text>';
    }
    if(n==='toy'||n==='board')return '';
    if(n==='chair')return R(-27,-39,54,44,9,T)+R(-33,3,66,13,4,W)+P('M-24 16 L-31 41 M24 16 L31 41');
    if(n==='wheel')return '';
    if(n==='shoe')return P('M-41 10 Q-20 14 -9 -14 L8 -4 Q17 9 39 13 Q48 17 44 30 H-41Z',T)+P('M-41 25 H44 M-6 -4 l11 6 M-13 4 l11 6','none','stroke="'+paper+'" stroke-width="4"');
    if(n==='hat'||n==='gloves'||n==='mask')return '';
    if(n==='woman')return P('M-39 -15 Q-44 -54 0 -55 Q45 -53 41 -13 L48 36 H-48Z',T)+person('calm',B);
    if(n==='elder')return person('frown',B)+P('M-30 -21 Q-16 -31 -2 -23 M5 -23 Q18 -31 30 -21','none','stroke="'+light+'" stroke-width="5"');
    if(['dog','cat','rabbit','deer','owl','frog','pig','marmot','gorilla','animal','creature','mascot','lion','bird','alien'].includes(n)){
      if(n==='frog')return E(0,36,40,16,T)+C(-23,-25,15,B)+C(23,-25,15,B)+E(0,-2,43,32,T)+C(-23,-25,5,ink)+C(23,-25,5,ink)+P('M-27 6 Q0 27 27 6');
      if(n==='alien')return P('M-42 -12 Q-39 -53 0 -52 Q39 -53 42 -12 Q43 19 0 39 Q-43 19 -42 -12Z',T)+E(-18,-10,12,8,ink)+E(18,-10,12,8,ink)+P('M-9 18 Q0 23 9 18');
      if(n==='bird'||n==='owl')return animal('owl')+P('M-8 1 L0 12 8 1Z',W);
      if(n==='marmot'||n==='gorilla'||n==='lion')return animal('dog')+P('M-22 19 Q0 30 22 19','none','stroke="'+accent+'" stroke-width="4"');
      return animal(n);
    }
    if(['person','woman','elder','suit','teacher','glasses','face','people','crowd','team','dance'].includes(n)){
      if(n==='people'||n==='crowd'||n==='team')return G(person(),-25,0,.75)+G(person(),25,0,.75);
      if(n==='dance')return G(person('calm'),0,-5,.85,-12)+P('M-38 37 Q-8 48 33 36 M-42 -20 l-8 -12','none','stroke="'+accent+'" stroke-width="4"');
      if(n==='glasses')return person()+R(-29,-17,22,14,4,'none')+R(7,-17,22,14,4,'none')+P('M-7 -11 H7');
      return person(n==='face'?'surprise':n==='elder'?'frown':'calm',n==='suit'||n==='teacher'?T:B);
    }
    if(['chat','speech','question','stamp','dots','sound'].includes(n))return bubble(n);
    if(['baseball','soccer','basketball','ball'].includes(n))return ball(n);
    if(['book','manga','page','scroll','archive'].includes(n))return book(n!=='archive')+(n==='manga'?P('M-35 -23 l24 18 -24 18Z M10 -20 l24 17 -24 17Z',B):'');
    if(['screen','tv','game','film','computer','office'].includes(n))return screen(n);
    if(n==='phone')return R(-23,-46,46,92,8,T)+R(-17,-36,34,65,4,paper)+P('M-8 -41 H8')+C(0,37,3,paper)+P('M-10 -9 H10 M-10 1 H6','none','stroke="'+main+'" stroke-width="4"');
    if(n==='keyboard')return R(-48,-22,96,44,8,T)+Array.from({length:12},(_,i)=>R(-39+(i%6)*14,-13+Math.floor(i/6)*13,10,8,2,paper)).join('');
    if(n==='music')return notes();
    if(n==='headphones')return P('M-36 8 V-10 Q-36 -42 0 -42 Q36 -42 36 -10 V8','none','stroke="'+main+'" stroke-width="11"')+R(-44,0,18,28,6,W)+R(26,0,18,28,6,W);
    if(n==='mic')return G(R(-13,-42,26,44,13,B)+P('M-23 -7 Q-23 19 0 20 Q23 19 23 -7 M0 20 V38 M-16 38 H16'),0,0,1,20);
    if(n==='hand')return P('M-26 26 Q-36 13 -31 3 Q-26 -5 -18 4 L-12 10 -12 -31 Q-10 -40 -4 -37 L0 -12 2 -39 Q4 -46 10 -40 L13 -12 16 -31 Q21 -37 25 -30 L25 -7 30 -19 Q36 -23 40 -15 L35 12 Q28 37 6 39Z',W)+P('M-7 10 Q6 3 17 13');
    if(['heart','smile','laugh','frown','surprise','tears','thinking'].includes(n)){
      if(n==='heart')return P('M0 39 Q-54 7 -43 -23 Q-30 -48 0 -24 Q30 -48 43 -23 Q54 7 0 39Z',W);
      return C(0,0,42,B)+eyes(n==='surprise'?'surprise':n==='frown'?'frown':'calm')+(n==='tears'?P('M-23 -1 q-10 16 0 19 q10 -3 0 -19 M23 -1 q-10 16 0 19 q10 -3 0 -19',T):'');
    }
    if(['spark','light','magic','sun','exclamation'].includes(n))return star()+C(0,0,7,paper);
    if(n==='grass')return P('M-43 32 Q-45 -7 -31 -31 Q-31 4 -12 17 Q-16 -16 2 -43 Q-3 -7 10 16 Q20 -20 39 -29 Q27 2 32 33Z',T);
    if(['fire','cloud','rain','wave','water','sound'].includes(n)){
      if(n==='fire')return P('M0 41 Q-43 34 -36 4 Q-27 -14 -16 -22 Q-18 -2 -4 0 Q-8 -25 14 -44 Q13 -24 32 -9 Q48 12 30 32 Q17 42 0 41Z',W)+P('M0 37 Q-18 25 0 7 Q16 20 13 36Z',paper);
      if(n==='water'||n==='wave')return P('M-47 0 Q-34 -15 -20 0 T8 0 T36 0 L46 23 Q32 39 17 23 T-12 23 T-40 23Z',B);
      return P('M-37 20 Q-51 6 -37 -7 Q-28 -16 -18 -13 Q-14 -37 8 -35 Q30 -33 32 -13 Q48 -9 47 6 Q46 20 31 20Z',B)+(n==='rain'?P('M-20 27 l-7 12 M0 27 l-7 12 M20 27 l-7 12'): '');
    }
    if(['money','chart','number','loop','copy','team'].includes(n)){
      if(n==='money')return R(-44,-27,77,44,5,T)+G(R(-39,-24,77,44,5,B)+C(0,-2,13,W)+P('M-30 -13 h8 M22 8 h8'),8,8);
      if(n==='chart')return P('M-40 -39 V33 H42')+R(-31,8,15,24,3,B)+R(-8,-7,15,39,3,T)+R(15,-25,15,57,3,W)+P('M-31 -5 L-7 -17 19 -31 35 -39','none','stroke="'+accent+'" stroke-width="4"');
      if(n==='loop')return P('M-31 -4 Q-26 -36 8 -33 Q30 -30 34 -12 L42 -21 M34 -12 L25 -20 M31 7 Q24 36 -8 33 Q-28 30 -34 11 L-42 21 M-34 11 L-24 19','none','stroke="'+main+'" stroke-width="7"');
      return R(-40,-38,80,76,12,B)+P('M-23 -13 H-8 V13 H-23Z M8 -13 H23 V13 H8Z',W);
    }
    if(['train','car','bike','ship','road','plane'].includes(n)){
      if(n==='ship')return P('M-46 11 H46 L30 32 H-27Z',T)+R(-24,-11,43,22,3,B)+R(-10,-27,15,16,3,W)+P('M-45 38 Q-30 30 -15 38 T15 38 T45 38');
      if(n==='bike')return C(-29,18,18,'none')+C(29,18,18,'none')+P('M-29 18 L-11 -9 3 18 -29 18 M3 18 L19 -13 29 18 M19 -13 L14 -24 H25 M-18 -12 H-6','none','stroke="'+main+'" stroke-width="4"');
      return R(-46,-27,92,48,10,T)+R(-37,-20,25,20,4,paper)+R(-5,-20,25,20,4,paper)+R(27,-20,12,20,3,W)+C(-27,24,9,ink)+C(27,24,9,ink)+C(-27,24,4,paper)+C(27,24,4,paper);
    }
    if(['food','sushi','bowl','icecream','drink','bottle','bucket'].includes(n)){
      if(['drink','bottle','bucket'].includes(n))return P('M-22 -28 H22 L17 39 H-17Z',B)+E(0,-28,22,7,paper)+R(-13,-11,26,25,4,W)+P('M8 -28 L17 -43 H28');
      return food(n);
    }
    if(['clock','calendar'].includes(n))return C(0,0,42,B)+C(0,0,34,paper)+P('M0 -25 V0 L18 12','none','stroke-width="5"')+C(0,0,4,W);
    if(['space','planet','moon','sky'].includes(n))return C(0,0,31,T)+P('M-43 15 Q-56 25 -35 28 Q0 34 40 7 Q54 -4 42 -9','none','stroke="'+accent+'" stroke-width="7"')+C(30,-30,5,W);
    if(['tree','mountain','map','river','pyramid','castle','city','school','house','shop','door','court','podium','stage','table'].includes(n)){
      if(n==='tree')return R(-5,5,10,35,3,W)+C(-19,-6,20,T)+C(16,-8,22,T)+C(0,-24,24,B);
      if(n==='mountain'||n==='pyramid')return P('M-49 31 L0 -43 49 31Z',T)+P('M0 -43 L49 31 9 31Z',B)+P('M-17 -16 L0 -43 16 -18Z',paper);
      if(n==='map')return P('M-43 -29 L-15 -40 14 -27 43 -38 V26 L14 38 -15 25 -43 36Z',B)+P('M-15 -40 V25 M14 -27 V38 M-33 12 L-19 -7 1 6 28 -13','none','stroke="'+accent+'" stroke-width="4"');
      if(n==='door')return R(-30,-45,60,88,5,T)+R(-23,-38,46,80,3,B)+C(13,4,4,W);
      if(n==='podium'||n==='table'||n==='stage')return R(-44,1,88,13,4,B)+P('M-33 14 L-25 39 H25 L33 14Z',T)+R(-38,-12,76,13,4,W);
      return P('M-44 -7 L0 -42 44 -7Z',W)+R(-35,-7,70,46,3,T)+[-22,0,22].map(x=>R(x-5,1,10,30,2,paper)).join('')+R(-42,34,84,7,3,B);
    }
    if(['shoe','hat','gloves','jacket','mask'].includes(n))return P('M-41 10 Q-20 14 -9 -14 L8 -4 Q17 9 39 13 Q48 17 44 30 H-41Z',T)+P('M-41 25 H44','none','stroke="'+paper+'" stroke-width="5"');
    if(['cube','blocks','grid','triangle','puzzle','pixel'].includes(n))return P('M0 -43 L40 -22 0 0 -40 -22Z',W)+P('M-40 -22 L0 0 V43 L-40 21Z',T)+P('M40 -22 L0 0 V43 L40 21Z',B);
    if(['mirror','glass','palette','light'].includes(n))return E(0,0,32,43,T)+E(0,0,25,35,B)+P('M-13 -13 L6 -26 M-13 1 L15 -22','none','stroke="#fff" stroke-width="4"');
    if(['lab','bottle','bath'].includes(n))return P('M-14 -42 H14 V-30 H9 V-7 L31 29 Q36 42 20 43 H-20 Q-36 42 -31 29 L-9 -7 V-30 H-14Z',B)+P('M-23 15 Q-9 9 0 15 T23 15 L30 32 Q33 39 20 39 H-20 Q-33 39 -30 32Z',W)+C(-6,23,4,paper);
    if(['camera','eye'].includes(n))return R(-43,-24,86,57,8,T)+R(-22,-34,27,11,3,B)+C(0,4,21,paper)+C(0,4,14,B)+C(-4,0,4,paper)+C(31,-12,4,W);
    if(['mail','link','news'].includes(n))return R(-43,-27,86,54,6,B)+P('M-42 -22 L0 6 42 -22 M-42 24 L-12 -1 M42 24 L12 -1');
    return star();
  }
  const parts=scene.split('+');
  const a=motif(parts[0]),b=motif(parts[1]||'spark');
  const has=(...names)=>names.some(n=>parts.includes(n));
  let setting='';
  if(has('baseball','soccer','basketball','ball','team')){
    setting='<g fill="none" stroke="'+paper+'" stroke-width="3" opacity=".55"><path d="M-30 314 L315 225 670 314 M90 360 L315 255 550 360 M130 307 L315 263 498 307"/><circle cx="315" cy="264" r="13"/></g>';
  }else if(has('space','planet','moon','sky','light','magic')){
    setting='<g fill="'+paper+'" opacity=".8">'+Array.from({length:19},(_,i)=>'<circle cx="'+((i*79+37)%630)+'" cy="'+((i*41+19)%235)+'" r="'+(i%3+1)+'"/>').join('')+'</g>';
  }else if(has('screen','tv','film','computer','game','phone','keyboard')){
    setting='<g fill="none" stroke="'+main+'" opacity=".2" stroke-width="2"><path d="M0 80 H640 M0 108 H640 M0 136 H640 M0 164 H640 M0 192 H640 M0 220 H640"/><rect x="30" y="55" width="580" height="180" rx="18"/></g>';
  }else if(has('music','dance','stage','mic','headphones')){
    setting='<path d="M60 0 L150 0 260 260 120 260Z M510 0 H580 L515 260 H390Z" fill="'+paper+'" opacity=".46"/><path d="M0 0 H640 V18 H0Z" fill="'+ink+'" opacity=".18"/>';
  }else if(has('book','manga','page','archive','scroll','school','board','teacher')){
    setting='<g stroke="'+main+'" stroke-width="2" opacity=".25"><path d="M0 82 H640 M0 113 H640 M0 144 H640 M0 175 H640 M0 206 H640"/></g>';
  }else if(has('train','car','bike','road','ship','map','mountain','tree','river')){
    setting='<path d="M0 230 L80 115 165 207 245 129 360 224 450 132 570 220 640 154 V286 H0Z" fill="'+main+'" opacity=".18"/>';
  }else if(has('food','sushi','bowl','icecream','drink','bottle','bucket')){
    setting='<path d="M0 258 Q170 237 320 260 T640 252 V360 H0Z" fill="'+accent+'" opacity=".21"/>';
  }else{
    setting='<path d="M15 56 L104 32 M17 68 L74 52 M530 270 L620 247" stroke="'+main+'" stroke-width="3" opacity=".28" stroke-linecap="round"/>';
  }
  const flip=index%3===0,angle=[-7,0,5,0][index%4];
  const halo=(flip?448:192)+(index%5-2)*3, other=(flip?195:450)+(index%7-3)*2;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img">'+
    '<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="'+soft+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient>'+
    '<linearGradient id="tone" x2=".8" y2="1"><stop stop-color="'+light+'"/><stop offset=".55" stop-color="'+main+'"/><stop offset="1" stop-color="'+ink+'"/></linearGradient>'+
    '<linearGradient id="warm" x2=".8" y2="1"><stop stop-color="'+paper+'"/><stop offset=".5" stop-color="'+accent+'"/><stop offset="1" stop-color="'+main+'"/></linearGradient>'+
    '<linearGradient id="blue" x2="1" y2="1"><stop stop-color="'+paper+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient>'+
    '<pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="'+ink+'" opacity=".22"/></pattern>'+
    '<clipPath id="clip"><rect width="640" height="360" rx="0"/></clipPath></defs>'+
    '<g clip-path="url(#clip)"><rect width="640" height="360" fill="url(#bg)"/>'+
    '<circle cx="'+halo+'" cy="166" r="140" fill="'+paper+'" opacity=".65"/>'+
    '<circle cx="'+halo+'" cy="166" r="119" fill="none" stroke="'+main+'" stroke-opacity=".22" stroke-width="2"/>'+
    '<path d="M0 260 Q155 224 310 268 T640 251 V360 H0Z" fill="'+main+'" opacity=".22"/>'+
    '<path d="M0 299 Q180 260 345 303 T640 287 V360 H0Z" fill="'+ink+'" opacity=".10"/>'+
    '<path d="M'+(flip?0:510)+' 0 h130 v190 l-130 -55Z" fill="url(#dots)" opacity=".75"/>'+
    '<path d="M20 31 H105 M20 40 H71 M568 321 H620" fill="none" stroke="'+ink+'" opacity=".2" stroke-width="3" stroke-linecap="round"/>'+setting+
    '<g stroke="'+ink+'" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+
    '<g opacity=".45">'+G(star(),flip?80:550,65,.24,15)+G(star(),flip?95:560,250,.13,-10)+'</g>'+
    E(halo,285,80,13,ink)+E(other,270,54,9,ink)+
    G(a,halo,171+(index%4-2)*2,1.68+(index%6)*.025,angle)+G(b,other,173+(index%5-2)*2,1.12+(index%4)*.025,-angle)+'</g></g></svg>';
  return svg;
}
const out=path.join(root,'gallery-art');fs.mkdirSync(out,{recursive:true});
for(const [i,e] of data.entries()){
  const scene=scenes.get(e.id);
  if(!scene)throw Error('Missing scene '+e.id);
  fs.writeFileSync(path.join(out,e.id+'.svg'),makeArt(e,scene,i));
}
console.log('Created '+data.length+' original archive illustrations.');
