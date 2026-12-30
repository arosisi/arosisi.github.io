// Set this to your Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxxx").
// Leave empty to keep the contact form disabled until configured.
const FORM_ENDPOINT = "";

const debugToggle = document.querySelector(".debug-toggle");
if (debugToggle) {
  const onDebugToggle = () => {
    document.body.classList.toggle("debug", debugToggle.checked);
  };
  debugToggle.addEventListener("change", onDebugToggle);
  onDebugToggle();
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = document.querySelector("#contact-status");

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!FORM_ENDPOINT) {
      status.textContent = "Contact form is not configured yet. Reach me on GitHub or LinkedIn instead.";
      return;
    }

    const submitButton = contactForm.querySelector("button[type=submit]");
    submitButton.disabled = true;
    status.textContent = "Submitting...";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: JSON.stringify({
          email: contactForm.elements.email.value,
          message: contactForm.elements.message.value,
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
      submitButton.disabled = false;
    }
  });
}
