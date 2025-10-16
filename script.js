// Efek navbar mengecil saat di-scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("#mainNav");
  if (window.scrollY > 50) {
    nav.classList.add("navbar-shrink");
  } else {
    nav.classList.remove("navbar-shrink");
  }
});

// Efek pengguliran halus untuk link anchor
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70, // Offset untuk tinggi navbar
        behavior: "smooth",
      });
    }
  });
});

// Efek elemen muncul saat di-scroll (reveal effect)
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});
