// DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  const isLightMode = document.body.classList.toggle("light-mode");

  themeToggle.textContent = isLightMode ? "🌙 Dark Mode" : "☀️ Light Mode";
  themeToggle.setAttribute("aria-pressed", String(isLightMode));
  themeToggle.setAttribute(
    "aria-label",
    isLightMode ? "Aktifkan tema gelap" : "Aktifkan tema terang"
  );
});

// FORM HANDLING
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const namaInput = document.getElementById("nama");
  const nama = namaInput.value.trim();

  if (!nama) {
    namaInput.focus();
    return;
  }

  formMessage.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;
  formMessage.classList.add("visible");
  contactForm.reset();
});

// SMOOTH SCROLL
document.querySelectorAll('.topbar nav a[href^="#"], .logo[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      event.preventDefault();
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
