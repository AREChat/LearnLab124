// 基本情報技術 特訓サイトを大きく表示／とじる
(function(){
  var wrap=document.getElementById('fe-wrap'),big=document.getElementById('fe-big'),close=document.getElementById('fe-close');
  if(!wrap||!big||!close)return;
  var chain=[];for(var e=wrap.parentElement;e&&e!==document.body;e=e.parentElement)chain.push(e);
  function mark(on){chain.forEach(function(n){n.classList[on?'add':'remove']('fe-open')})}
  function open(){wrap.classList.add('fe-full');document.body.classList.add('fe-lock');mark(true)}
  function shut(){wrap.classList.remove('fe-full');document.body.classList.remove('fe-lock');mark(false)}
  // 速さのため：特訓サイトは、このページの表示が ひととおり おわって（loadのあと）、画面の近くに来てから はじめて読み込む
  // （「大きく表示」を押したときは すぐ読み込む）
  var frame=document.getElementById('fe-frame'),pageDone=document.readyState==='complete',near=false;
  function loadFrame(){if(frame&&!frame.getAttribute('src')&&frame.getAttribute('data-src'))frame.setAttribute('src',frame.getAttribute('data-src'))}
  function tryLoad(){if(pageDone&&near)loadFrame()}
  if(frame){
    if(!pageDone)window.addEventListener('load',function(){setTimeout(function(){pageDone=true;tryLoad()},300)});
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){if(es.some(function(x){return x.isIntersecting})){near=true;tryLoad();io.disconnect()}},{rootMargin:'600px 0px'});
      io.observe(wrap);
    }else{near=true;tryLoad()}
  }
  big.addEventListener('click',function(){loadFrame();open()});
  close.addEventListener('click',shut);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
})();
