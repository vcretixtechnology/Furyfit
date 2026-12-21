(() => {
  const root = document.querySelector('.tour');
  const shots = [...root.querySelectorAll('.shot')];
  const dialog = root.querySelector('#viewer');
  const stage = root.querySelector('#stage');
  const [close, prev, next] = dialog.querySelectorAll('button');
  let visible, current;

  function filter() {
    const [area, kind] = [...root.querySelectorAll('[aria-pressed=true]')].map(b => b.textContent);
    visible = shots.filter(card => {
      const name = card.closest('.zone').querySelector('h2').textContent;
      card.hidden = (area !== 'All areas' && area !== name) || (kind !== 'All' && kind !== card.dataset.kind);
      return !card.hidden;
    });
    root.querySelectorAll('.zone').forEach(zone => {
      zone.hidden = !zone.querySelector('.shot:not([hidden])');
    });
    const photos = visible.filter(card => card.dataset.kind === 'Photos').length;
    const videos = visible.length - photos;
    root.querySelector('#results').textContent = visible.length
      ? [photos && photos + (photos === 1 ? ' photo' : ' photos'), videos && videos + (videos === 1 ? ' video' : ' videos')].filter(Boolean).join(' · ')
      : 'No videos in this category. Select Photos to see the equipment.';
  }
  root.querySelectorAll('.filters button').forEach(button => {
    button.onclick = () => {
      button.parentElement.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      filter();
    };
  });
  filter();

  function show(index) {
    current = (index + visible.length) % visible.length;
    const card = visible[current];
    const title = card.querySelector('strong').textContent;
    const video = card.dataset.kind === 'Videos';
    const media = document.createElement(video ? 'video' : 'img');
    if (video) {
      media.controls = media.playsInline = media.autoplay = true;
      media.poster = card.querySelector('img').src;
    } else media.alt = title;
    media.src = card.href;
    stage.replaceChildren(media);
    dialog.querySelector('#shot-name').textContent = title;
    dialog.querySelector('#description').textContent = card.querySelector('.note').textContent;
    dialog.querySelector('#position').textContent = (current + 1) + ' / ' + visible.length;
    next.disabled = prev.disabled = visible.length === 1;
    if (!dialog.open) dialog.showModal();
  }
  root.addEventListener('click', event => {
    const card = event.target.closest('.shot');
    if (!card) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(visible.indexOf(card));
  });
  document.addEventListener('fury-gallery', ({detail}) => {
    if (!detail?.length) return;
    const zones = [...root.querySelectorAll('.zone')];
    const selected = visible[current];
    for (const item of detail) {
      if (!item.photo?.startsWith('https://')) continue;
      const zone = zones.find(el => el.querySelector('h2').textContent === item.area)
        || zones.find(el => el.querySelector('h2').textContent === 'Gym spaces');
      const card = root.querySelector('.shot[data-kind="Photos"]').cloneNode(true);
      card.href = item.photo;
      const img = card.querySelector('img');
      img.removeAttribute('style');
      img.src = item.photo;
      card.querySelector('strong').textContent = item.name;
      card.querySelector('.note').textContent = item.details;
      zone.querySelector('.shots').prepend(card);
    }
    shots.splice(0, shots.length, ...root.querySelectorAll('.shot'));
    filter();
    if (dialog.open) {
      current = visible.indexOf(selected);
      dialog.querySelector('#position').textContent = (current + 1) + ' / ' + visible.length;
      next.disabled = prev.disabled = visible.length === 1;
    }
  });
  close.onclick = () => dialog.close();
  dialog.onclose = () => stage.replaceChildren();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  dialog.onkeydown = event => {
    if (event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft') prev.click();
    if (event.key === 'ArrowRight') next.click();
  };
})();
