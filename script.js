const intro = document.getElementById('intro');
const enterBtn = document.getElementById('enterBtn');
const audio = document.getElementById('audioPlayer');
const nav = document.getElementById('nav');
const menuToggle = document.querySelector('.menu-toggle');

document.body.classList.add('locked');

enterBtn.addEventListener('click', () => {
  intro.classList.add('hide');
  document.body.classList.remove('locked');
  if (audio && audio.querySelector('source').getAttribute('src') !== '') {
    audio.play().catch(() => {});
  }
});

menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');

document.querySelectorAll('.envelope').forEach(card => {
  card.addEventListener('click', () => {
    modalTitle.textContent = card.dataset.title;
    modalMessage.textContent = card.dataset.message;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

document.getElementById('hugBtn').addEventListener('click', () => {
  const messages = [
    "Hug received. 🫂❤️ Now hold it for at least 10 seconds.",
    "Sending you the biggest hug across the distance. ❤️",
    "If I were there, you wouldn't be getting away from my arms so easily. 🥹❤️"
  ];
  document.getElementById('hugMessage').textContent =
    messages[Math.floor(Math.random() * messages.length)];
});

const countdown = document.querySelector('.countdown');
const target = new Date(countdown.dataset.date).getTime();

function updateCountdown(){
  let diff = target - Date.now();
  if(diff < 0) diff = 0;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  document.getElementById('days').textContent = String(d).padStart(2,'0');
  document.getElementById('hours').textContent = String(h).padStart(2,'0');
  document.getElementById('minutes').textContent = String(m).padStart(2,'0');
  document.getElementById('seconds').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);
