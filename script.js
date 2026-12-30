// Set this to your Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxxx").
// Leave empty to keep the contact form disabled until configured.
const FORM_ENDPOINT = "https://formspree.io/f/moqlndod";

const DEBUG_STORAGE_KEY = "debug-mode";

const debugToggle = document.querySelector(".debug-toggle");
if (debugToggle) {
  const readDebugMode = () => {
    try {
      return localStorage.getItem(DEBUG_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  };

  const applyDebugMode = (enabled) => {
    debugToggle.checked = enabled;
    document.body.classList.toggle("debug", enabled);
  };

  applyDebugMode(readDebugMode());

  debugToggle.addEventListener("change", () => {
    applyDebugMode(debugToggle.checked);
    try {
      localStorage.setItem(DEBUG_STORAGE_KEY, String(debugToggle.checked));
    } catch {
      // Storage may be unavailable (e.g. private browsing); toggle still works for this page.
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === DEBUG_STORAGE_KEY) {
      applyDebugMode(event.newValue === "true");
    }
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = document.querySelector("#contact-status");

  const { email, message } = contactForm.elements;
  const submitButton = contactForm.querySelector("button[type=submit]");
  const emailError = document.querySelector("#email-error");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let sending = false;

  const isEmailValid = () => emailPattern.test(email.value.trim());
  const canSend = () => isEmailValid() && message.value.trim() !== "";

  const updateSubmitButton = () => {
    submitButton.disabled = sending || !canSend();
    if (!email.value || isEmailValid()) {
      emailError.hidden = true;
    }
  };

  contactForm.addEventListener("input", updateSubmitButton);
  // Complain only after leaving the field, not while still typing.
  email.addEventListener("blur", () => {
    emailError.hidden = !email.value || isEmailValid();
  });
  updateSubmitButton();

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!FORM_ENDPOINT) {
      status.textContent = "Contact form is not configured yet. Reach me on GitHub or LinkedIn instead.";
      return;
    }

    if (sending || !canSend()) {
      return;
    }

    // Added to the form by the reCAPTCHA widget; empty until the box is ticked.
    const token = contactForm.elements["g-recaptcha-response"]?.value;
    if (!token) {
      status.textContent = "Please complete the reCAPTCHA checkbox.";
      return;
    }

    sending = true;
    updateSubmitButton();
    status.textContent = "Submitting...";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: JSON.stringify({
          email: contactForm.elements.email.value,
          message: contactForm.elements.message.value,
          "g-recaptcha-response": token,
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Unknown error from form endpoint");
      }

      contactForm.reset();
      status.textContent = "Submission succeeded!";
    } catch (error) {
      status.textContent = `${error.name}: ${error.message}`;
    } finally {
      // Tokens are single-use, so clear the box after success or failure.
      window.grecaptcha?.reset();
      sending = false;
      updateSubmitButton();
    }
  });
}
