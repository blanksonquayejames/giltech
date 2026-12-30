(function () {
  "use strict";

  if (localStorage.getItem("giltech.theme") === "dark") document.documentElement.classList.add("dark");

  document.querySelectorAll("[data-password-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var input = document.getElementById(button.dataset.passwordToggle);
      var showPassword = input.type === "password";
      input.type = showPassword ? "text" : "password";
      button.textContent = showPassword ? "Hide" : "Show";
      button.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    });
  });

  var form = document.querySelector(".auth-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var feedback = form.querySelector(".auth-feedback");
    if (!form.reportValidity()) return;
    if (document.body.dataset.authPage === "signup") {
      var password = form.elements.password.value;
      if (password !== form.elements.confirmPassword.value) {
        feedback.textContent = "The passwords do not match.";
        form.elements.confirmPassword.focus();
        return;
      }
      localStorage.setItem("giltech.demoUser", JSON.stringify({
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim()
      }));
      window.location.href = "dashboard.html";
      return;
    }
    localStorage.setItem("giltech.demoUser", JSON.stringify({
      name: form.elements.email.value.trim().split("@")[0],
      email: form.elements.email.value.trim()
    }));
    window.location.href = "dashboard.html";
  });
})();
