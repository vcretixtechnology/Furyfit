const viewer = document.querySelector('#photo-viewer');
let photos = [...document.querySelectorAll('.gym-gallery a')];
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const link = photos[currentPhoto];
  const image = viewer.querySelector('img');
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
  viewer.querySelector('output').textContent = (currentPhoto + 1) + ' / ' + photos.length + ' · ' + image.alt;
}
document.addEventListener('fury-content',()=>{
 photos=[...document.querySelectorAll('.gym-gallery a')]
 if(viewer.open)viewer.close()
})
document.addEventListener('click',event=>{
  const index=photos.indexOf(event.target.closest('.gym-gallery a'))
  if(index<0)return
  if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  showPhoto(index);
  viewer.showModal();
});
viewer.onclick = event => {
  if (event.target === viewer || event.target.matches('[data-close]')) viewer.close();
  if (event.target.dataset.step) showPhoto(currentPhoto + Number(event.target.dataset.step));
};
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
};
const tourVideos = document.querySelectorAll('.tour-clips video');
tourVideos.forEach(video => video.addEventListener('play', () => {
  tourVideos.forEach(other => { if (other !== video) other.pause(); });
}));

const clock = seconds => {
  const t = Math.floor(seconds || 0);
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
};
tourVideos.forEach(video => {
  const player = document.createElement('div');
  player.className = 'tour-player';
  video.before(player);
  player.append(video);
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
  const play = icon('M6 3v18l15-9z');
  const pause = icon('M5 4h5v16H5zM14 4h5v16h-5z');
  player.insertAdjacentHTML('beforeend',`
    <button class="tour-start" aria-label="Play">${play}</button>
    <div class="tour-bar">
      <button aria-label="Play">${play}</button>
      <span>0:00</span>
      <input type="range" min="0" value="0" step="0.05" aria-label="Seek" disabled>
      <span>0:00</span>
      <button aria-label="Enter fullscreen"></button>
    </div>`);
  const [start, toggle, full] = player.querySelectorAll('button');
  const [elapsed, duration] = player.querySelectorAll('span');
  const seek = player.querySelector('input');
  const title = video.getAttribute('aria-label');
  function sync() {
    const ready = Number.isFinite(video.duration) && video.duration > 0;
    seek.disabled = !ready;
    seek.max = ready ? video.duration : 1;
    seek.value = video.currentTime;
    seek.style.setProperty('--played', (100 * video.currentTime / seek.max) + '%');
    elapsed.textContent = clock(video.currentTime);
    duration.textContent = ready ? clock(video.duration) : '--:--';
    seek.setAttribute('aria-valuetext', elapsed.textContent + ' of ' + duration.textContent);
  }
  function playback() {
    const label = video.ended ? 'Replay ' : video.paused ? 'Play ' : 'Pause ';
    if (!video.paused && document.activeElement === start) toggle.focus({preventScroll:true});
    start.hidden = !video.paused;
    start.setAttribute('aria-label', label + title);
    toggle.setAttribute('aria-label', label + title);
    toggle.innerHTML = video.paused ? play : pause;
  }
  const switchPlay = () => {
    if (video.paused) video.play().catch(playback);
    else video.pause();
  };
  video.onclick = start.onclick = toggle.onclick = switchPlay;
  seek.oninput = () => { video.currentTime = Number(seek.value); sync(); };
  for (const event of ['timeupdate','durationchange','loadedmetadata']) video.addEventListener(event, sync);
  for (const event of ['play','pause','ended']) video.addEventListener(event, playback);
  function fullscreen() {
    const active = document.fullscreenElement === player;
    full.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Enter fullscreen');
    full.innerHTML = icon(active
      ? 'M3 8h5V3h2v7H3zM14 3h2v5h5v2h-7zM3 14h7v7H8v-5H3zM14 14h7v2h-5v5h-2z'
      : 'M3 3h7v2H5v5H3zM14 3h7v7h-2V5h-5zM3 14h2v5h5v2H3zM19 14h2v7h-7v-2h5z');
  }
  full.hidden = !document.fullscreenEnabled && !video.webkitEnterFullscreen;
  full.onclick = () => {
    if (document.fullscreenElement === player) document.exitFullscreen();
    else if (document.fullscreenEnabled) player.requestFullscreen();
    else video.webkitEnterFullscreen();
  };
  document.addEventListener('fullscreenchange', fullscreen);
  video.controls = false;
  sync(); playback(); fullscreen();
});
