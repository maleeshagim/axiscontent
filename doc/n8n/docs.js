/* AXIS EDITION — n8n documentation page */

const CONFIG = {
  whatsappNumber: "94703321095", // 070 332 1095 in international format
};

document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // WhatsApp links with a pre-filled message
  $$("[data-wa]").forEach((a) => {
    a.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(a.dataset.wa)}`;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Contents panel toggle (small screens)
  const toc = $("#doc-toc");
  const tocBtn = $("#toc-btn");
  const setToc = (open) => {
    if (!toc || !tocBtn) return;
    toc.classList.toggle("is-open", open);
    tocBtn.setAttribute("aria-expanded", String(open));
  };
  tocBtn?.addEventListener("click", () => setToc(!toc.classList.contains("is-open")));
  $$("a", toc || document.createElement("div")).forEach((a) => a.addEventListener("click", () => setToc(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setToc(false);
  });
  document.addEventListener("click", (e) => {
    if (toc?.classList.contains("is-open") && !toc.contains(e.target) && !tocBtn.contains(e.target)) setToc(false);
  });

  // Highlight the section being read
  const links = $$(".doc-toc a");
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => a.classList.remove("is-active"));
          byId.get(e.target.id)?.classList.add("is-active");
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    byId.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
  }

  // At the very bottom, the last section can't reach the top of the screen: highlight it anyway
  window.addEventListener(
    "scroll",
    () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && links.length) {
        links.forEach((a) => a.classList.remove("is-active"));
        links[links.length - 1].classList.add("is-active");
      }
    },
    { passive: true }
  );

  // Hide the floating WhatsApp button while the footer is visible
  const fab = $(".fab");
  const footer = $(".footer");
  if (fab && footer && "IntersectionObserver" in window) {
    new IntersectionObserver((e) => fab.classList.toggle("is-hidden", e[0].isIntersecting)).observe(footer);
  }
});
