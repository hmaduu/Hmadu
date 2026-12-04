
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const year = document.getElementById("year");

  // Navbar berubah saat halaman di-scroll
  function updateNavbar() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  // Tahun otomatis
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Scroll pelan dengan durasi yang bisa diatur
  let animationFrame = null;

  /**  * @param {number} targetPosition  */
  function smoothScrollTo(targetPosition) {
    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
    }

    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;

    // Durasi scroll: 2200 milidetik (2,2 detik)
    const duration = 2200;

    let startTime = null;

    /**
     * @param {number} currentTime
     */
    function animateScroll(currentTime) {
      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Gerakan halus saat mulai dan berhenti
      const easing =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(
        0,
        startPosition + distance * easing
      );

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animateScroll);
      } else {
        animationFrame = null;
      }
    }

    animationFrame =
      requestAnimationFrame(animateScroll);
  }

  // Navigasi Home, About, Products, Contact
  const links = document.querySelectorAll(
    'a[href^="#"]'
  );

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const href = link.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      const target = document.querySelector(href);

      if (!target) {
        return;
      }

      event.preventDefault();

      const navbarHeight = navbar
        ? navbar.offsetHeight
        : 0;

      let targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;

      if (href === "#home") {
        targetPosition = 0;
      }

      smoothScrollTo(Math.max(0, targetPosition));
    });
  });
});
