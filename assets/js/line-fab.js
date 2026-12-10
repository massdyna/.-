/* Lift the floating LINE button above the footer when the footer scrolls into view */
(function(){
  var b=document.getElementById('lineFab'),f=document.querySelector('footer');
  if(!b||!f)return;
  function lift(){
    var o=Math.max(0,window.innerHeight-f.getBoundingClientRect().top);
    b.style.bottom=o>0?'calc('+o+'px + 76px + env(safe-area-inset-bottom,0px))':'';
  }
  window.addEventListener('scroll',lift,{passive:true});
  window.addEventListener('resize',lift);
  lift();
})();
