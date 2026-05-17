/* ============================================
   NEWSPAPER PORTAL - SCRIPT.JS
   ============================================ */

(function () {
  "use strict";

  /* ── Page Loader ───────────────────────── */
  const loader = document.getElementById("page-loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("hidden"), 600);
    });
  }

  /* ── Dark Mode ─────────────────────────── */
  const toggleBtn = document.getElementById("dark-toggle");
  const body = document.body;
  const saved = localStorage.getItem("darkMode");

  if (saved === "true") body.classList.add("dark-mode");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      localStorage.setItem("darkMode", body.classList.contains("dark-mode"));
      toggleBtn.textContent = body.classList.contains("dark-mode") ? "☀" : "☾";
    });
    toggleBtn.textContent = body.classList.contains("dark-mode") ? "☀" : "☾";
  }

  /* ── Sticky Navbar Shrink ──────────────── */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Mobile Nav ────────────────────────── */
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileClose = document.getElementById("mobile-close");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => mobileNav.classList.add("open"));
  }
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener("click", () => mobileNav.classList.remove("open"));
  }
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => mobileNav.classList.remove("open"))
    );
  }

  /* ── Scroll-to-top ─────────────────────── */
  const scrollTopBtn = document.getElementById("scroll-top");
  if (scrollTopBtn) {
    window.addEventListener(
      "scroll",
      () => scrollTopBtn.classList.toggle("visible", window.scrollY > 400),
      { passive: true }
    );
    scrollTopBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* ── Scroll Progress Bar ───────────────── */
  const progressBar = document.getElementById("read-progress");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = ((window.scrollY / total) * 100).toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  /* ── Reveal on Scroll (Intersection Observer) ── */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && window.matchMedia("(min-width: 769px)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ── Ticker Duplicate ──────────────────── */
  const tickerInner = document.querySelector(".ticker-inner");
  if (tickerInner) {
    tickerInner.innerHTML += tickerInner.innerHTML; // seamless loop
  }

  /* ── Category Pills ────────────────────── */
  document.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", function () {
      document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      this.classList.add("active");
    });
  });

  /* ── Load More ─────────────────────────── */
  const loadMoreBtn = document.getElementById("load-more");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      const btn = this;
      btn.classList.add("loading");
      btn.disabled = true;
      setTimeout(() => {
        appendNewsItems();
        btn.classList.remove("loading");
        btn.disabled = false;
      }, 1200);
    });
  }

  function appendNewsItems() {
    const container = document.getElementById("news-list-container");
    if (!container) return;
    const items = [
      {
        img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80",
        cat: "Environment",
        title: "Global Climate Summit Reaches Historic Agreement on Carbon Emissions",
        excerpt: "World leaders gathered in Geneva have signed an unprecedented accord targeting net-zero emissions by 2040.",
        author: "Priya Sharma",
        date: "April 15, 2025",
      },
      {
        img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80",
        cat: "Sports",
        title: "National Team Qualifies for World Championships After Dramatic Final",
        excerpt: "A last-minute goal secured the team's place at the prestigious international tournament.",
        author: "Rahul Mehra",
        date: "April 14, 2025",
      },
      {
        img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&q=80",
        cat: "Technology",
        title: "Breakthrough in Quantum Computing Promises Faster Drug Discovery",
        excerpt: "Scientists at IIT Delhi have demonstrated a 1000-qubit processor capable of simulating complex molecular structures.",
        author: "Ananya Singh",
        date: "April 13, 2025",
      },
    ];

    items.forEach((item, i) => {
      const el = document.createElement("div");
      el.className = "news-list-item reveal";
      el.style.transitionDelay = `${i * 0.1}s`;
      el.innerHTML = `
        <div class="news-card-img-wrap" style="margin-bottom:0">
          <img src="${item.img}" alt="${item.title}" class="news-list-img" loading="lazy" />
        </div>
        <div>
          <div class="news-card-cat" style="position:relative;bottom:auto;left:auto;display:inline-block;margin-bottom:8px;font-size:.6rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;background:var(--black);color:var(--bg);padding:3px 8px;">${item.cat}</div>
          <div class="news-list-title">${item.title}</div>
          <div class="news-list-excerpt">${item.excerpt}</div>
          <div class="news-list-meta">
            <span>${item.author}</span>
            <span>${item.date}</span>
          </div>
        </div>`;
      container.appendChild(el);

      // Trigger reveal after DOM insert
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (window.matchMedia("(min-width: 769px)").matches) {
            el.classList.add("visible");
          }
        });
      });
    });
  }

  /* ── Page Transition Fade ──────────────── */
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto")
    )
      return;

    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.style.opacity = "0";
      document.body.style.transition = "opacity 0.25s ease";
      setTimeout(() => {
        window.location.href = href;
      }, 260);
    });
  });

  // Fade in on arrive
  document.body.style.opacity = "0";
  requestAnimationFrame(() => {
    document.body.style.transition = "opacity 0.4s ease";
    document.body.style.opacity = "1";
  });

  /* ── Image error fallback ──────────────── */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      this.src =
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=60";
    });
  });
})();
