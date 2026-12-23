(() => {
 const dialog = document.querySelector('#ss-view');
 const art = dialog.querySelector('img');
 const frame = dialog.querySelector('.ss-frame');
 const range = dialog.querySelector('input');
 function resize() {
   const zoom = Number(range.value);
   const x = (frame.scrollLeft + frame.clientWidth / 2) / frame.scrollWidth;
   const y = (frame.scrollTop + frame.clientHeight / 2) / frame.scrollHeight;
   art.style.width = Math.min(frame.clientWidth, frame.clientHeight * 1616 / 1264) * zoom + 'px';
   frame.scrollLeft = x * frame.scrollWidth - frame.clientWidth / 2;
   frame.scrollTop = y * frame.scrollHeight - frame.clientHeight / 2;
   range.setAttribute('aria-valuetext', zoom + ' vezes');
   dialog.querySelector('output').textContent = zoom + '×';
 }
 for (const link of document.querySelectorAll('[data-ss-open]')) link.onclick = event => {
   if (event.metaKey || event.ctrlKey || event.shiftKey || !dialog.showModal) return;
   event.preventDefault();
   dialog.showModal();
   range.value = '1';
   resize();
 };
 range.oninput = resize;
 window.addEventListener('resize', () => {if (dialog.open) resize()});
 dialog.querySelector('button').onclick = () => dialog.close();
 const details = [
   ['-40%,-37%', 'A luz acompanha o contorno de cada letra. Por dentro, pequenos pontos de brilho dão à palavra SENADOR a textura de uma joia.'],
   ['-28%,-21%', 'Nos cantos, o desgaste interrompe a linha fina da moldura. A impressão lembra uma capa que já passou por muitas mãos.'],
   ['-50%,-76%', 'Uma dobra cruza o preto na parte inferior da capa. Perto dela, o pequeno símbolo branco marca o centro da composição.']
 ];
 const buttons = document.querySelectorAll('.ss-tabs button');
 buttons.forEach((button, i) => button.onclick = () => {
   buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
   document.querySelector('.ss-crop img').style.transform = 'translate(' + details[i][0] + ')';
   document.querySelector('.ss-note').textContent = details[i][1];
 });
})();