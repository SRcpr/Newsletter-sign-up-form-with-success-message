document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("email");
  const signupCard = document.getElementById("signupCard");
  const successCard = document.getElementById("successCard");
  const submittedEmail = document.getElementById("submittedEmail");
  const dismissBtn = document.getElementById("dismissBtn");

  // Simple Email Regex validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Form Submit Handler
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailValue = emailInput.value.trim();

    if (validateEmail(emailValue)) {
      // If validation passes (desktop-success.jpg)
      form.classList.remove("form-error");
      submittedEmail.textContent = emailValue;
      signupCard.classList.add("hidden");
      successCard.classList.remove("hidden");
    } else {
      // If validation fails (error-states.jpg)
      form.classList.add("form-error");
    }
  });

  // Clear error state dynamically while user types
  emailInput.addEventListener("input", () => {
    if (form.classList.contains("form-error")) {
      form.classList.remove("form-error");
    }
  });

  // Dismiss Button Handler (Returns to original form state)
  dismissBtn.addEventListener("click", () => {
    successCard.classList.add("hidden");
    signupCard.classList.remove("hidden");
    form.reset();
  });
});
