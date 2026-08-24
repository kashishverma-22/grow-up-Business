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

  form.addEventListener("submit", function (event) {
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
    document.getElementById("franchiseSuccess").classList.add("show");
    form.reset();
  });
});
