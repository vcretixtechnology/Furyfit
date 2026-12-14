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
