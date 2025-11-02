// ======= Неоновый звёздный фон =======

// Создаём canvas
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.prepend(canvas);

canvas.style.position = "fixed";
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.zIndex = "-1"; // фон позади контента

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

// Создаём звёзды
for (let i = 0; i < 100; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5,
    alpha: Math.random(),
    speed: 0.2 + Math.random() * 0.3,
  });
}

// Рисуем звёзды
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
    ctx.fillStyle = `rgba(0, 230, 255, ${star.alpha})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#00e5ff";
    ctx.fill();

    // Двигаем звёзды
    star.y -= star.speed;
    if (star.y < 0) {
      star.y = canvas.height;
      star.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(drawStars);
}

drawStars();

// Адаптация под изменение окна
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
