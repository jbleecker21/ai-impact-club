/* Shared behaviour for AI Impact Club sub-pages.
   [3] custom terminal block cursor — mirrors the homepage implementation. */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!(window.matchMedia && matchMedia('(pointer:fine)').matches)) return;
  var cur = document.querySelector('.cursor');
  if(!cur) return;
  document.body.classList.add('cursor-on');
  var mx = window.innerWidth/2, my = window.innerHeight/2, cx = mx, cy = my, idleT;
  function moved(x,y){
    mx = x; my = y;
    cur.classList.add('on');
    cur.classList.remove('idle');
    clearTimeout(idleT);
    idleT = setTimeout(function(){ cur.classList.add('idle'); }, 1200);
  }
  window.addEventListener('mousemove', function(e){ moved(e.clientX, e.clientY); }, {passive:true});
  window.addEventListener('mousedown', function(){ cur.classList.add('click'); });
  window.addEventListener('mouseup',   function(){ cur.classList.remove('click'); });
  document.addEventListener('mouseleave', function(){ cur.classList.remove('on'); });
  document.querySelectorAll('a,button,.btn,.cell,.pill,.logo-slot,.nav-join').forEach(function(el){
    el.addEventListener('mouseenter', function(){ cur.classList.add('link'); });
    el.addEventListener('mouseleave', function(){ cur.classList.remove('link'); });
  });
  if(reduce){
    window.addEventListener('mousemove', function(e){
      cur.style.transform = 'translate('+e.clientX+'px,'+e.clientY+'px)';
    }, {passive:true});
    return;
  }
  (function raf(){
    cx += (mx - cx) * 0.28;
    cy += (my - cy) * 0.28;
    cur.style.transform = 'translate('+cx+'px,'+cy+'px)';
    requestAnimationFrame(raf);
  })();
})();
