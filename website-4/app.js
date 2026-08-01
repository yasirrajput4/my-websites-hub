// DOM Elements with null checks
const navbar = document.getElementById("navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".navlink");
const scrollProgress = document.querySelector(".scroll-progress");
const scrollTopBtn = document.querySelector(".scroll-top");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");
const newsletterForm = document.getElementById("newsletter-form");

// Navigation Toggle with null check
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
  });
}

// Close mobile menu when clicking on links
document.querySelectorAll(".navlink a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navToggle && navLinks) {
      navToggle.classList.remove("active");
      navLinks.classList.remove("active");
    }
  });
});

// Scroll Progress Bar with null check
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = Math.min(scrollPercent, 100) + "%";

    // Navbar background on scroll
    if (navbar) {
      if (scrollTop > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    // Scroll to top button
    if (scrollTopBtn) {
      if (scrollTop > 500) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }
  });
}

// Scroll to Top with null check
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const href = this.getAttribute("href");
    if (href && href !== "#") {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

// Lightbox for Images with null checks
if (lightbox && lightboxImg) {
  document
    .querySelectorAll(
      ".image img, .three-image img, .left-parr-image img, .culture-image img"
    )
    .forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || "Enlarged image preview";
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    });

  // Close Lightbox
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

// Newsletter Form with validation and null check
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const submitBtn = newsletterForm.querySelector(".btn-submit");

    if (!emailInput || !submitBtn) return;

    const email = emailInput.value.trim();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      emailInput.focus();
      return;
    }

    // Add loading state
    submitBtn.classList.add("btn-loading");
    submitBtn.textContent = "Subscribing...";
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      submitBtn.classList.remove("btn-loading");
      submitBtn.textContent = "Subscribed!";
      submitBtn.disabled = false;
      newsletterForm.reset();

      setTimeout(() => {
        submitBtn.textContent = "Subscribe";
      }, 2000);
    }, 1500);
  });
}

// Intersection Observer for Animations with null check
if ("IntersectionObserver" in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document
    .querySelectorAll(
      ".image, .left-parr-image, .right-part-text, .culture-text, .culture-image, .feature"
    )
    .forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
      }
    });
}

// Keyboard Navigation with null check
if (lightbox) {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });
}

// Performance Optimization
window.addEventListener("load", () => {
  // Remove preload links after page load
  document.querySelectorAll('link[rel="preload"]').forEach((link) => {
    if (link) {
      link.remove();
    }
  });
});

// Error Handling for Images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function () {
    this.style.display = "none";
    console.warn("Failed to load image:", this.src);
  });

  // Add loading state
  img.addEventListener("load", function () {
    this.style.opacity = "1";
  });
});

// Accessibility Improvements
document.addEventListener("keydown", (e) => {
  // Skip navigation with Tab key
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-navigation");
  }
});

document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-navigation");
});

// Add focus styles for keyboard navigation
const style = document.createElement("style");
style.textContent = `
        .keyboard-navigation *:focus {
          outline: 2px solid #06b6d4 !important;
          outline-offset: 2px !important;
        }
        
        /* Improve focus visibility for buttons */
        button:focus,
        a:focus,
        input:focus {
          outline: 2px solid #06b6d4 !important;
          outline-offset: 2px !important;
        }
        
        /* Loading state for images */
        img {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        img[src] {
          opacity: 1;
        }
      `;
document.head.appendChild(style);

// Prevent form submission on Enter key for non-form elements
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    e.target.tagName !== "INPUT" &&
    e.target.tagName !== "TEXTAREA"
  ) {
    e.preventDefault();
  }
});

// Add ARIA labels for better accessibility
document
  .querySelectorAll(".btn-submit, .btn-secondary, .btn-primary")
  .forEach((btn) => {
    if (!btn.getAttribute("aria-label")) {
      btn.setAttribute("aria-label", btn.textContent.trim());
    }
  });
