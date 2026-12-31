const byId = id => document.getElementById(id);
const player = byId('player');
const choices = document.querySelectorAll('.choice');
choices[0].dataset.summary = byId('summary').textContent;

const embed = byId('embed');
const mp4 = byId('mp4');
const youtube = byId('youtube');
document.querySelector('.source').hidden = false;

function playMovie(start = 0) {
  if (player.hidden) {
    // Only contact YouTube after the viewer chooses this source.
    const choice = document.querySelector('.choice[aria-current]');
    const frame = document.createElement('iframe');
    frame.title = choice.dataset.title + ' on YouTube';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + choice.dataset.youtube
      + '?playsinline=1&autoplay=1&start=' + start;
    embed.replaceChildren(frame);
    return;
  }
  if (start) player.currentTime = start;
  player.play().catch(() => {
    // Native controls remain available if the browser restricts playback.
    player.focus();
  });
}
function switchSource(useYouTube) {
  if (player.hidden === useYouTube) return;
  player.pause();
  embed.replaceChildren();
  player.hidden = useYouTube;
  mp4.setAttribute('aria-pressed', String(!useYouTube));
  youtube.setAttribute('aria-pressed', String(useYouTube));
  player.currentTime = 0;
  playMovie();
}
mp4.onclick = () => switchSource(false);
youtube.onclick = () => switchSource(true);

function showMovie(start) {
  playMovie(start);
  const activePlayer = player.hidden ? embed : player;
  activePlayer.scrollIntoView({block:'nearest'});
}
choices.forEach(choice => choice.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!choice.hasAttribute('aria-current')) {
    choices.forEach(item => item.removeAttribute('aria-current'));
    choice.setAttribute('aria-current', 'true');
    byId('watch').href = 'https://youtu.be/' + choice.dataset.youtube;
    player.poster = choice.querySelector('img').src;
    player.src = byId('download').href = choice.href;
    player.setAttribute('aria-label', choice.dataset.title);
    byId('caption').textContent = choice.dataset.title;
    byId('summary').textContent = choice.dataset.summary;
  }
  showMovie();
}));
document.querySelectorAll('[data-time]').forEach(button => button.addEventListener('click', () => {
  showMovie(Number(button.dataset.time));
}));

const titles = [
  'Title and authors', 'Study aims', 'Optogenetics and MRI methods',
  'Awake imaging setup', 'Four-session schedule', 'Positive responses in session 1',
  'Regional differences in session 1', 'Peak responses and timing in session 2',
  'Prior findings under anesthesia', 'Negative responses in session 3',
  'Hippocampal and cortical responses in sessions 3 and 4',
  'Serotonin projection density', 'Projection density and receptor expression',
  'Summary of findings', 'Research team'
];
let page = 1;
function move(delta) {
  page = Math.max(1, Math.min(page + delta, titles.length));
  byId('slide').src = 'materials/slides/slide-' + String(page).padStart(2, '0') + '.webp';
  byId('slide').alt = titles[page - 1];
  byId('position').textContent = page + ' / ' + titles.length;
  byId('prev').disabled = page === 1;
  byId('next').disabled = page === titles.length;
}
byId('prev').onclick = () => move(-1);
byId('next').onclick = () => move(1);
byId('deck').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    move(e.key === 'ArrowLeft' ? -1 : 1);
  }
});
