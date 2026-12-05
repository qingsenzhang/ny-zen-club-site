const dialog = document.querySelector('dialog');
if (dialog && dialog.showModal) {
  const image = dialog.querySelector('img');
  const position = dialog.querySelector('span');
  const [prev, next, close] = dialog.querySelectorAll('button');
  const shots = Array.from(document.querySelectorAll('.screen'));
  let index = 0;
  function show(n) {
    index = (n + shots.length) % shots.length;
    const link = shots[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    position.textContent = image.alt + ' · ' + (index + 1) + '/' + shots.length;
  }
  document.querySelectorAll('.preview,.screen').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(shots.findIndex(item => item.href === link.href));
      dialog.showModal();
    });
  });
  close.onclick = () => dialog.close();
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  };
}
