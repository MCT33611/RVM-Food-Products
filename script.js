// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});


// ===============================
// NAV ACTIVE LINK
// ===============================

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

  link.addEventListener("click", function () {

    // Remove active from all links
    navLinks.forEach(function (item) {
      item.classList.remove("active");
    });

    // Add active to clicked link
    this.classList.add("active");

    // Close mobile menu
    navMenu.classList.remove("open");

  });

});


// ===============================
// HEADER SHADOW ON SCROLL
// ===============================

window.addEventListener("scroll", function () {

  const header = document.querySelector(".header");

  if (window.scrollY > 10) {

    header.style.boxShadow =
      "0 8px 24px rgba(0, 0, 0, 0.10)";

  } else {

    header.style.boxShadow =
      "0 2px 12px rgba(0, 0, 0, 0.04)";

  }

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

  anchor.addEventListener("click", function (e) {

    const targetId = this.getAttribute("href");

    if (targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});


// =================================
// STATS COUNTER ANIMATION
// =================================

const statNumbers = document.querySelectorAll(".stat-item h3");

const counterObserver = new IntersectionObserver(
  function (entries, observer) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        const element = entry.target;

        const text = element.innerText;

        const target = parseInt(text);

        const suffix = text.replace(/[0-9]/g, "");

        let current = 0;

        const duration = 1200;

        const steps = 40;

        const increment = target / steps;

        const timer = setInterval(function () {

          current += increment;

          if (current >= target) {

            element.innerText =
              target + suffix;

            clearInterval(timer);

          } else {

            element.innerText =
              Math.floor(current) + suffix;

          }

        }, duration / steps);

        observer.unobserve(element);

      }

    });

  },
  {
    threshold: 0.4
  }
);

statNumbers.forEach(function (number) {
  counterObserver.observe(number);
});