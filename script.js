document.addEventListener("DOMContentLoaded", () => {
  const themeButton = document.getElementById("themeToggle");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      themeButton.textContent = document.body.classList.contains("dark") ? "☀ Light mode" : "☾ Dark mode";
    });
  }

  const search = document.getElementById("siteSearch");
  if (search) {
    search.addEventListener("input", () => {
      const term = search.value.toLowerCase().trim();
      document.querySelectorAll("[data-search-item]").forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(term);
      });
    });
  }

  const form = document.getElementById("feedbackForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("visitorName").value.trim();
      const email = document.getElementById("visitorEmail").value.trim();
      const message = document.getElementById("visitorMessage").value.trim();
      const output = document.getElementById("formMessage");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        output.textContent = "Please fill in all fields.";
        output.className = "notice";
      } else if (!emailPattern.test(email)) {
        output.textContent = "Please enter a valid email address.";
        output.className = "notice";
      } else {
        output.textContent = "Thank you, " + name + ". Your feedback has been validated (demo only).";
        output.className = "notice";
        form.reset();
      }
    });
  }

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
});
