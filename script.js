(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const printButton = document.querySelector(".print-button");
  const navLinks = document.querySelector(".nav-links");
  const toast = document.querySelector("#toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === "dark";
    if (themeButton) {
      themeButton.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
      themeButton.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? "#0b1220" : "#ffffff";
  }

  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("prem-portfolio-theme");
  } catch (error) {
    console.warn("Theme preference could not be loaded.", error);
  }
  setTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      try {
        localStorage.setItem("prem-portfolio-theme", nextTheme);
      } catch (error) {
        console.warn("Theme preference could not be saved.", error);
      }
    });
  }

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-bars" : "fa-xmark"}" aria-hidden="true"></i>`;
      navLinks.classList.toggle("open", !isOpen);
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      }
    });
  }

  function setupFilter(buttonSelector, itemSelector, dataKey) {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset[dataKey];
        buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        items.forEach((item) => {
          item.hidden = filter !== "all" && item.dataset[dataKey.replace("Filter", "Category")] !== filter;
        });
      });
    });
  }

  setupFilter(".skills-filter .filter-button", ".skill-card", "skillFilter");
  setupFilter(".cert-filters .filter-button", ".cert-card", "certFilter");

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const githubLink = document.querySelector("#github-link");
  if (githubLink) {
    githubLink.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("GitHub profile link will be added soon.");
    });
  }

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const email = form.elements.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.elements.email.setCustomValidity("Enter a valid email address.");
        form.elements.email.reportValidity();
        form.elements.email.setCustomValidity("");
        return;
      }
      showToast("Your message passed validation. Please use the email link to send it.");
      form.reset();
    });
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
  }
})();
