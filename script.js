const screens = [...document.querySelectorAll('.screen')];
function show(id) {
  screens.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function burst(count = 24) {
  const layer = document.getElementById('hearts');
  const symbols = ['💗','💕','💖','❤️','✨'];
  for (let i=0;i<count;i++) {
    const el = document.createElement('span');
    el.className = 'heart-particle';
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = Math.random()*100 + 'vw';
    el.style.fontSize = (14 + Math.random()*22) + 'px';
    el.style.animationDuration = (3 + Math.random()*3) + 's';
    el.style.animationDelay = (Math.random()*.8) + 's';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }
}
document.getElementById('startBtn').addEventListener('click', () => { show('screen-question'); burst(8); });
document.getElementById('knowBtn').addEventListener('click', () => { show('screen-confession'); burst(16); });
const noBtn = document.getElementById('dontKnowBtn');
let dodges = 0;
function dodge() {
  dodges++;
  const dx = (Math.random() > .5 ? 1 : -1) * (35 + Math.random()*75);
  const dy = (Math.random() > .5 ? 1 : -1) * (18 + Math.random()*42);
  noBtn.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random()*12-6}deg)`;
  document.getElementById('runawayHint').textContent = dodges > 2
    ? 'Ахаха! Кнопка тоже знает, что Максим — твой человек 😁'
    : 'Ой! Кажется, кнопка пытается сбежать...';
}
noBtn.addEventListener('pointerenter', dodge);
noBtn.addEventListener('click', dodge);
document.getElementById('continueBtn').addEventListener('click', () => show('screen-reasons'));
document.getElementById('finalBtn').addEventListener('click', () => { show('screen-final'); burst(42); });
document.getElementById('hugBtn').addEventListener('click', () => {
  document.getElementById('hugMessage').textContent = 'Обнимашки отправлены! Максим уже мысленно рядом 🤗❤️';
  burst(35);
});
document.getElementById('restartBtn').addEventListener('click', () => {
  noBtn.style.transform = '';
  dodges = 0;
  document.getElementById('runawayHint').textContent = 'Подсказка: вторая кнопка подозрительно шустрая.';
  document.getElementById('hugMessage').textContent = 'P.S. Виртуальные объятия — это хорошо. Настоящие доступны при личной встрече.';
  show('screen-start');
});
