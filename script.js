// Обработчик кнопки "Я тебя люблю"
document.getElementById("loveBtn").addEventListener("click", () => {
  const explosion = document.getElementById("explosion");
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement("div");
    particle.className = "heart-particle";

    // Позиционируем в центре экрана
    particle.style.left = `${centerX}px`;
    particle.style.top = `${centerY}px`;

    // Случайное направление
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 300 + 100;
    const x = Math.cos(angle) * distance + "px";
    const y = Math.sin(angle) * distance + "px";

    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);

    explosion.appendChild(particle);

    // Удаляем через 1 секунду
    setTimeout(() => {
      particle.remove();
    }, 1000);
  }
});

const galleryBtn = document.getElementById("galleryBtn");
const photoGallery = document.getElementById("photoGallery");

galleryBtn.addEventListener("click", () => {
  photoGallery.classList.toggle("show");
});

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("bgMusic").play();
});

const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

toggle.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    toggle.textContent = "🔊";
  } else {
    music.pause();
    toggle.textContent = "🔇";
  }
});
