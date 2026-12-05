// 01~05.png을 이어 붙인 941×40,419 마스터를 1200px 단위 WebP로 나눈 것. 두 판본은 크기가 같다.
(function(){
  var H=40419, S=1200, W=941, N=Math.ceil(H/S);
  var v=document.body.dataset.version, r=document.querySelector('.reader'), html='';
  for(var i=1;i<=N;i++){
    var h=(i<N)?S:H-S*(N-1), n=('00'+i).slice(-3);
    html+='<img src="assets/'+v+'/'+n+'.webp" width="'+W+'" height="'+h+'" alt="" '+(i<=3?'':'loading="lazy" ')+'decoding="async">';
  }
  r.innerHTML=html;
  var de=document.documentElement, bar=document.querySelector('.bar'), prog=document.querySelector('.progress'), last=0;
  function ratio(){return de.scrollTop/((de.scrollHeight-de.clientHeight)||1)}
  window.addEventListener('scroll',function(){
    var y=de.scrollTop; prog.style.width=(ratio()*100).toFixed(1)+'%';
    bar.classList.toggle('hide', y>last && y>120); last=y;
  },{passive:true});
  // 판본 전환: 읽던 위치(리더 기준 비율)를 그대로 넘긴다
  var sw=document.getElementById('switch');
  sw.addEventListener('click',function(e){
    e.preventDefault();
    var p=(de.scrollTop - r.offsetTop + bar.offsetHeight)/r.offsetHeight;
    location.href=sw.getAttribute('href')+'#p='+Math.max(0,Math.min(1,p)).toFixed(5);
  });
  var m=location.hash.match(/p=([\d.]+)/);
  if(m){ var go=function(){ window.scrollTo(0, r.offsetTop + parseFloat(m[1])*r.offsetHeight - bar.offsetHeight); };
    go(); window.addEventListener('load',go); }
  document.getElementById('dark').onclick=function(){document.body.classList.toggle('dark')};
})();
