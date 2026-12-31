const byId = id => document.getElementById(id);
const player = byId('player');
const choices = document.querySelectorAll('.choice');
choices[0].dataset.summary = byId('summary').textContent;

function playMovie() {
  player.play().catch(() => {
    // Native controls remain available if the browser restricts playback.
    player.focus();
  });
}
choices.forEach(choice => choice.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!choice.hasAttribute('aria-current')) {
    choices.forEach(item => item.removeAttribute('aria-current'));
    choice.setAttribute('aria-current', 'true');
    player.poster = choice.querySelector('img').src;
    player.src = byId('download').href = choice.href;
    player.setAttribute('aria-label', choice.dataset.title);
    byId('caption').textContent = choice.dataset.title;
    byId('summary').textContent = choice.dataset.summary;
  }
  playMovie();
  if (player.getBoundingClientRect().top < 0) player.scrollIntoView({block:'nearest'});
}));
document.querySelectorAll('[data-time]').forEach(button => button.addEventListener('click', () => {
  player.currentTime = Number(button.dataset.time);
  playMovie();
  player.scrollIntoView({block:'nearest'});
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
