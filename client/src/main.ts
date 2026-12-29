const mobileMenu = document.querySelector<HTMLDetailsElement>(".menu");

mobileMenu?.querySelectorAll<HTMLAnchorElement>(".menu-panel a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
});

const year = document.querySelector<HTMLElement>("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
  );

  document.querySelectorAll<HTMLElement>(".animate-on-scroll").forEach((element) => {
    revealObserver.observe(element);
  });
}
