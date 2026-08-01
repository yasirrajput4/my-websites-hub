// Performance optimization: Use requestAnimationFrame for smooth animations
let ticking = false;

// Loading screen
window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  setTimeout(() => {
    loading.classList.add("hidden");
    setTimeout(() => {
      loading.style.display = "none";
    }, 500);
  }, 1000);
});

// Header scroll effect
const header = document.getElementById("header");
const scrollTop = document.getElementById("scrollTop");

function updateHeader() {
  const scrolled = window.pageYOffset > 50;
  header.classList.toggle("scrolled", scrolled);
  scrollTop.classList.toggle("visible", window.pageYOffset > 300);
  ticking = false;
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateHeader);
    ticking = true;
  }
}

window.addEventListener("scroll", requestTick);

// Mobile menu functionality
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");
const navOverlay = document.querySelector(".nav-overlay");
const body = document.body;
const mobileCloseBtn = document.querySelector(".mobile-close-btn");

function toggleMobileMenu() {
  const isActive = navLinks.classList.contains("active");

  navLinks.classList.toggle("active");
  mobileMenuBtn.classList.toggle("active");
  navOverlay.classList.toggle("active");

  // Update ARIA attributes
  mobileMenuBtn.setAttribute("aria-expanded", !isActive);

  // Prevent body scroll when menu is open
  body.style.overflow = !isActive ? "hidden" : "";

  // Update button icon
  const icon = mobileMenuBtn.querySelector("i");
  icon.className = !isActive ? "fas fa-times" : "fas fa-bars";
}

function closeMobileMenu() {
  navLinks.classList.remove("active");
  mobileMenuBtn.classList.remove("active");
  navOverlay.classList.remove("active");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
  body.style.overflow = "";

  const icon = mobileMenuBtn.querySelector("i");
  icon.className = "fas fa-bars";
}

mobileMenuBtn.addEventListener("click", toggleMobileMenu);
navOverlay.addEventListener("click", closeMobileMenu);
if (mobileCloseBtn) {
  mobileCloseBtn.addEventListener("click", closeMobileMenu);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const headerHeight = header.offsetHeight;
      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      closeMobileMenu();
    }
  });
});

// Scroll to top functionality
scrollTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Active navigation link highlighting
const sections = document.querySelectorAll("section[id]");
const navLinksArray = document.querySelectorAll(".nav-links a");

function updateActiveNavLink() {
  const scrollPosition = window.pageYOffset + header.offsetHeight + 50;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinksArray.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateActiveNavLink();
      ticking = false;
    });
    ticking = true;
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animated");

      // Animate skill bars when about section is visible
      if (entry.target.id === "about") {
        animateSkillBars();
      }
    }
  });
}, observerOptions);

document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  observer.observe(el);
});

// Skill bars animation
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width + "%";
    }, 200);
  });
}

// Typing animation
const typingText = document.getElementById("typingText");
const texts = [
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Problem Solver",
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const currentText = texts[textIndex];

  if (isDeleting) {
    typingText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typeSpeed = 500;
  }

  setTimeout(typeWriter, typeSpeed);
}

// Start typing animation after page load
setTimeout(typeWriter, 2000);

// Form handling with validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

// Form validation rules
const validationRules = {
  name: {
    required: true,
    minLength: 2,
    pattern: /^[a-zA-Z\s]+$/,
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  subject: {
    required: true,
    minLength: 5,
  },
  message: {
    required: true,
    minLength: 10,
  },
};

function validateField(field, rules) {
  const value = field.value.trim();
  const errorElement = document.getElementById(`${field.name}-error`);
  let isValid = true;
  let errorMessage = "";

  if (rules.required && !value) {
    isValid = false;
    errorMessage = "This field is required.";
  } else if (rules.minLength && value.length < rules.minLength) {
    isValid = false;
    errorMessage = `Minimum ${rules.minLength} characters required.`;
  } else if (rules.pattern && !rules.pattern.test(value)) {
    isValid = false;
    if (field.name === "email") {
      errorMessage = "Please enter a valid email address.";
    } else if (field.name === "name") {
      errorMessage = "Please enter a valid name (letters only).";
    }
  }

  // Update field styling and error message
  field.classList.toggle("error", !isValid);
  if (errorElement) {
    errorElement.textContent = errorMessage;
    errorElement.style.display = errorMessage ? "block" : "none";
  }

  return isValid;
}

function validateForm() {
  let isFormValid = true;

  Object.keys(validationRules).forEach((fieldName) => {
    const field = document.getElementById(fieldName);
    const rules = validationRules[fieldName];
    const isFieldValid = validateField(field, rules);

    if (!isFieldValid) {
      isFormValid = false;
    }
  });

  return isFormValid;
}

// Real-time validation
Object.keys(validationRules).forEach((fieldName) => {
  const field = document.getElementById(fieldName);
  field.addEventListener("blur", () => {
    validateField(field, validationRules[fieldName]);
  });

  field.addEventListener("input", () => {
    // Clear error state on input
    field.classList.remove("error");
    const errorElement = document.getElementById(`${fieldName}-error`);
    if (errorElement) {
      errorElement.style.display = "none";
    }
  });
});

function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
  formStatus.style.display = "block";

  setTimeout(() => {
    formStatus.style.display = "none";
  }, 5000);
}

