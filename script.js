// for hamburger menu

document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");
  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });
});
// Smooth scroll for navbar links
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");
  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });

  // Smooth scroll for navbar and footer links
  const navLinks = document.querySelectorAll(
    ".navbar-center a, .contact-btn, .footer-links a"
  );
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const section = document.querySelector(href);
        if (section) {
          e.preventDefault();
          section.scrollIntoView({ behavior: "smooth" });
          menu.classList.remove("active");
        }
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");
  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });

  // Smooth scroll for navbar and footer links
  const navLinks = document.querySelectorAll(
    ".navbar-center a, .footer-links a"
  );
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const section = document.querySelector(href);
        if (section) {
          e.preventDefault();
          section.scrollIntoView({ behavior: "smooth" });
          menu.classList.remove("active");
        }
      }
    });
  });

  // Smooth scroll for Contact button in header
  const contactBtn = document.querySelector(".contact-btn");
  if (contactBtn) {
    contactBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const formSection = document.getElementById("rental-form-section");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
        menu.classList.remove("active");
      }
    });
  }

  // Smooth scroll for Book Now button in hero section
  const bookNowBtn = document.querySelector(".btn");
  if (bookNowBtn) {
    bookNowBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const formSection = document.getElementById("rental-form-section");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
        menu.classList.remove("active");
      }
    });
  }
});

// Smooth scroll for all Rent Now buttons in popular cars
const rentNowBtns = document.querySelectorAll(".popular-cars-box button");
rentNowBtns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    const formSection = document.getElementById("rental-form-section");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
      menu.classList.remove("active");
    }
  });
});
