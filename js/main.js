(function () {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const burger = document.querySelector("[data-burger]");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const year = document.querySelector("[data-year]");

  if (year) year.textContent = String(new Date().getFullYear());

  // Sticky header style on scroll
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active nav item by pathname
  const setActiveNav = () => {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    navLinks.forEach((a) => {
      const href = (a.getAttribute("href") || "").split("/").pop()?.toLowerCase();
      a.classList.toggle("is-active", href === path);
    });
  };
  setActiveNav();

  // Burger menu
  const closeMenu = () => {
    const navWrap = burger?.closest(".nav");
    if (!navWrap) return;
    navWrap.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  };

  const openMenu = () => {
    const navWrap = burger?.closest(".nav");
    if (!navWrap) return;
    navWrap.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  };

  if (burger) {
    burger.addEventListener("click", () => {
      const navWrap = burger.closest(".nav");
      const isOpen = navWrap?.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });
  }

  // Close menu on link click (mobile)
  navLinks.forEach((a) => {
    a.addEventListener("click", () => closeMenu());
  });

  // Close menu on outside click
  document.addEventListener("click", (e) => {
    const navWrap = burger?.closest(".nav");
    if (!navWrap || !navWrap.classList.contains("is-open")) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest(".nav")) return;
    closeMenu();
  });

  // Esc closes menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Smooth scroll for anchors (with sticky offset)
  const scrollLinks = document.querySelectorAll('a[href^="#"], [data-scroll]');
  scrollLinks.forEach((el) => {
    el.addEventListener("click", (e) => {
      const a = e.currentTarget;
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  // Scroll reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Button glow follow mouse (only for glow buttons)
  const glowButtons = document.querySelectorAll(".btn--glow");
  glowButtons.forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 100;
      btn.style.setProperty("--mx", `${mx}%`);
    });
  });

  // Subtle parallax on hero mockup
  const parallax = document.querySelector("[data-parallax]");
  if (parallax && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const onMove = (e) => {
      const r = parallax.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      parallax.style.transform = `translate3d(0,0,0) rotateX(${(-dy * 4).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg)`;
    };
    const reset = () => (parallax.style.transform = "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", reset, { passive: true });
  }

  // Prevent background scroll when menu open
  const style = document.createElement("style");
  style.textContent = `.no-scroll{overflow:hidden}`;
  document.head.appendChild(style);
})();