(() => {
 const enabled = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
 for (const link of document.querySelectorAll('#wakandanos a')) {
   let frame = 0, x, y;
   function render() {
     frame = 0;
     const box = link.getBoundingClientRect();
     const u = (x - box.left) / box.width, v = (y - box.top) / box.height;
     link.style.setProperty('--wx', u * 100 + '%');
     link.style.setProperty('--wy', v * 100 + '%');
     link.style.setProperty('--rx', (0.5 - v) * 5 + 'deg');
     link.style.setProperty('--ry', (u - 0.5) * 5 + 'deg');
     link.setAttribute('data-lit', '');
   }
   function move(event) {
     if (!enabled.matches || event.pointerType === 'touch') return;
     x = event.clientX;
     y = event.clientY;
     if (!frame) frame = requestAnimationFrame(render);
   }
   function reset() {
     cancelAnimationFrame(frame);
     frame = 0;
     link.removeAttribute('data-lit');
   }
   link.addEventListener('pointerenter', move);
   link.addEventListener('pointermove', move);
   link.addEventListener('pointerleave', reset);
   link.addEventListener('pointercancel', reset);
   enabled.addEventListener('change', reset);
   window.addEventListener('blur', reset);
 }
})();