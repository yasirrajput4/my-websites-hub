// Smooth scrolling function
function smoothScroll(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// Animate clicks
function animateClick(element) {
  element.style.transform = "scale(0.95)";
  setTimeout(() => {
    element.style.transform = "";
  }, 150);
}

// Create notification function
function createNotification(message, type = "info") {
  const colors = {
    info: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    success: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  };

  const icons = {
    info: "fas fa-info-circle",
    success: "fas fa-check-circle",
  };

  const notification = document.createElement("div");
  notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: ${colors[type]};
          color: white;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
          z-index: 10000;
          animation: slideIn 0.3s ease-out;
          max-width: 300px;
        `;
  notification.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="${icons[type]}"></i>
            <span>${message}</span>
          </div>
        `;

  // Add keyframes for slideIn animation if not already present
  if (!document.querySelector("#notification-styles")) {
    const style = document.createElement("style");
    style.id = "notification-styles";
    style.textContent = `
            @keyframes slideIn {
              from { transform: translateX(100%); opacity: 0; }
              to { transform: translateX(0); opacity: 1; }
            }
          `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  setTimeout(
    () => {
      notification.style.animation = "slideIn 0.3s ease-out reverse";
      setTimeout(() => notification.remove(), 300);
    },
    type === "success" ? 4000 : 3000
  );
}

// Handle learn more clicks
function handleLearnMore(service) {
  createNotification(`${service} details coming soon! 🚀`, "info");
}

// Handle contact form submission
function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const btnText = submitBtn.querySelector(".btn-text");
  const loading = submitBtn.querySelector(".loading");

  // Show loading state
  btnText.style.display = "none";
  loading.style.display = "inline-block";
  submitBtn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    createNotification(
      "Message sent successfully! We'll get back to you soon.",
      "success"
    );
    form.reset();

    // Reset button state
    btnText.style.display = "inline";
    loading.style.display = "none";
    submitBtn.disabled = false;
  }, 2000);
}

// Animate stats numbers
function animateStats() {
  const stats = document.querySelectorAll(".stat-number");

  stats.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      stat.textContent = Math.floor(current);
    }, 16);
  });
}

// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 100) {
      header.style.background = "rgba(15, 15, 35, 0.95)";
      header.style.borderBottom = "1px solid rgba(99, 102, 241, 0.3)";
    } else {
      header.style.background = "rgba(26, 27, 58, 0.95)";
      header.style.borderBottom = "1px solid var(--border)";
    }
  });

  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector(".hero-section");
    if (hero) {
      const rate = scrolled * -0.5;
      hero.style.transform = `translateY(${rate}px)`;
    }
  });

  // Intersection observer for animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = "slideUp 0.8s ease-out forwards";

          if (entry.target.classList.contains("stats-section")) {
            animateStats();
          }
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  // Observe service boxes and stats section
  const serviceBoxes = document.querySelectorAll(".service-box");
  const statsSection = document.querySelector(".stats-section");

  serviceBoxes.forEach((box, index) => {
    box.style.animationDelay = `${index * 0.2}s`;
    observer.observe(box);
  });

  if (statsSection) {
    observer.observe(statsSection);
  }

  // Typing effect for hero title
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }

    setTimeout(typeWriter, 500);
  }
});
