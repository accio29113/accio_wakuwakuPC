'use strict';

function textPractice(markup){
  $('playfield').innerHTML='<div class="editing-board">'+markup+
    '<p id="text-help" role="status"></p><button type="button" id="text-retry">この もんだいを やりなおす</button></div>';
  const currentRun=run;
  $('text-retry').onclick=()=>{
    if(run!==currentRun || run.paused || run.locked) return;
    if(game===10) undoRound(); else repairRound();
  };
  return ()=>run===currentRun && !run.paused && !run.locked;
}

function undoRound(){
  const word=pick(['ねこ','いぬ','そら','はな','ほし']);
  const original='あめ '+word+' やま';
  const mac=/Mac|iPhone|iPad/.test(navigator.platform);
  const chord=mac?'⌘ + Z':'Ctrl + Z';
  const active=textPractice('<p>みほん <strong>'+original+'</strong></p>'+
    '<label for="undo-text">ここで れんしゅう</label><textarea id="undo-text" rows="2" spellcheck="false"></textarea>'+
    '<p><kbd>'+chord+'</kbd> で、ひとつ まえの じょうたいに もどせるよ。</p>');
  const input=$('undo-text');
  let stage=level===2?'insert':'delete';
  const history=[];
  let good=original, keep=[0,0];
  input.addEventListener('compositionstart',()=>{keep=[input.selectionStart,input.selectionEnd];});
  input.addEventListener('input',()=>{
    if(active()&&input.value!==good){input.value=good;input.setSelectionRange(keep[0],keep[1]);}
  });
  input.value=original;
  input.focus({preventScroll:true});
  if(level===0) input.setSelectionRange(3,3+word.length);
  else input.setSelectionRange(level===2?original.length:0,level===2?original.length:0);
  function prompt(){
    if(stage==='insert') showQuestion('さいごに X を 1もじ', 'いれてみよう！');
    if(stage==='delete') showQuestion('「'+word+'」', 'だけを えらんで Delete で けそう！');
    if(stage==='undo') showQuestion(chord, 'で みほんまで もどそう！');
  }
  function save(){history.push({value:input.value,start:input.selectionStart,end:input.selectionEnd});}
  input.onkeydown=event=>{
    if(!active()) return;
    if(event.isComposing||event.keyCode===229||event.key==='Process'){
      $('text-help').innerHTML='「<ruby>半角英数<rt>はんかくえいすう</rt></ruby>」に かえてから、キーを おしてね。';
      return;
    }
    if((event.ctrlKey||event.metaKey)&&!event.shiftKey&&event.key.toLowerCase()==='z'){
      event.preventDefault();
      if(event.repeat) return;
      if(stage!=='undo'||!history.length){
        $('text-help').textContent='まず おだいの そうさを してみよう。';
        return;
      }
      const previous=history.pop();
      input.value=previous.value;
      input.setSelectionRange(previous.start,previous.end);
      good=input.value;
      if(history.length===0 && input.value===original) success('もとの もじに もどせたね！',input);
      else $('text-help').textContent='ひとつ もどったよ！ もう 1かい '+chord+'。';
      return;
    }
    if(stage==='insert'&&event.key.toUpperCase()==='X'&&!event.ctrlKey&&!event.metaKey&&!event.altKey){
      event.preventDefault();
      if(input.selectionStart!==original.length || input.selectionEnd!==original.length){miss();return;}
      save();input.setRangeText('X',input.selectionStart,input.selectionEnd,'end');good=input.value;
      stage='delete';prompt();return;
    }
    if(stage==='delete'&&event.key==='Backspace'&&!mac){
      event.preventDefault();
      $('text-help').textContent='この もんだいは Delete キーで けそう。';
      return;
    }
    const deleteKey=event.key==='Delete'||(mac&&event.key==='Backspace');
    if(stage==='delete'&&deleteKey){
      event.preventDefault();
      const [ss,se]=trimSel(input);
      if(ss!==3||se!==3+word.length){
        miss();$('text-help').textContent='「'+word+'」だけを ドラッグして えらぼう。';return;
      }
      save();input.setRangeText('',3,3+word.length,'start');good=input.value;
      stage='undo';prompt();$('text-help').textContent='けせたね！ '+chord+' で もどそう。';
    }
  };
  input.onbeforeinput=event=>event.preventDefault();
  prompt();
}

function repairRound(){
  const mac=/Mac|iPhone|iPad/.test(navigator.platform);
  const required=run.successes%2===0?'Backspace':'Delete';
  const word=pick(['CAT','DOG','SUN','BEE','MAP','PEN']);
  const index=level===0?1:Math.floor(Math.random()*word.length);
  const original=word.slice(0,index)+'X'+word.slice(index);
  const active=textPractice('<p>みほん <strong class="repair-example">'+word+'</strong></p>'+
    '<p><kbd>Backspace</kbd> は カーソルの まえ、<kbd>Delete</kbd> は うしろを けすよ。'+
    (mac?' Mac のうしろをけすキーは <kbd>fn + delete</kbd>。':'')+'</p>'+
    '<label for="repair-text">よぶんな X を けそう</label><textarea id="repair-text" rows="2" spellcheck="false"></textarea>');
  const input=$('repair-text');
  input.value=original;
  showQuestion(level===2?'よぶんな X':required,level===2?'を けして みほんに あわせよう！':' で X だけを けそう！');
  input.focus({preventScroll:true});
  const initial=level===0?index+(required==='Backspace'?1:0):original.length;
  input.setSelectionRange(initial,initial);
  let keep=[0,0];
  input.addEventListener('compositionstart',()=>{keep=[input.selectionStart,input.selectionEnd];});
  input.addEventListener('input',()=>{
    if(active()&&input.value!==original){input.value=original;input.setSelectionRange(keep[0],keep[1]);}
  });
  input.onkeydown=event=>{
    if(active()&&(event.isComposing||event.keyCode===229||event.key==='Process')){
      $('text-help').innerHTML='「<ruby>半角英数<rt>はんかくえいすう</rt></ruby>」に かえてから、キーを おしてね。';
      return;
    }
    if(!active()||!['Backspace','Delete'].includes(event.key)) return;
    event.preventDefault();
    if(input.selectionStart!==input.selectionEnd){
      miss();$('text-help').textContent='もじを えらばず、カーソルを おいてね。';return;
    }
    if(level<2&&event.key!==required){
      miss();$('text-help').textContent='こんかいは '+required+' を つかおう。';return;
    }
    const cursor=input.selectionStart;
    const deleted=event.key==='Backspace'?cursor-1:cursor;
    if(deleted!==index){
      miss();$('text-help').textContent='やじるしキーで カーソルを X の '+(event.key==='Backspace'?'うしろ':'まえ')+'に うごかそう。';return;
    }
    input.setRangeText('',index,index+1,'start');
    input.readOnly=true;
    success('X だけを けして なおせたね！',input);
  };
  input.onbeforeinput=event=>event.preventDefault();
}
