const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const form = document.querySelector(".contact-form");
const formStatus = document.getElementById("formStatus");
const revealItems = document.querySelectorAll(".reveal");
const introLoader = document.getElementById("introLoader");

const finishIntro = () => {
  document.body.classList.remove("intro-active");
  document.body.classList.add("intro-complete");

  if (introLoader) {
    window.setTimeout(() => {
      introLoader.remove();
    }, 800);
  }
};

if (document.body.classList.contains("intro-active")) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const introDelay = prefersReducedMotion ? 150 : 1800;
  window.setTimeout(finishIntro, introDelay);
}

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
});

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const toggleScrollButton = () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
};

if (scrollTopBtn) {
  window.addEventListener("scroll", toggleScrollButton);
  toggleScrollButton();

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

if (form && formStatus) {
  form.addEventListener("submit", () => {
    formStatus.textContent = "Sending your message...";
  });
}
