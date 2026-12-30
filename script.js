document.addEventListener("DOMContentLoaded", () => {
  // 1. Project Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        if (filter === "all" || tags.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 2. Media Switcher inside Project Cards
  document.querySelectorAll(".project-media").forEach((panel) => {
    const imgEl = panel.querySelector(".media-stage img");
    const capEl = panel.querySelector(".media-caption-text");
    const tabs = panel.querySelectorAll(".media-tab");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        imgEl.src = tab.dataset.src;
        imgEl.alt = tab.dataset.caption;
        if (capEl) capEl.textContent = tab.dataset.caption;
      });
    });
  });

  // 3. Lightbox Modal for Diagrams, Screenshots & Milestone Photos
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const lbClose = document.getElementById("lightbox-close");

  const openLightbox = (src, caption) => {
    lbImg.src = src;
    lbImg.alt = caption || "";
    lbCap.textContent = caption || "";
    lightbox.classList.add("open");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
  };

  document.querySelectorAll("[data-zoomable]").forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (!img) return;
      const customCap = el.dataset.caption || img.alt;
      openLightbox(img.src, customCap);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});
