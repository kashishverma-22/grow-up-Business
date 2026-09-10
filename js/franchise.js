document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("franchiseForm");
  if (!form) return;

  const fields = [
    ["franchiseName", "Please enter your name."],
    ["franchisePhone", "Please enter a valid 10-digit mobile number."],
    ["franchiseEmail", "Please enter a valid email address."],
    ["franchiseCity", "Please enter your city."],
    ["franchiseMessage", "Please tell us why you are interested."],
  ];

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    form.querySelectorAll(".form-error").forEach((item) => (item.textContent = ""));
    form.querySelectorAll(".form-field").forEach((item) => item.classList.remove("has-error"));
    let valid = true;

    fields.forEach(([id, message]) => {
      const input = document.getElementById(id);
      const value = input.value.trim();
      const isPhone = id === "franchisePhone";
      const isEmail = id === "franchiseEmail";
      if (!value || (isPhone && !/^[0-9]{10}$/.test(value)) || (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
        const field = input.closest(".form-field");
        field.classList.add("has-error");
        field.querySelector(".form-error").textContent = message;
        valid = false;
      }
    });
    if (!document.getElementById("franchiseConsent").checked) valid = false;

    document.getElementById("franchiseError").classList.toggle("show", !valid);
    document.getElementById("franchiseSuccess").classList.remove("show");
    if (!valid) return;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.innerHTML : "";
    const email = document.getElementById("franchiseEmail").value.trim();

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    }

    let replyTo = form.querySelector('input[name="_replyto"]');
    if (!replyTo) {
      replyTo = document.createElement("input");
      replyTo.type = "hidden";
      replyTo.name = "_replyto";
      form.appendChild(replyTo);
    }
    replyTo.value = email;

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

      document.getElementById("franchiseSuccess").classList.add("show");
      form.reset();
    } catch (error) {
      console.error("FormSubmit Error:", error);
      document.getElementById("franchiseError").querySelector("span").textContent =
        "Unable to send your enquiry. Please try again.";
      document.getElementById("franchiseError").classList.add("show");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });
});
