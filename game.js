'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const games = [
  ['ふうせんポン！','ねらって クリック',ic('balloon'),'pink','ふうせんに あわせて、クリックしよう。'],
  ['どうぶつタッチ！','みつけて カーソルを あわせる',ic('rabbit'),'mint','おだいの どうぶつを みつけよう。'],
  ['キーボードたんけん！','おなじ キーを さがして おす',ic('key_a'),'blue','ひょうじされた もじと おなじ キーを おそう。']
,
  ['ドラッグ＆ドロップ','つかんで はこぶ',ic('basket'),'yellow','カードを おしたまま はこんで、おなじ マークの はこで はなそう。'],
  ['えらんで デリート','えらんだ もじを けす',ic('key_del'),'lilac','おだいの もじを ドラッグして えらび、Delete キーで けそう。'],
  ['コピー＆ペースト','えらんで うつす',ic('clipboard'),'peach','おだいの もじを ドラッグして えらび、コピーして したの わくに はりつけよう。'],
  ['ダブルクリックでひらこう！','すばやく 2かい クリック',ic('gift'),'yellow','はこの おなじ ばしょを、トントンと 2かい クリックしよう。'],
  ['スクロールでさがそう！','ホイールで うごかして さがす',ic('magnifier'),'mint','わくの なかで ホイールを まわして、おだいの どうぶつを さがそう。'],
  ['おかいものミッション！','チェックして えらぶ',ic('cart'),'peach','おだいの しなものに チェックを つけて、「これでOK！」を おそう。チャレンジでは かずも えらぼう。']
,
  ['ぴったりサイズにしよう！','てんを つかんで おおきさを かえる',ic('ruler'),'blue','しろい てんを おしたまま うごかして、てんせんの わくに あわせよう。よこ・たて・かどの れんしゅうが できるよ。']
,
  ['けしても、もどせる！','Ctrl と Z で もとにもどす',ic('key_z'),'mint','もじを けしたら、Ctrl を おしたまま Z を おして もどそう。Mac は ⌘ と Z だよ。'],
  ['もじのおなおし！','Backspace と Delete を つかう',ic('memo'),'pink','カーソルの まえは Backspace、うしろは Delete で けせるよ。みほんと おなじに なおそう。']


];
const levels = ['やさしい','ふつう','チャレンジ'];
const settings = {
  size:['マウスゲームのまとサイズ','むずかしさに あわせる','おおきめ','ふつう','ちいさめ'],
  speed:['<ruby>風船<rt>ふうせん</rt></ruby>の<ruby>速<rt>はや</rt></ruby>さ（チャレンジ）','ゆっくり','もっとゆっくり','すこし はやく','うごかさない'],
  count:['<ruby>問題数<rt>もんだいすう</rt></ruby>','むずかしさに あわせる','5もん','10もん','20もん'],
  timer:['<ruby>制限時間<rt>せいげんじかん</rt></ruby>','なし','60びょう','120びょう'],
  sound:['<ruby>効果音<rt>こうかおん</rt></ruby>','オフ','オン'],
  motion:['<ruby>成功<rt>せいこう</rt></ruby>のアニメーション','ひかえめ','ふつう','なし'],
  font:['<ruby>文字<rt>もじ</rt></ruby>サイズ','ふつう','おおきめ','とくおお'],
  background:['<ruby>背景<rt>はいけい</rt></ruby>のかざり','オン','オフ'],
  doubleClick:['ダブルクリックの かんかく','むずかしさに あわせる','ゆっくり（1びょう）','ふつう（0.7びょう）','はやめ（0.45びょう）'],
  dwell:['<ruby>動物<rt>どうぶつ</rt></ruby>に あわせる <ruby>時間<rt>じかん</rt></ruby>','0.6びょう','0.3びょう','1びょう','1.5びょう']
};
let prefs = {};
try { prefs = JSON.parse(localStorage.getItem('accio-practice-settings')) || {}; } catch {}
const opt = key => {
  const index = prefs[key];
  return Number.isInteger(index) && index >= 0 && index < settings[key].length-1 ? index : key === 'sound' ? 1 : 0;
};
function applyPrefs(){
  document.body.classList.toggle('plain',opt('background')===1);
  document.body.classList.toggle('quiet',opt('motion')===2);
  document.documentElement.style.setProperty('--scale',[1,1.16,1.3][opt('font')]);
}
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const digits = '0123456789';
const words = [
  'AS', 'CAT', 'DOG', 'SUN', 'SKY', 'MAP', 'BEE', 'PEN', 'STAR', 'MOON',
  'ANT', 'BAT', 'COW', 'FOX', 'OWL', 'PIG', 'HEN', 'BIRD', 'BEAR', 'FROG',
  'FISH', 'DUCK', 'LION', 'WOLF', 'DEER', 'SEAL', 'CRAB', 'GOAT', 'SWAN', 'LAMB',
  'RAIN', 'SNOW', 'WIND', 'LEAF', 'TREE', 'ROSE', 'LAKE', 'SAND', 'ROCK', 'SEED',
  'EGG', 'PIE', 'JAM', 'CAKE', 'MILK', 'RICE', 'SOUP', 'PLUM', 'PEAR', 'CORN',
  'BUS', 'CAR', 'CUP', 'HAT', 'KEY', 'BOX', 'BED', 'BAG', 'BOOK', 'KITE'
];
const animals = [['うさぎ',ic('rabbit')],['ねこ',ic('cat')],['いぬ',ic('dog')],['くま',ic('bear')],['きつね',ic('fox')],['ぱんだ',ic('panda')],['ひよこ',ic('chick')],['こあら',ic('koala')]];
const colors = ['#f4a9b8','#b9a7e8','#9cc3e0','#a9d3b0','#f4c79a'];
const shuffle = items => {
  const result = [...items];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
};
const pick = items => items[Math.floor(Math.random()*items.length)];
let game=0,level=0,mode='hover',course='letters',screen='home',run=null;
let raf=0,advance=0,hover=0,ticker=0,audio;
const scoreStorageKey = 'accio-practice-scores';
const maxPoints = count => count * 15;
const scoreLabel = score => score + '<ruby>点<rt>てん</rt></ruby>';
const scoreText = score => score === null ? 'まだ きろくが ないよ' : scoreLabel(score);

