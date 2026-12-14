'use strict';
/* かわいいイラスト集（アバターの粘土風・やわらかい色に合わせたSVG） */
(function(){
const n=v=>+v.toFixed(1);
const B=(t,a,c,s='')=>`<${t} ${a} fill="${c}" ${s}/><${t} ${a} fill="url(#gl)"/><${t} ${a} fill="url(#sd)"/>`;
const E=(x,y,rx,ry,c)=>B('ellipse',`cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,c);
const R=(x,y,w,h,r,c)=>B('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`,c);
const P=(d,c,s=0)=>B('path',`d="${d}"`,c,s?`stroke="${c}" stroke-width="9" stroke-linejoin="round"`:'');
const T=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* かお：め・ほっぺ・くち */
const F=(x,y,k=1,m=1,ec='#3b2a2a')=>{
  const e=d=>`<ellipse cx="${n(x+d*k)}" cy="${y}" rx="${n(4*k)}" ry="${n(5*k)}" fill="${ec}"/><circle cx="${n(x+d*k-1.3*k)}" cy="${n(y-1.8*k)}" r="${n(1.5*k)}" fill="#fff"/>`;
  const c=d=>`<ellipse cx="${n(x+d*k)}" cy="${n(y+9*k)}" rx="${n(5.5*k)}" ry="${n(3.6*k)}" fill="#f4979f" opacity=".55"/>`;
  return e(-12)+e(12)+c(-20)+c(20)+(m?`<path d="M${n(x-5*k)} ${n(y+7*k)}Q${x} ${n(y+15*k)} ${n(x+5*k)} ${n(y+7*k)}Z" fill="#c4505c"/>`:'');
};
/* はな＋ω のくち */
const N=(x,y,c='#4a3329')=>E(x,y,4.8,3.4,c)+T(`M${x} ${y+3}v3M${x-5} ${y+9}Q${x} ${y+4} ${x+5} ${y+9}`,c,2);
const K=(t,fs=26)=>R(16,24,68,64,16,'#c9bde8')+R(20,16,60,58,14,'#f7f2ff')+
  `<text x="50" y="42" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#6a5aa8" font-family="'Yusei Magic',sans-serif">${t}</text>`+F(50,58,.55);
const STAR='M50 12L60 38L88 40L66 58L74 86L50 70L26 86L34 58L12 40L40 38Z';
const HEART='M50 84C16 60 8 38 23 26C35 17 46 24 50 34C54 24 65 17 77 26C92 38 84 60 50 84Z';
const flower=[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 50 50)">${E(50,26,12,15,'#f6b7c2')}</g>`).join('')+E(50,50,10,10,'#ffd966');

const ART={
  /* どうぶつ */
  rabbit:E(36,24,9,22,'#f8eee6')+E(36,26,4.5,15,'#f6b7c2')+E(64,24,9,22,'#f8eee6')+E(64,26,4.5,15,'#f6b7c2')+E(50,62,32,28,'#f8eee6')+E(50,66,2.6,1.9,'#e88f9f')+F(50,60),
  cat:P('M18 46L20 12L46 28Z','#c8996e',1)+P('M82 46L80 12L54 28Z','#c8996e',1)+P('M25 38L26 22L38 30Z','#f4a9b8')+P('M75 38L74 22L62 30Z','#f4a9b8')+E(50,60,34,28,'#c8996e')+E(50,70,19,12,'#f6e9dc')+
    T('M40 38v8M50 36v9M60 38v8','#a5764f',3.5)+T('M10 62h13M11 71l12-4M90 62H77M89 71l-12-4','#8a6a55',1.6)+E(50,64,2.8,2,'#e88f9f')+F(50,57),
  dog:E(19,54,10,21,'#b9835a')+E(81,54,10,21,'#b9835a')+E(50,56,31,29,'#f0d3a8')+E(67,44,11,11,'#d9ad7e')+E(50,69,15,11,'#f8e9d0')+F(50,55,1,0)+N(50,62)+P('M30 86L70 86L50 99Z','#8fb2d0',1),
  bear:E(25,27,11,11,'#a97c5a')+E(25,28,5.5,5.5,'#e0bd9c')+E(75,27,11,11,'#a97c5a')+E(75,28,5.5,5.5,'#e0bd9c')+E(50,58,33,30,'#b98a62')+E(50,68,15,11,'#f0d9bd')+F(50,54,1,0)+N(50,62),
  fox:P('M16 46L18 10L46 30Z','#ee9a52',1)+P('M84 46L82 10L54 30Z','#ee9a52',1)+P('M25 36L25 21L36 29Z','#5a3a30')+P('M75 36L75 21L64 29Z','#5a3a30')+
    P('M12 48Q50 22 88 48Q88 84 50 91Q12 84 12 48Z','#ee9a52')+P('M12 58Q32 60 50 78Q68 60 88 58Q86 86 50 91Q14 86 12 58Z','#fbf1e4')+F(50,52,1,0)+N(50,65),
  panda:E(24,27,11,11,'#3b3434')+E(76,27,11,11,'#3b3434')+E(50,58,33,30,'#fbf7f2')+E(35,55,8.5,11,'#3b3434')+E(65,55,8.5,11,'#3b3434')+F(50,54,1,0,'#fff')+N(50,63,'#3b3434'),
  chick:E(16,62,8,13,'#fbd35e')+E(84,62,8,13,'#fbd35e')+E(50,58,34,32,'#ffe38a')+E(50,24,4,8,'#ffe38a')+E(43,26,3.5,7,'#ffe38a')+E(57,26,3.5,7,'#ffe38a')+F(50,54,1,0)+P('M43 63L57 63L50 73Z','#f5a45a',1),
  koala:E(18,38,15,15,'#a9acb8')+E(18,38,8,8,'#f1e6ee')+E(82,38,15,15,'#a9acb8')+E(82,38,8,8,'#f1e6ee')+E(50,58,31,29,'#b9bcc8')+F(50,48,1,0)+E(50,61,7.5,9.5,'#4a4350')+T('M43 76Q50 83 57 76','#6b6372',2.2),
  /* たべもの */
  apple:P('M50 32C30 22 12 38 16 60C20 82 40 90 50 86C60 90 80 82 84 60C88 38 70 22 50 32Z','#ef6f7a')+E(62,22,11,5.5,'#8fc58a')+T('M50 32Q48 20 54 12','#8a5a44',3.5)+F(50,62,.9),
  milk:P('M28 36L50 12L72 36Z','#9ec5e6',1)+R(28,32,44,56,8,'#ffffff')+R(28,52,44,18,0,'#bcd6ee')+F(50,62,.8),
  bread:P('M16 54Q16 26 50 26Q84 26 84 54L84 78Q84 86 76 86L24 86Q16 86 16 78Z','#f1c98f')+E(50,34,30,8,'#e6ad68')+F(50,60,.95),
  banana:P('M22 34Q26 76 70 82Q88 82 84 68Q58 70 44 44Q40 30 30 28Z','#ffe066',1)+E(27,27,4,3,'#8a5a44')+F(56,68,.62),
  carrot:E(42,24,5,13,'#8fc58a')+E(50,19,5,15,'#8fc58a')+E(58,24,5,13,'#8fc58a')+P('M50 94L32 40Q50 28 68 40Z','#f5a05a',1)+F(50,56,.72),
  egg:E(50,58,27,33,'#fbeedb')+E(50,36,18,13,'#ffffff')+F(50,62,.95),
  onigiri:P('M50 14Q62 14 86 72Q92 86 78 86L22 86Q8 86 14 72Q38 14 50 14Z','#fffaf2')+R(34,66,32,20,4,'#556b5a')+F(50,50,.85),
  strawberry:P('M50 90C20 70 10 44 22 34C34 24 46 30 50 34C54 30 66 24 78 34C90 44 80 70 50 90Z','#f0627a')+P('M36 30L50 40L64 30L56 20L50 28L44 20Z','#8fc58a',1)+
    '<ellipse cx="34" cy="62" rx="1.8" ry="2.6" fill="#ffe9b0"/><ellipse cx="66" cy="62" rx="1.8" ry="2.6" fill="#ffe9b0"/><ellipse cx="50" cy="78" rx="1.8" ry="2.6" fill="#ffe9b0"/>'+F(50,54,.85),
  /* かたち（ドラッグ） */
  star:P(STAR,'#ffd966',1)+F(50,54,.7), heart:P(HEART,'#f59aae',1)+F(50,50,.7),
  circle:E(50,50,38,38,'#a8c8e8')+F(50,52,.85), triangle:P('M50 18L86 80L14 80Z','#a9d3b0',1)+F(50,60,.65),
  diamond:P('M50 12L86 50L50 88L14 50Z','#c3b0ea',1)+F(50,52,.75),
  /* ほし・はな・キラキラ */
  star0:P(STAR,'#ffd966',1), heart0:P(HEART,'#f59aae',1), flower:flower,
  sparkle:P('M50 8Q54 46 92 50Q54 54 50 92Q46 54 8 50Q46 46 50 8Z','#ffd966'),
  smile:E(50,50,40,40,'#ffe38a')+F(50,52,1.2),
  /* ゲームのアイコン */
  balloon:E(50,42,28,32,'#f4a9b8')+P('M45 74L55 74L50 82Z','#f4a9b8')+T('M50 82Q44 90 50 96','#9a8aa8',2)+F(50,44,.9),
  bface:F(50,50,1.1),
  gift:R(20,46,60,42,8,'#b9a7e8')+R(15,34,70,16,6,'#cdbdf2')+R(45,34,10,54,0,'#f6b7c2')+E(38,28,12,9,'#f6b7c2')+E(62,28,12,9,'#f6b7c2')+E(50,30,5,5,'#f9cfd8')+F(50,68,.8),
  gift_open:R(20,52,60,36,8,'#b9a7e8')+R(45,52,10,36,0,'#f6b7c2')+`<g transform="rotate(-16 50 36)">${R(14,26,72,16,6,'#cdbdf2')}${R(45,26,10,16,0,'#f6b7c2')}</g>`+
    E(30,16,4,4,'#ffd966')+E(72,12,3.6,3.6,'#9cc3e0')+E(50,6,3,3,'#f4a9b8')+E(86,30,3,3,'#a9d3b0')+F(50,70,.8),
  basket:T('M30 50Q50 4 70 50','#d9a470',6)+P('M16 48L84 48L76 86Q74 92 68 92L32 92Q26 92 24 86Z','#e8bd8e')+F(50,68,.8),
  magnifier:T('M64 64L86 86','#d9a470',11)+E(44,44,30,30,'#f4a9b8')+E(44,44,22,22,'#d5ecf8')+F(44,46,.62),
  cart:T('M8 20L22 20L30 66L80 66','#8a7a9a',5)+R(24,32,62,34,9,'#f4c79a')+E(40,82,7,7,'#b9a7e8')+E(72,82,7,7,'#b9a7e8')+F(55,48,.68),
  ruler:R(8,32,84,36,8,'#ffe38a')+T('M24 32v10M38 32v14M52 32v10M66 32v14M80 32v10','#c9a84a',2.5)+F(50,56,.62),
  key_a:K('A'), key_del:K('Del',20), key_z:K('Z'),
  clipboard:R(20,18,60,72,10,'#f6b79a')+R(28,30,44,54,6,'#fffaf2')+R(38,10,24,14,5,'#b9a7e8')+T('M36 42h28','#d9cfe8',3)+F(50,62,.65),
  memo:R(22,16,56,74,10,'#bcd6ee')+R(28,26,44,58,6,'#fffaf2')+`<g transform="rotate(32 74 56)">${R(68,20,12,46,4,'#ffd966')}${P('M68 66L80 66L74 80Z','#f6d5b8')}</g>`+F(46,50,.62)
};
const MARK={'★':'star','♥':'heart','●':'circle','▲':'triangle','◆':'diamond'};
const AV=['01_robot','02_robot_boy','03_robot_girl','04_block_boy','05_block_girl','06_cat','07_dog','08_rabbit'];

window.ic=name=>`<svg class="ico" viewBox="0 0 100 100" aria-hidden="true">${ART[name]||''}</svg>`;
window.ms=symbol=>ic(MARK[symbol]||'star');
window.mascot=(cls,i)=>`<img class="${cls}" src="./avatars/${AV[i??Math.floor(Math.random()*AV.length)]}.png" alt="" width="120" height="120">`;
document.body.insertAdjacentHTML('afterbegin',
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'+
  '<radialGradient id="gl" cx=".3" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="sd" cx=".35" cy=".3" r=".85"><stop offset=".55" stop-color="#5a3320" stop-opacity="0"/><stop offset="1" stop-color="#5a3320" stop-opacity=".26"/></radialGradient>'+
  '</defs></svg>');
})();
