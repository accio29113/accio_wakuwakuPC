'use strict';

function doubleClickRound(){
  showQuestion('プレゼントの はこ', 'を トントンと 2かい クリックしよう！');
  const size = [[140,115,90][level],155,120,90][opt('size')];
  $('playfield').innerHTML='<div class="arena gift-arena"><button id="gift" aria-label="プレゼントの はこ" style="width:'+size+'px;height:'+size+'px">'+ic('gift')+'</button></div>';
  const gift=$('gift');
  const interval=[[1000,700,450][level],1000,700,450][opt('doubleClick')];
  const currentRun=run;
  let first=null;
  gift.onpointerdown=event=>{
    if(event.button!==0 || run!==currentRun || run.paused || run.locked) return;
    event.preventDefault();
    const now=performance.now();
    if(first && now-first.time<=interval && Math.hypot(event.clientX-first.x,event.clientY-first.y)<=14){
      first=null;
      gift.innerHTML=ic('gift_open');
      success('トントンと ひらけたね！',gift);
      return;
    }
    first={time:now,x:event.clientX,y:event.clientY};
    $('feedback').textContent='おなじ ばしょで、もう 1かい！';
  };
  gift.onkeydown=event=>{
    if(event.key===' '||event.key==='Enter'){
      event.preventDefault();
      $('feedback').textContent='マウスで トントンと 2かい クリックしてね。';
    }
  };
}

function scrollRound(){
  const answer=pick(animals.filter(item=>item!==run.last));
  run.last=answer;
  showQuestion(answer[0]+'さん', 'を スクロールして さがそう！');
  $('question-target').insertAdjacentHTML('afterbegin',answer[1]+' ');
  const count=[8,12,16][level];
  const list=Array.from({length:count},()=>pick(animals.filter(item=>item!==answer)));
  const answerIndex=2+Math.floor(Math.random()*(count-3));
  list[answerIndex]=answer;
  $('playfield').innerHTML='<p class="note">この わくの なかで ホイールを まわそう。タッチなら ゆびで うごかせるよ。</p>'+
    '<div id="scroll-search" class="scroll-search" tabindex="0" role="region" aria-label="どうぶつを さがす スクロールの わく">'+
    list.map(([name,icon],index)=>'<div class="scroll-row"><button class="scroll-animal" data-answer="'+(index===answerIndex)+'" aria-label="'+name+'"><span aria-hidden="true">'+icon+'</span><span>'+name+'</span></button></div>').join('')+'</div>';
  const search=$('scroll-search');
  let moved=false;
  search.onscroll=()=>{if(run && !run.paused && !run.locked && search.scrollTop>20) moved=true;};
  search.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    if(!run || run.paused || run.locked) return;
    if(button.dataset.answer==='true' && moved) success('スクロールして みつけたね！',button);
    else if(button.dataset.answer==='true') $('feedback').textContent='わくの なかを スクロールしてみよう。';
    else miss();
  });
  search.focus({preventScroll:true});
}