function scoreHistory(){
  try { return JSON.parse(localStorage.getItem(scoreStorageKey)) || {}; }
  catch { return {}; }
}

const soundNotes = {
  start: [392, 523, 659],
  correct: [659, 880],
  incorrect: [330, 294],
  finish: [523, 659, 784, 1047]
};
function playSound(kind, delay=0){
  if(!audio || !opt('sound')) return;
  const play = () => {
    soundNotes[kind].forEach((frequency,index)=>{
      const tone=audio.createOscillator(), volume=audio.createGain();
      const start=audio.currentTime+delay+index*.105;
      tone.type='sine';
      tone.frequency.value=frequency;
      volume.gain.setValueAtTime(.001,start);
      volume.gain.exponentialRampToValueAtTime(.065,start+.02);
      volume.gain.exponentialRampToValueAtTime(.001,start+.13);
      tone.connect(volume).connect(audio.destination);
      tone.start(start);
      tone.stop(start+.14);
    });
  };
  if(audio.state==='running') play();
  else audio.resume().then(play).catch(()=>{});
}

function clearHover(){
  clearTimeout(hover);
  app.querySelector('.holding')?.classList.remove('holding');
}
function stop(){
  run?.cleanup?.();
  cancelAnimationFrame(raf);
  clearTimeout(advance);
  clearHover();
  clearInterval(ticker);
  run=null;
}
function view(name,html){
  screen=name;
  if($('settings')) $('settings').hidden=name!=='home';
  app.innerHTML=html;
}
function home(focus=false){
  stop();
  view('home','<section class="hero"><span class="spark" aria-hidden="true">✦</span><span class="spark" aria-hidden="true">✧</span><span class="badge">マウス ＋ キーボード</span><h1 tabindex="-1">わくわく！パソコンれんしゅう</h1><p>マウスとキーボードで あそぼう！</p><div class="mascots" aria-hidden="true">'+[0,1,2,3,4,5,6,7].map(i=>mascot('mascot',i)).join('')+'</div></section><h2 class="sectiontitle">どれで あそぶ？</h2><div class="cards">'+games.map(([name,description,icon,color],i)=>'<button class="card" data-game="'+i+'"><span class="art '+color+'" aria-hidden="true">'+icon+'</span><strong>'+name+'</strong><span>'+description+'</span><span class="play">あそぶ →</span></button>').join('')+'</div>');
  app.querySelectorAll('[data-game]').forEach(button=>button.onclick=()=>{
    game=Number(button.dataset.game); level=0; course='letters'; setup();
  });
  if(focus) app.querySelector('h1').focus();
}
$('home').onclick=()=>{
  if(run) playSound('finish');
  home(true);
};
function setup(focus=true){
  stop();
  const [name,,icon,,instruction]=games[game];
  view('setup','<section class="panel"><span class="badge">あそびかた</span><h1 tabindex="-1">'+icon+' '+name+'</h1><p>'+instruction+'</p><p class="note">できたら 10てん。まちがえずに できたら、さらに 5てん！</p><div class="row"><label>むずかしさ<select id="level">'+levels.map((value,i)=>'<option value="'+i+'">'+value+'</option>').join('')+'</select></label>'+
    (game===1?'<label>そうさ<select id="mode"><option value="hover">あわせるだけ</option><option value="click">クリック・タップ</option></select></label>':
    game===2?'<label>れんしゅうコース<select id="course"><option value="letters">アルファベット</option><option value="digits">すうじ</option><option value="words">みじかい ことば</option></select></label>':'')+
    '</div>'+(game===1?'<p class="note">タッチがめんでは タップで あそべるよ。</p>':game===2?'<p class="note">キーの ばしょを さがす れんしゅうだよ。キーボードが ないときは、がめんの キーも つかえるよ。</p>':'')+
    '<div class="row"><button id="trial">おためし（1かい）</button><button class="primary" id="start">はじめる</button><button id="back">ゲームをえらぶ</button></div></section>');
  $('level').value=level;
  $('level').onchange=()=>{
    level=Number($('level').value);
    if(game===2){course=level===2?'words':course==='words'?'letters':course;$('course').value=course;}
  };
  if($('mode')){ $('mode').value=mode; $('mode').onchange=()=>mode=$('mode').value; }
  if($('course')){
    $('course').value=course;
    $('course').onchange=()=>{
      course=$('course').value;
      if(course==='words') level=2;
      else if(level===2) level=0;
      $('level').value=level;
    };
  }
  $('trial').onclick=()=>start(true);
  $('start').onclick=()=>start(false);
  $('back').onclick=()=>home(true);
  if(focus) app.querySelector('h1').focus();
}
function start(trial=false){
  stop();
  if(opt('sound') && window.AudioContext){
    try { audio ||= new AudioContext(); audio.resume().catch(()=>{}); } catch {}
  }
  playSound('start');
  const total=trial?1:[game===2&&level===1?20:10,5,10,20][opt('count')];
  const recordKey=[game,level,total,opt('timer'),game===1?mode:'',game===2?course:''].join(':');
  const previous=scoreHistory()[recordKey];
  run={trial,total,recordKey,previous:Number.isInteger(previous)?previous:null,score:0,missed:false,successes:0,attempts:0,last:null,index:0,paused:false,locked:false,
    remaining:trial?0:[0,60000,120000][opt('timer')],timed:!trial&&opt('timer')>0,clock:performance.now(),keys:false};
  view('play','<section class="panel"><span class="badge">'+(trial?'おためし':levels[level])+'</span><h1>'+games[game][0]+'</h1><div class="row"><span id="progress-label"></span><span id="score-live" class="score-chip"></span><span id="timer"></span><button id="pause">いちじていし</button><button id="end">おわる</button></div><div class="progress" aria-hidden="true"><div id="bar"></div></div><section class="question" aria-labelledby="question-label"><h2 id="question-label">おだい</h2><p id="question-text" aria-live="polite" aria-atomic="true"><strong id="question-target"></strong><span id="question-action"></span></p></section><p class="feedback" id="feedback" role="status"></p><div id="playfield"></div></section>');
  $('end').onclick=()=>finish('ended');
  $('pause').onclick=togglePause;
  updateProgress();
  round();
  if(run.timed){ tick(); ticker=setInterval(tick,100); }
}
function updateProgress(){
  $('progress-label').textContent=run.successes+' / '+run.total+' できた';
  $('score-live').innerHTML=scoreLabel(run.score);
  $('bar').style.width=(run.successes/run.total*100)+'%';
}
function tick(){
  const now=performance.now();
  if(!run.paused&&!run.locked) run.remaining-=now-run.clock;
  run.clock=now;
  $('timer').textContent='のこり '+Math.max(0,Math.ceil(run.remaining/1000))+' びょう';
  if(run.remaining<=0) finish('time');
}
function togglePause(){
  if(!run||run.locked) return;
  run.paused=!run.paused;
  run.clock=performance.now();
  clearHover();
  const field=$('playfield');
  field.inert=run.paused;
  $('pause').textContent=run.paused?'つづける':'いちじていし';
  if(run.paused){ $('feedback').textContent='ひとやすみ。'; return; }
  $('feedback').textContent='';
  if(game===2) $('keyboard').focus({preventScroll:true});
}
function miss(){
  if(!run||run.paused||run.locked) return;
  run.attempts++;
  run.missed=true;
  playSound('incorrect');
  $('feedback').textContent='もういちど やってみよう！';
}
function success(message,target){
  if(!run||run.paused||run.locked) return;
  run.locked=true;
  clearHover();
  run.attempts++;
  run.successes++;
  run.score+=run.missed?10:15;
  updateProgress();
  $('feedback').textContent=message;
  playSound('correct');
  if(opt('motion')!==2){
    const effect=document.createElement('span');
    effect.className='effect';
    effect.setAttribute('aria-hidden','true');
    effect.innerHTML=ic(pick(opt('motion')===1?['sparkle','flower','star0','heart0']:['sparkle','star0','flower']));
    const field=$('playfield');
    field.style.position='relative';
    const bounds=field.getBoundingClientRect(), spot=target?.getBoundingClientRect();
    effect.style.left=Math.max(8,Math.min(bounds.width-45,spot?spot.left-bounds.left+spot.width/2:bounds.width/2))+'px';
    effect.style.top=Math.max(8,spot?spot.top-bounds.top+spot.height/3:20)+'px';
    field.append(effect);
  }
  advance=setTimeout(()=>run.successes>=run.total?finish(run.trial?'trial':'clear'):round(),opt('motion')===2?300:500);
}
function showQuestion(target, action){
  $('question-target').textContent=target;
  $('question-action').textContent=action;
}
function round(){
  run.cleanup?.();
  run.cleanup=null;
  run.locked=false;
  run.missed=false;
  run.clock=performance.now();
  if(game===0) balloon();
  if(game===1) animalRound();
  if(game===2) keyboardRound();
  if(game===3) dragRound();
  if(game===4 || game===5) selectionRound();
  if(game===6) doubleClickRound();
  if(game===7) scrollRound();
  if(game===8) shoppingRound();
  if(game===9) resizeRound();
  if(game===10) undoRound();
  if(game===11) repairRound();
  $('feedback').textContent='';
}
function balloon(){
  showQuestion('ふうせん', 'を ねらって クリック！');
  $('playfield').innerHTML='<div class="arena" id="arena"><button class="balloon" id="target" aria-label="ふうせん"></button></div>';
  const arena=$('arena'),target=$('target');
  const size=[ [108,82,60][level],120,86,58 ][opt('size')];
  target.style.width=size+'px';
  target.style.height=size*1.14+'px';
  const color=pick(colors.filter(c=>c!==run.last));
  run.last=color;
  target.style.setProperty('--color',color);
  target.innerHTML=ic('bface');
  let x=Math.random(),y=Math.random(),vx=pick([-1,1]),vy=pick([-1,1]),last=performance.now();
  const speed=level===2?[.11,.055,.2,0][opt('speed')]:0;
  const position=()=>{
    target.style.left=(12+x*Math.max(0,arena.clientWidth-size-24))+'px';
    target.style.top=(12+y*Math.max(0,arena.clientHeight-size*1.14-24))+'px';
  };
  position();
  function move(now){
    if(run.locked) return;
    if(!run.paused){
      const dt=Math.min(.05,(now-last)/1000);
      x+=vx*speed*dt; y+=vy*speed*dt*.8;
      if(x>=1||x<=0){x=Math.max(0,Math.min(1,x));vx*=-1;}
      if(y>=1||y<=0){y=Math.max(0,Math.min(1,y));vy*=-1;}
    }
    last=now;
    position();
    raf=requestAnimationFrame(move);
  }
  raf=requestAnimationFrame(move);
  arena.onclick=event=>{
    const bounds=target.getBoundingClientRect();
    const x=(event.clientX-bounds.left-bounds.width/2)/(bounds.width/2);
    const y=(event.clientY-bounds.top-bounds.height/2)/(bounds.height/2);
    if(event.target===target&&(event.detail===0||x*x+y*y<=1)){
      success('ねらった ふうせんを おせたね！',target);
      if(run.locked) target.style.visibility='hidden';
    } else miss();
  };
}
function animalRound(){
  const answer=pick(animals.filter(a=>a!==run.last));
  run.last=answer;
  showQuestion(answer[0]+'さん', 'を さがしてね！');
  const list=shuffle([answer,...shuffle(animals.filter(a=>a!==answer)).slice(0,[2,3,5][level])]);
  const size=[[110,90,74][level],120,94,68][opt('size')];
  $('playfield').innerHTML='<div class="arena animals" style="--size:'+size+'px">'+list.map(([name,icon])=>'<button class="animal" aria-label="'+name+'"><span class="animal-icon" aria-hidden="true">'+icon+'</span></button>').join('')+'</div>';
  app.querySelectorAll('.animal').forEach((button,i)=>{
    const correct=list[i]===answer;
    let pointer='';
    const attempt=()=>correct?success(answer[0]+'さんを みつけたね！',button):miss();
    button.onpointerdown=e=>{pointer=e.pointerType;};
    button.onclick=e=>{
      if(mode==='click'||pointer==='touch'||e.detail===0) attempt();
      else if(!correct) miss();
    };
    button.onpointerenter=e=>{
      if(mode!=='hover'||e.pointerType==='touch'||run.paused||run.locked) return;
      $('feedback').textContent='';
      button.classList.add('holding');
      hover=setTimeout(attempt,[600,300,1000,1500][opt('dwell')]);
    };
    button.onpointerleave=clearHover;
  });
}
let wordQueue = [];
let lastChallengeWord;