function setSubmitButtonState(loading) {
  const buttonText = submitBtn.querySelector("span");
  const buttonIcon = submitBtn.querySelector("i");

  if (loading) {
    submitBtn.disabled = true;
    buttonText.textContent = "Sending...";
    buttonIcon.className = "fas fa-spinner fa-spin";
  } else {
    submitBtn.disabled = false;
    buttonText.textContent = "Send Message";
    buttonIcon.className = "fas fa-paper-plane";
  }
}

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validateForm()) {
    showFormStatus("Please fix the errors above.", "error");
    return;
  }

  setSubmitButtonState(true);

  // Simulate form submission (replace with actual API call)
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In a real implementation, you would send the form data to your server
    // const formData = new FormData(contactForm);
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   body: formData
    // });

    showFormStatus(
      "Thank you for your message! I will get back to you soon.",
      "success"
    );
    contactForm.reset();
  } catch (error) {
    console.error("Form submission error:", error);
    showFormStatus(
      "Sorry, there was an error sending your message. Please try again.",
      "error"
    );
  } finally {
    setSubmitButtonState(false);
  }
});

// Keyboard navigation improvements
document.addEventListener("keydown", (e) => {
  // Close mobile menu with Escape key
  if (e.key === "Escape" && navLinks.classList.contains("active")) {
    closeMobileMenu();
  }

  // Focus management for mobile menu
  if (e.key === "Tab" && navLinks.classList.contains("active")) {
    const focusableElements = navLinks.querySelectorAll("a");
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  }
});

// Preload images for better performance
function preloadImages() {
  const imageUrls = [
    "https://images.unsplash.com/photo-1731484635080-02d822253903?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDgwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
  ];

  imageUrls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
}

// Initialize preloading
preloadImages();

// Add error handling for images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function () {
    this.src =
      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f1f5f9"/><text x="200" y="150" text-anchor="middle" fill="%2364748b" font-family="Arial, sans-serif" font-size="16">Image not available</text></svg>';
    this.alt = "Image not available";
  });
});

// Performance monitoring
if ("performance" in window) {
  window.addEventListener("load", () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        "Page load time:",
        perfData.loadEventEnd - perfData.loadEventStart,
        "ms"
      );
    }, 0);
  });
}

// Service Worker registration for PWA capabilities (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // Uncomment to register service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(registration => console.log('SW registered'))
    //   .catch(error => console.log('SW registration failed'));
  });
}

// Add CSS custom properties for dynamic theming
function updateTheme(isDark = false) {
  const root = document.documentElement;

  if (isDark) {
    root.style.setProperty("--primary", "#818cf8");
    root.style.setProperty("--dark", "#111827");
    root.style.setProperty("--light", "#1f2937");
    root.style.setProperty("--text", "#f9fafb");
    root.style.setProperty("--text-light", "#d1d5db");
  } else {
    // Reset to default light theme
    root.style.removeProperty("--primary");
    root.style.removeProperty("--dark");
    root.style.removeProperty("--light");
    root.style.removeProperty("--text");
    root.style.removeProperty("--text-light");
  }
}

// Detect user's preferred color scheme
if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  // User prefers dark mode - you can uncomment to enable
  // updateTheme(true);
}

// Listen for changes in color scheme preference
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (e) => {
    // updateTheme(e.matches);
  });

// Add focus visible polyfill for better keyboard navigation
function addFocusVisiblePolyfill() {
  let hadKeyboardEvent = true;
  const keyboardThrottleTimeout = 100;
  let keyboardThrottleTimeoutID = 0;

  function onPointerDown() {
    hadKeyboardEvent = false;
  }

  function onKeyDown(e) {
    if (e.metaKey || e.altKey || e.ctrlKey) {
      return;
    }
    hadKeyboardEvent = true;
  }

  function onFocus(e) {
    if (hadKeyboardEvent || e.target.matches(":focus-visible")) {
      e.target.classList.add("focus-visible");
    }
  }

  function onBlur(e) {
    e.target.classList.remove("focus-visible");
  }

  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("mousedown", onPointerDown, true);
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("touchstart", onPointerDown, true);
  document.addEventListener("focus", onFocus, true);
  document.addEventListener("blur", onBlur, true);
}

// Initialize focus visible polyfill
addFocusVisiblePolyfill();

// Add smooth reveal animation for elements
function revealElements() {
  const reveals = document.querySelectorAll(
    ".animate-on-scroll:not(.animated)"
  );

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("animated");
    }
  });
}

// Throttled scroll event for reveal animations
let revealTicking = false;

function requestRevealTick() {
  if (!revealTicking) {
    requestAnimationFrame(() => {
      revealElements();
      revealTicking = false;
    });
    revealTicking = true;
  }
}

window.addEventListener("scroll", requestRevealTick);

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  revealElements();
  updateActiveNavLink();
});

// Add error boundary for JavaScript errors
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error);
  // In production, you might want to send this to an error tracking service
});

window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled promise rejection:", e.reason);
  // In production, you might want to send this to an error tracking service
});

// Add performance optimization for scroll events
let scrollTimer = null;

window.addEventListener(
  "scroll",
  () => {
    if (scrollTimer !== null) {
      clearTimeout(scrollTimer);
    }

    scrollTimer = setTimeout(() => {
      // Scroll ended - perform any cleanup if needed
      scrollTimer = null;
    }, 150);
  },
  { passive: true }
);

// Add touch gesture support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    touchStartY = e.changedTouches[0].screenY;
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleGesture();
  },
  { passive: true }
);

function handleGesture() {
  const swipeThreshold = 50;
  const diff = touchStartY - touchEndY;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe up - could trigger scroll to next section
    } else {
      // Swipe down - could trigger scroll to previous section
    }
  }
}

console.log("🚀 Portfolio website loaded successfully!");
