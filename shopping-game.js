'use strict';

const shopItems = [
  {name:'りんご', icon:ic('apple')},
  {name:'ぎゅうにゅう', icon:ic('milk')},
  {name:'パン', icon:ic('bread')},
  {name:'バナナ', icon:ic('banana')},
  {name:'にんじん', icon:ic('carrot')},
  {name:'たまご', icon:ic('egg')},
  {name:'おにぎり', icon:ic('onigiri')},
  {name:'いちご', icon:ic('strawberry')}
];

function shoppingRound(){
  const choices=shuffle(shopItems).slice(0,level===0?3:5);
  const wanted=shuffle(choices).slice(0,level===0?1:2)
    .map(item=>({item,quantity:level===2?1+Math.floor(Math.random()*3):1}));
  showQuestion(wanted.map(({item,quantity})=>item.name+(level===2?' '+quantity+'こ':'')).join(' と '),
    'を えらんでね！');
  $('question-target').innerHTML=wanted.map(({item,quantity})=>item.icon+' '+item.name+(level===2?' '+quantity+'こ':'')).join(' と ');
  $('playfield').innerHTML='<form id="shopping-form"><div class="shopping-grid">'+choices.map((item,index)=>
    '<div class="shopping-item"><div class="shopping-choice">'+
    '<input type="checkbox" id="shop-'+index+'" name="item" value="'+index+'" aria-labelledby="shop-name-'+index+'">'+
    '<span class="shopping-icon" aria-hidden="true">'+item.icon+'</span><span id="shop-name-'+index+'">'+item.name+'</span></div>'+
    (level===2?'<label class="shopping-quantity" for="quantity-'+index+'">'+item.name+'の かず'+
      '<select id="quantity-'+index+'" disabled><option value="">えらんでね</option>'+
      [1,2,3].map(n=>'<option value="'+n+'">'+n+'こ</option>').join('')+'</select></label>':'')+
    '</div>').join('')+'</div><button class="primary" type="submit">これでOK！</button></form>';
  const form=$('shopping-form');
  form.querySelectorAll('input').forEach(input=>{
    input.onchange=()=>{
      const quantity=$('quantity-'+input.value);
      if(quantity){
        quantity.disabled=!input.checked;
        if(!input.checked) quantity.value='';
      }
    };
  });
  form.onsubmit=event=>{
    event.preventDefault();
    if(!run || run.paused || run.locked) return;
    const selected=[...form.querySelectorAll('input:checked')];
    const correct=selected.length===wanted.length && wanted.every(({item,quantity})=>{
      const index=choices.indexOf(item);
      return $('shop-'+index).checked &&
        (level!==2 || Number($('quantity-'+index).value)===quantity);
    });
    if(correct) success('おだいどおりに えらべたね！',form.querySelector('button'));
    else {
      miss();
      $('feedback').textContent='おだいを みて、しなもの'+(level===2?'と かず':'')+'を たしかめよう！';
    }
  };
}
