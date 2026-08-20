/* =========================================================
   GROW UP WITH RD
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================================
       MOBILE NAVBAR
    ====================================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function (e) {
      e.preventDefault();

      navMenu.classList.toggle("active");

      const icon = menuToggle.querySelector("i");

      if (navMenu.classList.contains("active")) {
        if (icon) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        }
      } else {
        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    });
  }

  /* =====================================================
       SERVICES DROPDOWN
    ====================================================== */

  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(function (dropdown) {
    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (!toggle) return;

    toggle.addEventListener("click", function (e) {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        e.stopPropagation();

        dropdown.classList.toggle("active");
      }
    });
  });

  /* =====================================================
       CLOSE MOBILE MENU AFTER NORMAL LINK CLICK
    ====================================================== */

  const normalLinks = document.querySelectorAll(
    ".nav-list > li:not(.dropdown) .nav-link",
  );

  normalLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 992) {
        if (navMenu) {
          navMenu.classList.remove("active");
        }

        if (menuToggle) {
          const icon = menuToggle.querySelector("i");

          if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
          }
        }
      }
    });
  });

  /* =====================================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ====================================================== */

  document.addEventListener("click", function (e) {
    if (!navMenu || !menuToggle) return;

    const clickedInsideMenu = navMenu.contains(e.target);
    const clickedToggle = menuToggle.contains(e.target);

    if (window.innerWidth <= 992 && !clickedInsideMenu && !clickedToggle) {
      navMenu.classList.remove("active");

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    }
  });

  /* =====================================================
       RESET MOBILE MENU WHEN RESIZING
    ====================================================== */

  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      if (navMenu) {
        navMenu.classList.remove("active");
      }

      dropdowns.forEach(function (dropdown) {
        dropdown.classList.remove("active");
      });

      if (menuToggle) {
        const icon = menuToggle.querySelector("i");

        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    }
  });
});
