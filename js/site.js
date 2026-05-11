(function () {
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  var form = document.getElementById("signin-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("signin-email");
      var raw = email && email.value ? email.value.trim() : "";
      if (raw) {
        try {
          localStorage.setItem("dmsk_guest_email", raw);
        } catch (err) {}
      }
      var msg = document.getElementById("signin-message");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "You’re in. Redirecting to your rewards…";
      }
      setTimeout(function () {
        window.location.href = "rewards.html";
      }, 650);
    });
  }
})();
