function handleFormSubmit(event) {
  event.preventDefault();

  // Get form data
  const formData = new FormData(event.target);
  const fullname = formData.get("fullname");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const subject = formData.get("subject");
  const message = formData.get("message");

  // Check if all fields are filled
  if (fullname && email && phone && subject && message) {
    // Show popup
    showPopup();

    // Reset form
    event.target.reset();
  }
}

function showPopup() {
  const popup = document.getElementById("popup-overlay");
  popup.classList.add("show");
}

function closePopup() {
  const popup = document.getElementById("popup-overlay");
  popup.classList.remove("show");
}

// Close popup when clicking outside
document
  .getElementById("popup-overlay")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closePopup();
    }
  });

// Close popup with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closePopup();
  }
});

// --- Mobile Menu Toggle ---
const mobileToggle = document.querySelector(".mobile-menu-toggle");
const navLinks = document.querySelector(".navlink");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    mobileToggle.classList.toggle("active");
  });
  // Close menu when a nav link is clicked (on mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 992) {
        navLinks.classList.remove("active");
        mobileToggle.classList.remove("active");
      }
    });
  });
}
