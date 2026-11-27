(function(){
  var de=document.documentElement;
  var burger=document.getElementById('burger');
  var drawer=document.getElementById('mobDrawer');
  var overlay=document.getElementById('mobOverlay');
  var closeBtn=document.getElementById('mobClose');
  if(!burger||!drawer||!overlay){return;}
  function openMenu(){drawer.classList.add('open');overlay.classList.add('open');burger.setAttribute('aria-expanded','true');de.style.overflow='hidden';}
  function closeMenu(){drawer.classList.remove('open');overlay.classList.remove('open');burger.setAttribute('aria-expanded','false');de.style.overflow='';}
  burger.addEventListener('click',openMenu);
  overlay.addEventListener('click',closeMenu);
  if(closeBtn){closeBtn.addEventListener('click',closeMenu);}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();}});
  window.addEventListener('resize',function(){if(window.innerWidth>768){closeMenu();}});
  var links=drawer.querySelectorAll('a');
  for(var i=0;i<links.length;i++){links[i].addEventListener('click',closeMenu);}
})();