function nextChallengeWord(){
  if(wordQueue.length===0){
    wordQueue=shuffle(words);
    const next=wordQueue.length-1;
    if(wordQueue[next]===lastChallengeWord){
      [wordQueue[0],wordQueue[next]]=[wordQueue[next],wordQueue[0]];
    }
  }
  lastChallengeWord=wordQueue.pop();
  return lastChallengeWord;
}

function keyboardRound(){
  if(course==='words'){
    run.word=nextChallengeWord();
  } else {
    const pool=course==='digits'?digits:alphabet;
    run.word=pick([...pool].filter(value=>value!==run.last));
  }
  run.last=run.word;
  run.index=0;
  $('playfield').innerHTML='<div class="keyboard" id="keyboard" tabindex="0"><div class="letters" id="letters"></div><p>ひらがな<ruby>入力<rt>にゅうりょく</rt></ruby>のときは、「<ruby>半角英数<rt>はんかくえいすう</rt></ruby>」に かえてね。</p></div><div class="row"><button id="showkeys" aria-expanded="'+run.keys+'">がめんの キーを '+(run.keys?'かくす':'だす')+'</button></div><div class="keys" id="keys"></div>';
  $('showkeys').onclick=()=>{
    run.keys=!run.keys;
    $('showkeys').textContent='がめんの キーを '+(run.keys?'かくす':'だす');
    $('showkeys').setAttribute('aria-expanded',run.keys);
    drawKeys();
    if(!run.keys) $('keyboard').focus({preventScroll:true});
  };
  drawLetters();
  drawKeys();
  $('keyboard').focus({preventScroll:true});
}
function drawLetters(){
  if(run.index<run.word.length) showQuestion(run.word[run.index], 'の キーを おそう！');
  $('letters').innerHTML=[...run.word].map((key,i)=>'<span class="'+(i<run.index?'done':i===run.index?'next':'')+'">'+key+'</span>').join('');
  $('letters').setAttribute('aria-label',run.index<run.word.length?'つぎの キー '+run.word[run.index]:'ぜんぶ おせたよ');
}
function drawKeys(){
  $('keys').innerHTML=run.keys?(course==='digits'?['1234567890']:['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']).map(row=>'<div>'+[...row].map(key=>'<button>'+key+'</button>').join('')+'</div>').join(''):'';
  $('keys').querySelectorAll('button').forEach(button=>button.onclick=()=>typeKey(button.textContent));
}
function typeKey(key){
  if(!run||run.paused||run.locked) return;
  if(key.toUpperCase()!==run.word[run.index]){miss();return;}
  run.index++;
  drawLetters();
  if(run.index===run.word.length) success(run.word+' を おせたね！',$('letters'));
  else {
    playSound('correct');
    $('feedback').textContent='いいね！';
  }
}
document.addEventListener('keydown',event=>{
  if(screen!=='play'||game!==2||!run||run.paused||event.ctrlKey||event.metaKey||event.altKey) return;
  if(event.isComposing||event.keyCode===229||['Process','Unidentified','ZenkakuHankaku'].includes(event.key)){
    if(!run.locked) $('feedback').innerHTML='「<ruby>半角英数<rt>はんかくえいすう</rt></ruby>」に かえてから、キーを おしてね。';
    return;
  }
  if(/^[a-z0-9]$/i.test(event.key)){
    event.preventDefault();
    if(!event.repeat) typeKey(event.key);
  } else if(event.key===' '&&event.target===$('keyboard')) event.preventDefault();
});
function finish(reason){
  const {successes,attempts,trial,recordKey,previous,total,score}=run;
  const recorded=!trial && (reason==='clear'||reason==='time');
  let saved=false;
  if(recorded){
    try {
      localStorage.setItem(scoreStorageKey,JSON.stringify({...scoreHistory(),[recordKey]:score}));
      saved=true;
    } catch {}
  }
  const difference=previous===null?0:score-previous;
  const comparison=difference===0?'おなじ てんすうだね！':
    difference>0?'まえより '+scoreLabel(difference)+' アップ！':
    'まえの てんすうまで あと '+scoreLabel(-difference);
  const scoreSummary='<div class="scoreboard"><div><span>こんかい</span><strong>'+scoreLabel(score)+' / '+scoreLabel(maxPoints(total))+'</strong></div>'+
    (trial?'':'<div><span>まえの きろく</span><strong>'+scoreText(previous)+'</strong></div>')+'</div>'+
    (!trial&&previous!==null?'<p>'+comparison+'</p>':'')+
    (trial||reason==='ended'?'<p>この てんすうは きろくに のこらないよ。</p>':
      !saved?'<p>このブラウザに きろくを のこせなかったよ。</p>':'');
  playSound('finish');
  stop();
  const clear=reason==='clear';
  const title=clear?'やったね！':reason==='trial'?'おためし できたね！':reason==='time'?'じかんに なったよ':'ここまで あそんだね';
  view('result','<section class="panel result"><div class="sticker" aria-hidden="true">'+(clear?mascot('mascot-big')+ic('star0'):mascot('mascot-big',7))+'</div><h1 tabindex="-1">'+title+'</h1><p>'+(clear?'さいごまで がんばったね！ ほしの シールを ゲット！':'じぶんの ペースで、また あそぼう。')+'</p><p>'+games[game][0]+' ／ '+levels[level]+'</p>'+scoreSummary+'<p>できたかいすう <strong>'+successes+'</strong>　ちょうせんしたかいすう <strong>'+attempts+'</strong></p><div class="row" style="justify-content:center">'+(trial?'<button class="primary" id="real">はじめる</button>':'')+'<button class="'+(trial?'':'primary')+'" id="again">もういちど</button><button id="change">むずかしさを えらぶ</button><button id="other">ほかのゲームであそぶ</button><button id="back">ホームにもどる</button></div></section>');
  if($('real')) $('real').onclick=()=>start();
  $('again').onclick=()=>start(trial);
  $('change').onclick=()=>setup();
  $('other').onclick=()=>{home();app.querySelector('.sectiontitle').scrollIntoView({block:'nearest'});app.querySelector('.card').focus({preventScroll:true});};
  $('back').onclick=()=>home(true);
  app.querySelector('h1').focus();
}
applyPrefs();
home();
