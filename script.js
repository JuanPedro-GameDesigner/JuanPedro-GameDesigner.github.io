document.querySelector('.menu-toggle')?.addEventListener('click',()=>{document.querySelector('.site-nav')?.classList.toggle('open')});document.getElementById('year')&&(document.getElementById('year').textContent=new Date().getFullYear());const lightbox=document.getElementById('lightbox');const lightboxImg=lightbox?.querySelector('img');document.querySelectorAll('.lightbox-trigger').forEach(el=>{el.style.cursor='zoom-in';el.addEventListener('click',()=>{if(!lightbox||!lightboxImg)return;lightboxImg.src=el.currentSrc||el.src;lightboxImg.alt=el.alt||'Expanded media';lightbox.classList.add('open');});});document.querySelector('.lightbox-close')?.addEventListener('click',()=>lightbox?.classList.remove('open'));lightbox?.addEventListener('click',e=>{if(e.target===lightbox)lightbox.classList.remove('open');});document.addEventListener('keydown',e=>{if(e.key==='Escape')lightbox?.classList.remove('open');});
// GIF-derived clips loop silently only when in view. Respect reduced motion and manual pauses.
const loops = document.querySelectorAll('video[data-loop]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const visible = new WeakSet();
  const autoPaused = new WeakSet();
  const userPaused = new WeakSet();
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      const v=e.target;
      if(e.isIntersecting) { visible.add(v); if(!userPaused.has(v)) v.play().catch(()=>{}); }
      else { visible.delete(v); if(!v.paused){ autoPaused.add(v); v.pause(); } }
    }
  }, {threshold:0.35});
  loops.forEach(v=>{v.muted=true; v.addEventListener('pause',()=>{if(autoPaused.has(v)) autoPaused.delete(v); else if(visible.has(v)) userPaused.add(v);}); v.addEventListener('play',()=>userPaused.delete(v)); io.observe(v);});
}
// Never play multiple soundtracks at once.
document.querySelectorAll('video:not([data-loop])').forEach(v=>v.addEventListener('play',()=>{document.querySelectorAll('video:not([data-loop])').forEach(other=>{if(other!==v)other.pause();});}));
