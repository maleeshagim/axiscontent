const CONFIG = {
  whatsappNumber: "94703321095", // 070 332 1095 in international format (Sri Lanka +94, leading 0 dropped)
  facebookUrl: "https://www.facebook.com/profile.php?id=61597230651553",
  brandEmail: "support@axisedition.com",
};

const N8N_STACK_LABEL = "Ready-to-Use n8n + Ubuntu LTS + PostgreSQL 16 + Auto-SSL";

document.addEventListener("DOMContentLoaded", () => {
  const buildWhatsAppUrl = (message) => {
    const sanitizedNumber = String(CONFIG.whatsappNumber).replace(/[^\d]/g, "");
    return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
  };

  // 1. Verify brand logo fallback if image is missing or failed before JS loaded
  document.querySelectorAll(".brand-logo__img").forEach((img) => {
    const showFallback = () => {
      img.hidden = true;
      if (img.nextElementSibling) {
        img.nextElementSibling.hidden = false;
      }
    };
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    } else {
      img.addEventListener("error", showFallback);
    }
  });

  // 2. Hydrate contact & social links from CONFIG
  document.querySelectorAll("[data-wa-link]").forEach((link) => {
    const message =
      link.getAttribute("data-wa-message") ||
      "Hi AXIS EDITION, I'd like to inquire about your Dedicated n8n Cloud VPS.";
    link.setAttribute("href", buildWhatsAppUrl(message));
  });

  document.querySelectorAll("[data-facebook-link]").forEach((link) => {
    link.setAttribute("href", CONFIG.facebookUrl);
  });

  document.querySelectorAll("[data-email-link]").forEach((link) => {
    link.setAttribute("href", `mailto:${CONFIG.brandEmail}`);
  });

  document.querySelectorAll("[data-email-label]").forEach((el) => {
    el.textContent = CONFIG.brandEmail;
  });

  // 3. Light / Dark Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  const metaThemeColor = document.getElementById("meta-theme-color");

  const applyTheme = (theme) => {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(normalized === "dark"));
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", normalized === "dark" ? "#141414" : "#FFFFFF");
    }
    try {
      localStorage.setItem("axis_theme", normalized);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("axis_theme") || "dark";
  } catch {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 4. Sync Repeated Shared Labels (index.html as single source of truth)
  const syncSharedLabels = () => {
    const seenText = new Map();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (!seenText.has(key)) {
        seenText.set(key, el.textContent.replace(/\s+/g, " ").trim());
      } else {
        el.textContent = seenText.get(key);
      }
    });

    const seenHtml = new Map();
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      if (!seenHtml.has(key)) {
        seenHtml.set(key, el.innerHTML.replace(/\s+/g, " ").trim());
      } else {
        el.innerHTML = seenHtml.get(key);
      }
    });
  };
  syncSharedLabels();

  // 5. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  };

  const openMobileMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "true");
    mobileDrawer.hidden = false;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && !mobileDrawer.hidden) {
        closeMobileMenu();
      }
    });
  }

  // 6. Smooth Scrolling for internal anchor links
  const header = document.querySelector(".site-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop =
        targetId === "#top"
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  });

  // 7. WhatsApp Order Buttons (Dedicated n8n VPS)
  document.querySelectorAll(".order-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan || "n8n VPS Plan";
      const price = btn.dataset.price || "";

      const message = [
        "Hi AXIS EDITION, I would like to order a Dedicated n8n Cloud VPS:",
        `• Plan: ${plan} (${price})`,
        `• Stack: ${N8N_STACK_LABEL}`,
        "• Region: Europe (EU) | Unlimited Network Traffic (In & Out)",
        "Please share NIC verification and LKR payment details.",
      ].join("\n");

      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  });

  // 7B. Connected 4-Step Pipeline (How It Works)
  const initHowItWorksPipeline = () => {
    const pills = document.querySelectorAll("[data-v2-plan]");
    const orderBtn = document.getElementById("v2-order-btn");
    const testBtn = document.getElementById("v2-test-btn");
    const statusEl = document.getElementById("v2-wf-status");

    if (pills.length === 0 && !testBtn) return;

    let plan = "3-Month Plan";
    let price = "Rs. 9,990";
    let t1;
    let t2;

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("is-selected"));
        pill.classList.add("is-selected");
        plan = pill.dataset.v2Plan || "3-Month Plan";
        price = pill.dataset.v2Price || "Rs. 9,990";
        if (orderBtn) {
          orderBtn.textContent = `Order for ${price}`;
        }
      });
    });

    if (orderBtn) {
      orderBtn.addEventListener("click", () => {
        const msg = `Hi AXIS EDITION, I would like to order the ${plan} (${price}) Dedicated EU n8n VPS.`;
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    }

    if (testBtn && statusEl) {
      testBtn.addEventListener("click", () => {
        clearTimeout(t1);
        clearTimeout(t2);
        statusEl.classList.remove("is-live");
        statusEl.textContent = "Webhook triggered -> AI Agent...";
        t1 = setTimeout(() => {
          statusEl.textContent = "Sending WhatsApp reply...";
        }, 420);
        t2 = setTimeout(() => {
          statusEl.classList.add("is-live");
          statusEl.textContent = "Execution complete in 420ms";
        }, 900);
      });
    }
  };

  initHowItWorksPipeline();

  // 8. FAQ Accordion (smooth expand/collapse)
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  const closeFaqItem = (trigger, panel) => {
    const item = trigger.closest(".faq-item");
    trigger.setAttribute("aria-expanded", "false");
    if (item) item.classList.remove("is-open");

    if (prefersReducedMotion) {
      panel.hidden = true;
      return;
    }

    panel.style.maxHeight = `${panel.scrollHeight}px`;
    panel.style.overflow = "hidden";
    panel.style.transition = "max-height 240ms ease, opacity 200ms ease";
    void panel.offsetHeight;

    requestAnimationFrame(() => {
      panel.style.maxHeight = "0px";
      panel.style.opacity = "0";
    });

    const onEnd = (e) => {
      if (e.propertyName !== "max-height") return;
      panel.removeEventListener("transitionend", onEnd);
      if (trigger.getAttribute("aria-expanded") !== "false") return;
      panel.hidden = true;
      panel.style.removeProperty("max-height");
      panel.style.removeProperty("opacity");
      panel.style.removeProperty("overflow");
      panel.style.removeProperty("transition");
    };
    panel.addEventListener("transitionend", onEnd);
  };

  const openFaqItem = (trigger, panel) => {
    const item = trigger.closest(".faq-item");
    trigger.setAttribute("aria-expanded", "true");
    if (item) item.classList.add("is-open");
    panel.hidden = false;

    if (prefersReducedMotion) return;

    panel.style.maxHeight = "0px";
    panel.style.opacity = "0";
    panel.style.overflow = "hidden";
    panel.style.transition = "max-height 260ms ease, opacity 220ms ease";
    void panel.offsetHeight;

    requestAnimationFrame(() => {
      panel.style.maxHeight = `${panel.scrollHeight}px`;
      panel.style.opacity = "1";
    });

    const onEnd = (e) => {
      if (e.propertyName !== "max-height") return;
      panel.removeEventListener("transitionend", onEnd);
      if (trigger.getAttribute("aria-expanded") !== "true") return;
      panel.style.removeProperty("max-height");
      panel.style.removeProperty("opacity");
      panel.style.removeProperty("overflow");
      panel.style.removeProperty("transition");
    };
    panel.addEventListener("transitionend", onEnd);
  };

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      faqTriggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger && otherTrigger.getAttribute("aria-expanded") === "true") {
          const otherPanelId = otherTrigger.getAttribute("aria-controls");
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherPanel) closeFaqItem(otherTrigger, otherPanel);
        }
      });

      if (isExpanded) {
        closeFaqItem(trigger, panel);
      } else {
        openFaqItem(trigger, panel);
      }
    });
  });

  // 9. Scroll-Reveal Animations via IntersectionObserver
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 9B. Hide the floating WhatsApp button while the final CTA / footer are visible,
  // so it doesn't cover their own WhatsApp buttons.
  const floatingWa = document.querySelector(".floating-wa");
  const waOverlapTargets = document.querySelectorAll(".cta-banner, .site-footer");
  if (floatingWa && waOverlapTargets.length && "IntersectionObserver" in window) {
    const visibleTargets = new Set();
    const waObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });
      floatingWa.classList.toggle("is-hidden", visibleTargets.size > 0);
    });
    waOverlapTargets.forEach((el) => waObserver.observe(el));
  }

  // 10. Interactive Hero Background Animation (n8n workflow network)
  const initHeroBackground = () => {
    const heroSection = document.getElementById("hero");
    const canvas = document.getElementById("hero-network-canvas");
    if (!heroSection || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const getPalette = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      return {
        isDark,
        neutralRgb: isDark ? "255, 255, 255" : "26, 26, 26",
        orangeRgb: "230, 126, 34",
        n8nRgb: "234, 75, 113",
        dockerRgb: "36, 150, 237",
        pgRgb: "51, 103, 145",
        ubuntuRgb: "233, 84, 32",
        cardFill: isDark ? "rgba(31, 31, 31, 0.9)" : "rgba(255, 255, 255, 0.9)",
        dotFill: isDark ? "#1F1F1F" : "#FFFFFF",
      };
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isHeroVisible = true;
    let lastWidth = 0;
    let tick = 0;

    // Shared interactive pointer + click ripples
    const pointer = {
      x: -9999,
      y: -9999,
      normX: 0,
      normY: 0,
      active: false,
      radius: 195,
    };
    const ripples = [];

    // Network state
    let nodes = [];
    let edges = [];
    let packets = [];

    const cubicPoint = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      return {
        x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
        y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y,
      };
    };

    const getEdgeBezier = (a, b) => {
      const startX = a.x + a.w / 2;
      const startY = a.y;
      const endX = b.x - b.w / 2;
      const endY = b.y;
      const curveOffset = Math.max(36, Math.abs(endX - startX) * 0.45);
      return {
        p0: { x: startX, y: startY },
        p1: { x: startX + curveOffset, y: startY },
        p2: { x: endX - curveOffset, y: endY },
        p3: { x: endX, y: endY },
      };
    };

    const drawRoundedRect = (x, y, w, h, r) => {
      const left = x - w / 2;
      const top = y - h / 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(left, top, w, h, r);
      } else {
        ctx.rect(left, top, w, h);
      }
    };

    const drawMiniN8nMark = (cx, cy, strokeColor, dotFill) => {
      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(cx - 7, cy);
      ctx.lineTo(cx, cy);
      ctx.bezierCurveTo(cx + 3, cy, cx + 3, cy - 4, cx + 7, cy - 4);
      ctx.moveTo(cx, cy);
      ctx.bezierCurveTo(cx + 3, cy, cx + 3, cy + 4, cx + 7, cy + 4);
      ctx.stroke();

      const dots = [
        [cx - 7, cy],
        [cx, cy],
        [cx + 7, cy - 4],
        [cx + 7, cy + 4],
      ];
      for (let i = 0; i < dots.length; i += 1) {
        ctx.beginPath();
        ctx.arc(dots[i][0], dots[i][1], 1.7, 0, Math.PI * 2);
        ctx.fillStyle = dotFill;
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    };

    /* ----------------------------------------------------------------------
       Variant 1: "network" (index.html)
       ---------------------------------------------------------------------- */
    const spawnNetworkPacket = (fromNodeIdx = null) => {
      if (edges.length === 0) return;
      if (fromNodeIdx !== null) {
        const outgoing = [];
        for (let i = 0; i < edges.length; i += 1) {
          if (edges[i].from === fromNodeIdx) outgoing.push(i);
        }
        if (outgoing.length > 0) {
          const edgeIdx = outgoing[Math.floor(Math.random() * outgoing.length)];
          packets.push({ edgeIdx, progress: 0, speed: 0.011 + Math.random() * 0.009 });
          return;
        }
      }
      const edgeIdx = Math.floor(Math.random() * edges.length);
      packets.push({
        edgeIdx,
        progress: Math.random() * 0.25,
        speed: 0.01 + Math.random() * 0.009,
      });
    };

    const createNetworkTopology = () => {
      const cols = width < 640 ? 4 : width < 1024 ? 5 : 6;
      const rows = 4;
      const padX = width < 640 ? 28 : 54;
      const padY = 42;
      const usableW = Math.max(120, width - padX * 2);
      const usableH = Math.max(120, height - padY * 2);
      const stepX = usableW / Math.max(1, cols - 1);
      const stepY = usableH / Math.max(1, rows - 1);

      nodes = [];
      for (let c = 0; c < cols; c += 1) {
        for (let r = 0; r < rows; r += 1) {
          const staggerY = c % 2 === 1 ? stepY * 0.24 : -stepY * 0.12;
          const jitterX = (Math.random() - 0.5) * stepX * 0.26;
          const jitterY = (Math.random() - 0.5) * stepY * 0.26;
          const baseX = padX + c * stepX + jitterX;
          const baseY = Math.max(32, Math.min(height - 32, padY + r * stepY + staggerY + jitterY));

          nodes.push({
            col: c,
            x: baseX,
            y: baseY,
            baseX,
            baseY,
            phase: Math.random() * Math.PI * 2,
            driftX: 6 + Math.random() * 8,
            driftY: 5 + Math.random() * 7,
            speed: 0.008 + Math.random() * 0.008,
            w: width < 640 ? 28 : 34,
            h: width < 640 ? 22 : 26,
            pulse: Math.random() > 0.7 ? 0.7 : 0,
            hasN8nGlyph: (c + r) % 2 === 0,
          });
        }
      }

      edges = [];
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const nextColCandidates = [];
        for (let j = 0; j < nodes.length; j += 1) {
          if (nodes[j].col === a.col + 1) {
            const dist = Math.hypot(nodes[j].baseX - a.baseX, nodes[j].baseY - a.baseY);
            nextColCandidates.push({ idx: j, dist });
          }
        }
        nextColCandidates.sort((m, n) => m.dist - n.dist);
        const linkCount = nextColCandidates.length > 1 && Math.random() > 0.45 ? 2 : 1;
        for (let k = 0; k < Math.min(linkCount, nextColCandidates.length); k += 1) {
          edges.push({ from: i, to: nextColCandidates[k].idx, glow: 0 });
        }
      }

      packets = [];
      const seedCount = Math.min(edges.length, width < 640 ? 5 : 9);
      for (let i = 0; i < seedCount; i += 1) spawnNetworkPacket();
    };

    const rebuildNetwork = () => {
      createNetworkTopology();
    };

    const resizeCanvas = () => {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (lastWidth === 0 || Math.abs(width - lastWidth) > 70) {
        lastWidth = width;
        rebuildNetwork();
      }
    };

    const updatePhysics = () => {
      tick += 1;
      const motionScale = prefersReducedMotion ? 0.35 : 1;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        rip.radius += 5.5;
        rip.alpha *= 0.935;
        if (rip.alpha < 0.02 || rip.radius > 280) {
          ripples.splice(i, 1);
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const targetX =
          node.baseX + Math.sin(tick * node.speed * motionScale + node.phase) * node.driftX;
        const targetY =
          node.baseY + Math.cos(tick * node.speed * 0.85 * motionScale + node.phase) * node.driftY;

        let nextX = targetX;
        let nextY = targetY;

        if (pointer.active) {
          const dx = pointer.x - targetX;
          const dy = pointer.y - targetY;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 1) {
            const influence = 1 - dist / pointer.radius;
            nextX += dx * influence * 0.14;
            nextY += dy * influence * 0.14;
            node.pulse = Math.max(node.pulse, influence * 0.95);
          }
        }

        node.x += (nextX - node.x) * 0.14;
        node.y += (nextY - node.y) * 0.14;
        node.pulse = Math.max(0, node.pulse - 0.018);
      }

      for (let i = 0; i < edges.length; i += 1) {
        edges[i].glow = Math.max(0, edges[i].glow - 0.02);
      }

      for (let i = packets.length - 1; i >= 0; i -= 1) {
        const pkt = packets[i];
        const edge = edges[pkt.edgeIdx];
        if (!edge) {
          packets.splice(i, 1);
          continue;
        }
        edge.glow = Math.max(edge.glow, 0.85);
        pkt.progress += pkt.speed * motionScale;

        if (pkt.progress >= 1) {
          const destNode = nodes[edge.to];
          if (destNode) destNode.pulse = 1;
          const nextStart = edge.to;
          packets.splice(i, 1);
          if (packets.length < 14) spawnNetworkPacket(nextStart);
        }
      }

      if (packets.length < 6 && tick % 18 === 0) spawnNetworkPacket();
    };

    const drawRipples = (palette) => {
      for (let i = 0; i < ripples.length; i += 1) {
        const rip = ripples[i];
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.orangeRgb}, ${rip.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    };

    const drawNetworkScene = (palette) => {
      const gridStep = 34;
      ctx.fillStyle = `rgba(${palette.neutralRgb}, 0.09)`;
      for (let gx = (width % gridStep) / 2; gx < width; gx += gridStep) {
        for (let gy = 18; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1.3, 1.3);
        }
      }

      for (let i = 0; i < edges.length; i += 1) {
        const edge = edges[i];
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        if (!a || !b) continue;

        const { p0, p1, p2, p3 } = getEdgeBezier(a, b);
        const nodeGlow = Math.max(a.pulse, b.pulse, edge.glow);

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);

        if (nodeGlow > 0.12) {
          ctx.strokeStyle = `rgba(${palette.orangeRgb}, ${0.14 + nodeGlow * 0.34})`;
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = `rgba(${palette.neutralRgb}, 0.13)`;
          ctx.lineWidth = 1.15;
        }
        ctx.stroke();
      }

      if (pointer.active) {
        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          if (dist < pointer.radius) {
            const alpha = (1 - dist / pointer.radius) * 0.45;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(node.x, node.y);
            ctx.strokeStyle = `rgba(${palette.orangeRgb}, ${alpha})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      drawRipples(palette);

      for (let i = 0; i < packets.length; i += 1) {
        const pkt = packets[i];
        const edge = edges[pkt.edgeIdx];
        if (!edge) continue;
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        if (!a || !b) continue;

        const { p0, p1, p2, p3 } = getEdgeBezier(a, b);
        const head = cubicPoint(p0, p1, p2, p3, pkt.progress);
        const tail = cubicPoint(p0, p1, p2, p3, Math.max(0, pkt.progress - 0.14));

        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.strokeStyle = `rgba(${palette.orangeRgb}, 0.68)`;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.orangeRgb}, 0.95)`;
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const active = node.pulse;

        if (active > 0.1) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.w * 0.58 + active * 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${palette.orangeRgb}, ${active * 0.35})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        drawRoundedRect(node.x, node.y, node.w, node.h, 6);
        ctx.fillStyle = palette.cardFill;
        ctx.fill();
        ctx.lineWidth = active > 0.15 ? 1.5 : 1.15;
        ctx.strokeStyle =
          active > 0.15
            ? `rgba(${palette.orangeRgb}, ${0.35 + active * 0.5})`
            : `rgba(${palette.neutralRgb}, 0.18)`;
        ctx.stroke();

        const portColor =
          active > 0.15
            ? `rgba(${palette.orangeRgb}, ${0.65 + active * 0.35})`
            : `rgba(${palette.neutralRgb}, 0.28)`;
        ctx.fillStyle = portColor;
        ctx.beginPath();
        ctx.arc(node.x - node.w / 2, node.y, 2, 0, Math.PI * 2);
        ctx.arc(node.x + node.w / 2, node.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (node.hasN8nGlyph) {
          drawMiniN8nMark(
            node.x,
            node.y,
            active > 0.15
              ? `rgba(${palette.n8nRgb}, ${0.7 + active * 0.3})`
              : `rgba(${palette.n8nRgb}, 0.48)`,
            palette.dotFill
          );
        } else {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
          ctx.fillStyle =
            active > 0.15
              ? `rgba(${palette.orangeRgb}, ${0.6 + active * 0.35})`
              : `rgba(${palette.neutralRgb}, 0.28)`;
          ctx.fill();
        }
      }
    };

    const drawScene = () => {
      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      drawNetworkScene(palette);
    };

    const renderFrame = () => {
      if (!isHeroVisible || document.hidden) {
        rafId = null;
        return;
      }
      updatePhysics();
      drawScene();
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isHeroVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    heroSection.addEventListener("pointermove", (event) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.normX = (pointer.x / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.normY = (pointer.y / Math.max(rect.height, 1) - 0.5) * 2;
      pointer.active = true;
    });

    heroSection.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
    });

    heroSection.addEventListener("pointerdown", (event) => {
      const rect = heroSection.getBoundingClientRect();
      const cx = event.clientX - rect.left;
      const cy = event.clientY - rect.top;
      ripples.push({ x: cx, y: cy, radius: 10, alpha: 0.62 });
      let burstCount = 0;
      for (let i = 0; i < nodes.length; i += 1) {
        const dist = Math.hypot(nodes[i].x - cx, nodes[i].y - cy);
        if (dist < 220) {
          nodes[i].pulse = 1;
          if (burstCount < 5 && packets.length < 20) {
            spawnNetworkPacket(i);
            burstCount += 1;
          }
        }
      }
    });

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(heroSection);
    } else {
      window.addEventListener("resize", resizeCanvas);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    resizeCanvas();
    startLoop();
  };

  initHeroBackground();
});
