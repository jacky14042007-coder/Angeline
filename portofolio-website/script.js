// Efek muncul halus saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(30px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }, 300 * i);
  });
});

// Efek lucu pada tombol saat diklik
const buttons = document.querySelectorAll("button");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.add("clicked");
    setTimeout(() => btn.classList.remove("clicked"), 300);
  });
});

// Tambahkan sparkle di background
const sparkleContainer = document.createElement("div");
sparkleContainer.classList.add("sparkle-container");
document.body.appendChild(sparkleContainer);

function createSparkle() {
  const sparkle = document.createElement("span");
  sparkle.classList.add("sparkle");
  sparkle.style.left = Math.random() * window.innerWidth + "px";
  sparkle.style.animationDuration = 2 + Math.random() * 2 + "s";
  sparkleContainer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 4000);
}
setInterval(createSparkle, 500);

function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  // Sembunyikan semua halaman
  pages.forEach(page => {
    page.classList.remove("active");
    page.classList.add("hidden");
  });

  // Tampilkan halaman yang dipilih
  const selected = document.getElementById(pageId);
  if (selected) {
    selected.classList.remove("hidden");
    selected.classList.add("active");

    // Animasi lembut masuk dari bawah + fade in
    selected.style.opacity = 0;
    selected.style.transform = "translateY(20px)";
    setTimeout(() => {
      selected.style.transition = "all 0.6s ease";
      selected.style.opacity = 1;
      selected.style.transform = "translateY(0)";
    }, 50);
  }

  // Scroll ke atas pelan-pelan
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Efek fade-up muncul saat scroll
const fadeUps = document.querySelectorAll('.fade-up');

function handleScrollAnimation() {
  fadeUps.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);
