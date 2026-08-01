// Footer year
document.querySelectorAll("#year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Light/dark theme toggle — CSS variables do the work, this just flips
// the data-theme attribute and remembers the choice.
const themeToggle = document.getElementById("theme-toggle");

function applyThemeLabel(isDark) {
  if (!themeToggle) return;
  const label = themeToggle.querySelector(".theme-label");
  const icon = themeToggle.querySelector(".theme-icon");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  if (label) label.textContent = isDark ? "Light" : "Dark";
  if (icon) icon.textContent = isDark ? "\u2600" : "\u263D"; // sun / moon
}

if (themeToggle) {
  const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
  applyThemeLabel(isDarkNow);

  themeToggle.addEventListener("click", () => {
    const nowDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (nowDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      applyThemeLabel(false);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      applyThemeLabel(true);
    }
  });
}

// Mobile nav toggle — keeps aria-expanded in sync for screen readers
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.textContent = isOpen ? "Close" : "Menu";
  });
}

// Accessible contact form validation
const form = document.getElementById("contact-form");

if (form) {
  const status = document.getElementById("form-status");

  const fields = [
    { id: "name", validate: (v) => v.trim().length > 0 },
    {
      id: "email",
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    },
    { id: "message", validate: (v) => v.trim().length > 0 },
  ];

  function setFieldError(id, hasError) {
    const input = document.getElementById(id);
    const wrapper = input.closest(".field");
    wrapper.classList.toggle("has-error", hasError);
    input.setAttribute("aria-invalid", String(hasError));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;
    let allValid = true;

    fields.forEach(({ id, validate }) => {
      const input = document.getElementById(id);
      const valid = validate(input.value);
      setFieldError(id, !valid);
      if (!valid) {
        allValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!allValid) {
      status.textContent =
        "There's a problem with the form — please check the highlighted fields.";
      status.className = "status-error";
      firstInvalid.focus();
      return;
    }

    // No backend wired up yet — confirm receipt locally and reset.
    status.textContent = "Thanks — your message is ready to send. Wire this form up to your backend or a service like Formspree to deliver it.";
    status.className = "status-success";
    form.reset();
    fields.forEach(({ id }) => setFieldError(id, false));
  });
}
