document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  const successMessage = document.getElementById("successMessage");

  const errorMessage = document.getElementById("errorMessage");

  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");

    const phone = document.getElementById("phone");

    const email = document.getElementById("email");

    const service = document.getElementById("service");

    const message = document.getElementById("message");

    const consent = document.getElementById("consent");

    /* Remove previous errors */

    document.querySelectorAll(".form-error").forEach(function (error) {
      error.textContent = "";
    });

    document.querySelectorAll(".form-field").forEach(function (field) {
      field.classList.remove("has-error");
    });

    /* NAME */

    if (name.value.trim() === "") {
      showError(name, "Please enter your name.");

      valid = false;
    }

    /* PHONE */

    const phoneValue = phone.value.trim();

    if (phoneValue === "" || !/^[0-9]{10}$/.test(phoneValue)) {
      showError(phone, "Please enter a valid 10-digit mobile number.");

      valid = false;
    }

    /* EMAIL */

    const emailValue = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "" || !emailPattern.test(emailValue)) {
      showError(email, "Please enter a valid email address.");

      valid = false;
    }

    /* SERVICE */

    if (service.value === "") {
      showError(service, "Please select a service.");

      valid = false;
    }

    /* MESSAGE */

    if (message.value.trim() === "") {
      showError(message, "Please enter your message.");

      valid = false;
    }

    /* CONSENT */

    if (!consent.checked) {
      valid = false;
    }

    /* RESULT */

    if (!valid) {
      errorMessage.classList.add("show");

      successMessage.classList.remove("show");

      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.innerHTML : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    }

    form.querySelector('input[name="_replyto"]').value = emailValue;
    form.querySelector('input[name="page_url"]').value = window.location.href;

    try {
      const response = await fetch("https://formsubmit.co/ajax/growupwithrohitdhiman@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Unable to send the enquiry.");
      }

      successMessage.classList.add("show");
      errorMessage.classList.remove("show");
      form.reset();
    } catch (error) {
      console.error("FormSubmit Error:", error);
      errorMessage.querySelector("span").textContent =
        "Unable to send your enquiry. Please try again.";
      errorMessage.classList.add("show");
      successMessage.classList.remove("show");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });

  /* =================================================
               SHOW ERROR
            ================================================== */

  function showError(input, message) {
    const field = input.closest(".form-field");

    if (!field) return;

    field.classList.add("has-error");

    const error = field.querySelector(".form-error");

    if (error) {
      error.textContent = message;
    }
  }
});
