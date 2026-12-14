'use strict';

function resizeRound(){
  const directions=['e','s','se'];
  const direction=directions[run.successes%3];
  const horizontal=direction.includes('e');
  const vertical=direction.includes('s');
  const handleSize=[26,18,12][level];
  const tolerance=[16,11,7][level];
  showQuestion(direction==='e'?'よこの はば':direction==='s'?'たての たかさ':'よこと たての おおきさ',
    'を てんせんに あわせよう！');
  $('playfield').innerHTML='<p class="note">しろい てんに あわせて、やじるしが かわったら ドラッグ。あわせたら はなそう！</p>'+
    '<div class="resize-arena" id="resize-arena"><div class="resize-target" id="resize-target" aria-hidden="true"></div>'+
    '<div class="resize-shape" id="resize-shape"><span class="resize-face" aria-hidden="true">'+ic('smile')+'</span>'+
    '<div id="resize-handle" class="resize-handle resize-'+direction+'" role="img" aria-label="ドラッグする しろい てん" style="--handle-size:'+handleSize+'px"></div></div></div>';
  const arena=$('resize-arena'),shape=$('resize-shape'),target=$('resize-target'),handle=$('resize-handle');
  const currentRun=run;
  let width,height,targetWidth,targetHeight,drag=null;
  function layout(){
    const available=Math.max(100,arena.clientWidth-48);
    targetWidth=Math.min(available,180+Math.floor(Math.random()*61));
    targetHeight=140+Math.floor(Math.random()*51);
    width=horizontal?Math.max(65,targetWidth-65):targetWidth;
    height=vertical?targetHeight-60:targetHeight;
    target.style.width=targetWidth+'px';
    target.style.height=targetHeight+'px';
    draw();
  }
  function draw(){
    shape.style.width=width+'px';
    shape.style.height=height+'px';
  }
  function active(){return run===currentRun&&!run.paused&&!run.locked;}
  handle.onpointerdown=event=>{
    if(!active()||event.button!==0) return;
    event.preventDefault();
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,width,height};
    handle.setPointerCapture(event.pointerId);
  };
  handle.onpointermove=event=>{
    if(!drag||drag.id!==event.pointerId) return;
    if(!active()){drag=null;return;}
    if(horizontal) width=Math.max(55,Math.min(arena.clientWidth-48,drag.width+event.clientX-drag.x));
    if(vertical) height=Math.max(55,Math.min(arena.clientHeight-48,drag.height+event.clientY-drag.y));
    draw();
  };
  handle.onpointerup=event=>{
    if(!drag||drag.id!==event.pointerId) return;
    const moved=Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>2;
    drag=null;
    if(!active()||!moved) return;
    if(Math.abs(width-targetWidth)<=tolerance && Math.abs(height-targetHeight)<=tolerance){
      width=targetWidth;height=targetHeight;draw();
      success('てんせんに あわせられたね！',shape);
    } else {
      miss();
      $('feedback').textContent='もうすこし！ しろい てんで ちょうせいしよう。';
    }
  };
  handle.onlostpointercapture=()=>{drag=null;};
  // Reflow uses the current round's nodes only and cannot affect later games.
  const observer=new ResizeObserver(()=>{
    if(!arena.isConnected){observer.disconnect();return;}
    if(width===undefined) layout();
    else {
      const maximum=Math.max(55,arena.clientWidth-48);
      targetWidth=Math.min(targetWidth,maximum);
      width=Math.min(width,maximum);
      target.style.width=targetWidth+'px';
      draw();
    }
  });
  run.cleanup=()=>observer.disconnect();
  observer.observe(arena);
  layout();
}
