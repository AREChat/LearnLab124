// 基本情報技術 特訓サイトを大きく表示／とじる
(function(){
  var wrap=document.getElementById('fe-wrap'),big=document.getElementById('fe-big'),close=document.getElementById('fe-close');
  if(!wrap||!big||!close)return;
  var chain=[];for(var e=wrap.parentElement;e&&e!==document.body;e=e.parentElement)chain.push(e);
  function mark(on){chain.forEach(function(n){n.classList[on?'add':'remove']('fe-open')})}
  function open(){wrap.classList.add('fe-full');document.body.classList.add('fe-lock');mark(true)}
  function shut(){wrap.classList.remove('fe-full');document.body.classList.remove('fe-lock');mark(false)}
  big.addEventListener('click',open);
  close.addEventListener('click',shut);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
})();
