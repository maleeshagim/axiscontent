/* ==========================================================================
   AXIS EDITION: site interactions
   ========================================================================== */

const CONFIG = {
  whatsappNumber: "94703321095", // 070 332 1095 in international format (Sri Lanka +94, leading 0 dropped)
  facebookUrl: "https://www.facebook.com/profile.php?id=61597230651553",
  email: "support@axisedition.com",
};

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) document.documentElement.classList.add("motion-ok");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Contact links ---------- */
  const waUrl = (msg) =>
    `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

  $$("[data-wa]").forEach((a) => {
    a.href = waUrl(a.dataset.wa || "Hi AXIS EDITION, I'd like to ask about a dedicated n8n server.");
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  $$("[data-email]").forEach((a) => (a.href = `mailto:${CONFIG.email}`));
  $$("[data-email-label]").forEach((el) => (el.textContent = CONFIG.email));
  $$("[data-facebook]").forEach((a) => (a.href = CONFIG.facebookUrl));

  $$("[data-order]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = [
        "Hi AXIS EDITION, I would like to order a dedicated n8n Cloud VPS:",
        `• Plan: ${btn.dataset.order} (${btn.dataset.price})`,
        "• Stack: n8n + Ubuntu LTS + PostgreSQL 16 + Auto-SSL",
        "• Region: Europe (EU) · Unlimited traffic",
        "Please share the verification and LKR payment details.",
      ].join("\n");
      window.open(waUrl(msg), "_blank", "noopener,noreferrer");
    });
  });

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menu-btn");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    if (!menuBtn || !menu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    $(".header")?.classList.toggle("is-scrolled", open || window.scrollY > 10);
  };
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("a", menu || document.createElement("div")).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* ---------- Scroll: header, progress bar, steps rail ---------- */
  const header = $(".header");
  const bar = $("#scroll-progress-bar");
  const steps = $("#steps");
  const stepsFill = $("#steps-fill");
  const stepItems = $$(".step");
  const wideSteps = window.matchMedia("(min-width: 900px)");

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header?.classList.toggle("is-scrolled", y > 10 || (menu && !menu.hidden));
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;

    if (steps && stepsFill) {
      const vh = window.innerHeight;
      const r = steps.getBoundingClientRect();
      let p;
      if (wideSteps.matches) {
        p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.45)));
      } else {
        p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height));
      }
      steps.style.setProperty("--p", p.toFixed(3));
      stepsFill.style.setProperty("--p", p.toFixed(3));
      stepItems.forEach((s, i) => {
        const threshold = wideSteps.matches ? i / (stepItems.length - 1 || 1) : (s.offsetTop + 28) / r.height;
        s.classList.toggle("is-reached", p >= threshold - 0.001);
      });
    }
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Active nav link ---------- */
  const navLinks = $$(".nav__link");
  if ("IntersectionObserver" in window && navLinks.length) {
    const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) => a.classList.remove("is-active"));
          map.get(e.target.id)?.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    map.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) navObs.observe(s);
    });
  }

  /* ---------- Count-up numbers ---------- */
  const countUp = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.count);
    const fmt = (n) => (el.hasAttribute("data-format") ? n.toLocaleString("en-US") : String(n));
    if (reduceMotion) {
      el.textContent = fmt(target);
      return;
    }
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(Math.round(target * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = fmt(0);
    requestAnimationFrame(step);
  };

  /* ---------- Reveal on scroll (with sibling stagger) ---------- */
  const reveals = $$(".reveal");
  reveals.forEach((el) => {
    const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
    const i = sibs.indexOf(el);
    if (sibs.length > 1) el.style.setProperty("--d", `${Math.min(i, 6) * 0.08}s`);
  });

  const onReveal = (el) => {
    el.classList.add("is-in");
    $$("[data-count]", el).forEach(countUp);
    if (el.classList.contains("terminal")) startTerminal();
  };

  // Started at the end of this handler, once everything it triggers is defined.
  const initReveal = () => {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(onReveal);
      return;
    }
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            onReveal(e.target);
            revObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revObs.observe(el));
  };

  /* ---------- Spotlight cards ---------- */
  if (finePointer) {
    $$(".spot").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Hero: interactive n8n workflow network ---------- */
  const initHeroNetwork = () => {
    const hero = $("#hero");
    const canvas = $("#hero-canvas");
    if (!hero || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // With "reduce motion" on, keep it running but calmer (like the original site).
    const motion = reduceMotion ? 0.4 : 1;

    /* --- Icons: brand logos as images, line icons as Path2D --- */
    const svgImg = (svg) => {
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      return img;
    };
    const n8nSvg = (fill) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 24"><path d="M6 12H24.5M24.5 12C28.5 12 28.5 6 33 6H39.5M24.5 12C28.5 12 28.5 18 33 18" fill="none" stroke="#EA4B71" stroke-width="2.6" stroke-linecap="round"/><g fill="${fill}" stroke="#EA4B71" stroke-width="2.5"><circle cx="6" cy="12" r="3.2"/><circle cx="15.2" cy="12" r="3.2"/><circle cx="24.5" cy="12" r="3.2"/><circle cx="33" cy="6" r="3.2"/><circle cx="40.5" cy="6" r="3.2"/><circle cx="33" cy="18" r="3.2"/></g></svg>`;
    const fromSymbol = (id) => {
      const s = document.getElementById(id);
      if (!s) return null;
      return svgImg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.getAttribute("viewBox")}">${s.innerHTML}</svg>`
      );
    };
    const IMG = {
      n8n: svgImg(n8nSvg("#1C1C1C")),
      wa: fromSymbol("i-wa"),
      pg: fromSymbol("i-pg"),
      docker: fromSymbol("i-docker"),
      // Gemini, ChatGPT and Telegram marks (simplified for small sizes)
      gemini: svgImg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4796E3"/><stop offset=".55" stop-color="#9168C0"/><stop offset="1" stop-color="#D96570"/></linearGradient></defs><path fill="url(#g)" d="M12 1.5C12 7.3 16.7 12 22.5 12C16.7 12 12 16.7 12 22.5C12 16.7 7.3 12 1.5 12C7.3 12 12 7.3 12 1.5Z"/></svg>`
      ),
      openai: svgImg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="#10A37F"/><g fill="none" stroke="#fff" stroke-width="1.35" stroke-linejoin="round">${[0, 60, 120, 180, 240, 300]
          .map((a) => `<ellipse cx="${(12 + 4.4 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" cy="${(12 + 4.4 * Math.sin((a * Math.PI) / 180)).toFixed(2)}" rx="3.9" ry="1.9" transform="rotate(${a + 30} ${(12 + 4.4 * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(12 + 4.4 * Math.sin((a * Math.PI) / 180)).toFixed(2)})"/>`)
          .join("")}</g></svg>`
      ),
      telegram: svgImg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="#229ED9"/><path fill="#fff" d="M5.4 11.6l11.2-4.3c.5-.2 1 .1.8.9l-1.9 8.9c-.1.6-.5.8-1 .5l-2.8-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.3-4.8c.2-.2 0-.3-.4-.1l-6.5 4.1-2.8-.9c-.6-.2-.6-.6.1-.9z"/></svg>`
      ),
    };
    const ASPECT = { n8n: 24 / 46, docker: 22 / 28 };
    const LINE = {
      webhook: [
        "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
        "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06",
        "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",
      ],
      ai: ["M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z", "M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"],
      clock: ["M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z", "M12 6v6l4 2"],
      mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 6-10 7L2 6"],
      http: [
        "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z",
        "M2 12h20",
        "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
      ],
      code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
    };
    const PATHS = {};
    Object.keys(LINE).forEach((k) => (PATHS[k] = LINE[k].map((d) => new Path2D(d))));

    const KINDS = {
      trigger: [
        { k: "webhook", label: "Webhook" },
        { k: "clock", label: "Schedule" },
        { k: "wa", label: "On message" },
        { k: "telegram", label: "Telegram Trigger" },
      ],
      middle: [
        { k: "n8n", label: "n8n" },
        { k: "ai", label: "AI Agent" },
        { k: "n8n", label: "n8n" },
        { k: "code", label: "Code" },
        { k: "http", label: "HTTP Request" },
        { k: "openai", label: "ChatGPT" },
        { k: "gemini", label: "Gemini" },
        { k: "n8n", label: "n8n" },
      ],
      action: [
        { k: "wa", label: "WhatsApp" },
        { k: "pg", label: "Postgres" },
        { k: "mail", label: "Email" },
        { k: "docker", label: "Docker" },
        { k: "telegram", label: "Telegram" },
      ],
    };
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const palette = () => {
      return {
        ink: "255, 255, 255",
        card: "#1C1C1C",
        orange: "230, 126, 34",
        pink: "234, 75, 113",
        green: "37, 211, 102",
      };
    };

    /* --- State --- */
    let W = 0;
    let H = 0;
    let lastW = 0;
    let nodes = [];
    let edges = []; // { from: node, to: node, glow, grow (0→1 when wiring in), alpha (1→0 when unwiring), dying }
    let packets = []; // { e: edge, t, speed, trail }
    const ripples = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let tick = 0;
    let raf = null;
    let visible = true;
    let compact = false;
    let density = 1;
    const zone = { cx: 0, cy: 0, rx: 1, ry: 1 }; // empty area behind the headline
    let drag = null; // { node, offX, offY, sx, sy, moved, lastWireX, lastWireY }

    // Dragging is only for desktops and laptops: a real mouse and a wide screen
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const canDrag = () => finePointer.matches && W >= 1024;

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
      else ctx.rect(x, y, w, h);
    };

    const bezier = (e) => {
      const a = e.from;
      const b = e.to;
      const x0 = a.x + a.w / 2;
      const x3 = b.x - b.w / 2;
      const off = Math.max(30, (x3 - x0) * 0.5);
      return [x0, a.y, x0 + off, a.y, x3 - off, b.y, x3, b.y];
    };
    const pointOn = (p, t) => {
      const u = 1 - t;
      return {
        x: u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6],
        y: u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7],
      };
    };

    const inZone = (x, y, pad = 1) => ((x - zone.cx) / (zone.rx * pad)) ** 2 + ((y - zone.cy) / (zone.ry * pad)) ** 2 < 1;
    // Push a point just outside the headline area, along the line from its centre
    const outOfZone = (n) => {
      if (!inZone(n.bx, n.by, 1.05)) return;
      let dx = (n.bx - zone.cx) / zone.rx;
      let dy = (n.by - zone.cy) / zone.ry;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;
      n.bx = zone.cx + dx * zone.rx * 1.12;
      n.by = zone.cy + dy * zone.ry * 1.12;
      keepInside(n);
    };
    const keepInside = (n) => {
      n.bx = Math.min(W - n.w / 2 - 12, Math.max(n.w / 2 + 12, n.bx));
      n.by = Math.min(H - 40, Math.max(96, n.by));
    };

    const liveOut = (n) => edges.filter((e) => e.from === n && !e.dying);
    const liveIn = (n) => edges.filter((e) => e.to === n && !e.dying);

    /* --- Build the workflow graph --- */
    const build = () => {
      compact = W < 700;
      drag = null;
      // Spacing stays roughly constant, so wide screens get a few more nodes, not a crowd
      const cols = W < 640 ? 4 : Math.max(6, Math.min(9, Math.round(W / 250)));
      const rows = W < 640 ? 6 : Math.max(4, Math.min(5, Math.round((H - 216) / 190) + 1));
      density = Math.sqrt((cols * rows) / 28);
      // Keep the area behind the headline free of nodes
      zone.cx = W / 2;
      zone.cy = H * 0.52;
      zone.rx = compact ? W * 0.36 : Math.min(W * 0.27, 380);
      zone.ry = compact ? H * 0.34 : Math.min(H * 0.42, 330);
      const s = compact ? 34 : 46;
      const padX = compact ? 28 : 72;
      const top = compact ? 90 : 120;
      const bottom = compact ? 60 : 96;
      const stepX = (W - padX * 2) / (cols - 1);
      const stepY = (H - top - bottom) / (rows - 1 + 0.3); // leave room for the column stagger

      nodes = [];
      const byCol = [];
      for (let c = 0; c < cols; c += 1) {
        byCol[c] = [];
        const role = c === 0 ? "trigger" : c === cols - 1 ? "action" : "middle";
        let skipped = false;
        for (let r = 0; r < rows; r += 1) {
          // Skip a spot only rarely, and never two neighbours in a column, so no big holes appear
          if (!skipped && Math.random() < 0.12) {
            skipped = true;
            continue;
          }
          skipped = false;
          const bx = padX + c * stepX + (Math.random() - 0.5) * stepX * 0.25;
          const by = top + r * stepY + (c % 2 ? stepY * 0.28 : 0) + (Math.random() - 0.5) * stepY * 0.2;
          if (inZone(bx, by)) continue;
          const kind = pick(KINDS[role]);
          const isN8n = kind.k === "n8n";
          const n = {
            role,
            kind,
            isN8n,
            w: isN8n ? s * 1.55 : s,
            h: s,
            bx,
            by: Math.min(H - bottom, by),
            x: bx,
            y: by,
            phase: Math.random() * Math.PI * 2,
            drift: 4 + Math.random() * 6,
            speed: 0.006 + Math.random() * 0.006,
            pulse: 0,
            ring: -1,
            ok: 0,
            hover: 0,
            lift: 0,
          };
          byCol[c].push(n);
          nodes.push(n);
        }
      }

      // Wire each node to its closest neighbours in the next column. Wires never
      // jump across the empty space behind the headline, so the left and right
      // sides become separate, tidy workflows.
      edges = [];
      const reach = stepY * 1.7;
      const wire = (a, b) => edges.push({ from: a, to: b, glow: 0, grow: 1, alpha: 1, dying: false });
      for (let c = 0; c < cols - 1; c += 1) {
        byCol[c].forEach((a) => {
          const next = byCol[c + 1]
            .map((b) => ({ b, d: Math.abs(b.by - a.by) }))
            .filter((o) => o.d < reach)
            .sort((m, n) => m.d - n.d);
          const links = next.length > 1 && Math.random() < 0.35 ? 2 : 1;
          next.slice(0, links).forEach((o) => wire(a, o.b));
        });
        byCol[c + 1].forEach((b) => {
          if (edges.some((e) => e.to === b)) return;
          const from = byCol[c]
            .map((a) => ({ a, d: Math.abs(a.by - b.by) }))
            .filter((o) => o.d < reach)
            .sort((m, n) => m.d - n.d)[0];
          if (from) wire(from.a, b);
        });
      }

      packets = [];
      for (let i = 0; i < Math.round((compact ? 3 : 6) * density); i += 1) spawnFromTrigger(Math.random() * 0.8);
    };

    const spawnOn = (edge, t = 0) => {
      if (!edge || edge.dying || packets.length > 22 * density) return;
      packets.push({ e: edge, t, speed: (0.008 + Math.random() * 0.006) * motion, trail: [] });
    };

    // Start runs from nodes where a workflow begins (wires out, none in)
    function spawnFromTrigger(t = 0) {
      const starts = nodes.filter((n) => liveOut(n).length && !liveIn(n).length && n !== drag?.node);
      if (!starts.length) return;
      const n = pick(starts);
      n.pulse = 1;
      spawnOn(pick(liveOut(n)), t);
    }

    const fireFrom = (n) => {
      n.pulse = 1;
      n.ring = 0;
      liveOut(n).forEach((e) => spawnOn(e));
    };

    /* --- Live rewiring for a dragged node --- */
    // A wire is "clean" if it runs left→right and stays clear of the headline area
    const cleanWire = (a, b) => {
      // uses target positions (bx/by), so it is correct even while a node is still easing into place
      if (b.bx - b.w / 2 - (a.bx + a.w / 2) < 40) return false;
      for (let t = 0.2; t < 0.9; t += 0.2) {
        if (inZone(a.bx + (b.bx - a.bx) * t, a.by + (b.by - a.by) * t, 0.92)) return false;
      }
      return true;
    };

    const rewire = (n) => {
      const reach = Math.max(260, W * 0.17);
      const near = (cands) =>
        cands
          .map((m) => ({ m, d: Math.hypot(m.bx - n.bx, m.by - n.by) }))
          .filter((o) => o.d < reach)
          .sort((p, q) => p.d - q.d);

      const want = [];
      if (n.role !== "trigger") {
        near(nodes.filter((m) => m !== n && m.role !== "action" && cleanWire(m, n)))
          .slice(0, 2)
          .forEach((o, i) => (i === 0 || o.d < reach * 0.7) && want.push([o.m, n]));
      }
      if (n.role !== "action") {
        near(nodes.filter((m) => m !== n && m.role !== "trigger" && cleanWire(n, m)))
          .slice(0, 2)
          .forEach((o, i) => (i === 0 || o.d < reach * 0.7) && want.push([n, o.m]));
      }

      // disconnect wires that are no longer wanted…
      edges.forEach((e) => {
        if (e.dying || (e.from !== n && e.to !== n)) return;
        if (!want.some(([a, b]) => a === e.from && b === e.to)) {
          e.dying = true;
          packets = packets.filter((p) => p.e !== e);
        }
      });
      // …and grow new ones in
      want.forEach(([a, b]) => {
        if (edges.some((e) => !e.dying && e.from === a && e.to === b)) return;
        edges.push({ from: a, to: b, glow: 1, grow: 0, alpha: 1, dying: false });
        a.pulse = Math.max(a.pulse, 0.7);
        b.pulse = Math.max(b.pulse, 0.7);
      });
    };

    /* --- Update --- */
    const MIN_GAP = 96; // safe distance between node centres

    const update = () => {
      tick += 1;

      // keep a safe distance: overlapping nodes ease apart (the dragged one stays put)
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.bx - a.bx;
          const dy = b.by - a.by;
          const gap = MIN_GAP + (a.w + b.w - 2 * a.h) / 2;
          const d = Math.hypot(dx, dy) || 0.01;
          if (d >= gap) continue;
          const push = (gap - d) * 0.18;
          const ux = dx / d;
          const uy = dy / d;
          const aFixed = drag && drag.node === a;
          const bFixed = drag && drag.node === b;
          if (!aFixed) {
            a.bx -= ux * push * (bFixed ? 2 : 1);
            a.by -= uy * push * (bFixed ? 2 : 1);
            keepInside(a);
            outOfZone(a);
          }
          if (!bFixed) {
            b.bx += ux * push * (aFixed ? 2 : 1);
            b.by += uy * push * (aFixed ? 2 : 1);
            keepInside(b);
            outOfZone(b);
          }
        }
      }

      nodes.forEach((n) => {
        const dragged = drag && drag.node === n;
        let tx = n.bx + (dragged ? 0 : Math.sin(tick * n.speed * motion + n.phase) * n.drift);
        let ty = n.by + (dragged ? 0 : Math.cos(tick * n.speed * 0.8 * motion + n.phase) * n.drift);
        n.hover = Math.max(0, n.hover - 0.04);
        if (pointer.active && !drag) {
          const dx = pointer.x - tx;
          const dy = pointer.y - ty;
          const d = Math.hypot(dx, dy);
          const R = compact ? 130 : 190;
          if (d < R) {
            const f = 1 - d / R;
            tx += dx * f * 0.1;
            ty += dy * f * 0.1;
            n.hover = Math.max(n.hover, f);
          }
        }
        if (dragged) n.hover = 1;
        const ease = dragged ? 0.5 : 0.12;
        n.x += (tx - n.x) * ease;
        n.y += (ty - n.y) * ease;
        n.lift += ((dragged ? 1 : 0) - n.lift) * 0.2;
        n.pulse = Math.max(0, n.pulse - 0.02);
        n.ok = Math.max(0, n.ok - 0.008);
        if (n.ring >= 0) {
          n.ring += 0.03;
          if (n.ring > 1) n.ring = -1;
        }
      });

      for (let i = edges.length - 1; i >= 0; i -= 1) {
        const e = edges[i];
        e.glow = Math.max(0, e.glow - 0.015);
        if (e.grow < 1) e.grow = Math.min(1, e.grow + 0.06);
        if (e.dying) {
          e.alpha -= 0.06;
          if (e.alpha <= 0) edges.splice(i, 1);
        }
      }

      for (let i = packets.length - 1; i >= 0; i -= 1) {
        const p = packets[i];
        const e = p.e;
        if (!e || e.dying || !edges.includes(e)) {
          packets.splice(i, 1);
          continue;
        }
        e.glow = Math.max(e.glow, 0.9);
        const pos = pointOn(bezier(e), p.t);
        p.trail.push(pos);
        if (p.trail.length > 10) p.trail.shift();
        p.t += p.speed;
        if (p.t >= 1) {
          packets.splice(i, 1);
          const dest = e.to;
          dest.pulse = 1;
          dest.ring = 0;
          dest.ok = 1;
          const out = liveOut(dest);
          if (out.length) {
            spawnOn(pick(out));
            if (Math.random() < 0.25) spawnOn(pick(out));
          }
        }
      }

      if (tick % Math.max(20, Math.round(70 / motion / density)) === 0 || packets.length < 2) spawnFromTrigger();

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.r += 6 * motion;
        r.a *= 0.93;
        if (r.a < 0.02) ripples.splice(i, 1);
      }
    };

    /* --- Draw --- */
    const drawIcon = (n, P) => {
      const size = n.h * 0.5;
      const img = IMG[n.kind.k];
      if (img) {
        if (!img.complete || !img.naturalWidth) return;
        const iw = n.kind.k === "n8n" ? n.w * 0.68 : size;
        const ih = iw * (ASPECT[n.kind.k] || 1);
        ctx.drawImage(img, n.x - iw / 2, n.y - ih / 2, iw, ih);
        return;
      }
      const paths = PATHS[n.kind.k];
      if (!paths) return;
      ctx.save();
      ctx.translate(n.x - size / 2, n.y - size / 2);
      ctx.scale(size / 24, size / 24);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = n.kind.k === "ai" ? `rgb(${P.orange})` : `rgba(${P.ink}, 0.8)`;
      paths.forEach((p) => ctx.stroke(p));
      ctx.restore();
    };

    const draw = () => {
      const P = palette();
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H * 0.52;

      // visibility falls off toward the text in the middle
      const fade = (x, y) => {
        // dim zone sized to the text block, not the whole screen width
        const d = ((x - cx) / Math.min(W * 0.34, 430)) ** 2 + ((y - cy) / Math.min(H * 0.38, 290)) ** 2;
        return Math.max(0.18, Math.min(1, (d - 0.35) * 1.1));
      };

      // wires (new ones grow in from the source, removed ones fade out)
      edges.forEach((e) => {
        const p = bezier(e);
        const f = fade((e.from.x + e.to.x) / 2, (e.from.y + e.to.y) / 2) * Math.max(0, e.alpha);
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        if (e.grow >= 1) {
          ctx.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
        } else {
          for (let k = 1; k <= 24; k += 1) {
            const q = pointOn(p, (k / 24) * e.grow);
            ctx.lineTo(q.x, q.y);
          }
        }
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${P.ink}, ${0.16 * f})`;
        ctx.stroke();
        if (e.glow > 0.02) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = `rgba(${P.orange}, ${e.glow * 0.55 * f})`;
          ctx.stroke();
        }
      });

      // packets with trails
      packets.forEach((pk) => {
        const tr = pk.trail;
        if (tr.length < 2) return;
        const head = tr[tr.length - 1];
        const f = fade(head.x, head.y);
        for (let i = 1; i < tr.length; i += 1) {
          ctx.beginPath();
          ctx.moveTo(tr[i - 1].x, tr[i - 1].y);
          ctx.lineTo(tr[i].x, tr[i].y);
          ctx.lineWidth = 3 * (i / tr.length);
          ctx.strokeStyle = `rgba(${P.orange}, ${(i / tr.length) * 0.7 * f})`;
          ctx.stroke();
        }
        ctx.save();
        ctx.shadowColor = `rgba(${P.orange}, 0.9)`;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 200, 150, ${f})`;
        ctx.fill();
        ctx.restore();
      });

      // cursor links (not while dragging, to keep it tidy)
      if (pointer.active && !drag) {
        ctx.save();
        ctx.setLineDash([4, 5]);
        nodes.forEach((n) => {
          if (n.hover < 0.05) return;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(n.x, n.y);
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(${P.orange}, ${n.hover * 0.45})`;
          ctx.stroke();
        });
        ctx.restore();
      }

      // nodes (the dragged one is drawn last, on top)
      ctx.font = `600 ${compact ? 9 : 10.5}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = "center";
      const order = drag ? [...nodes.filter((n) => n !== drag.node), drag.node] : nodes;
      order.forEach((n) => {
        const f = Math.max(fade(n.x, n.y), n.hover * 0.9, n.lift);
        const act = Math.max(n.pulse, n.hover);
        const sc = 1 + n.lift * 0.08;
        const w = n.w * sc;
        const h = n.h * sc;
        const x = n.x - w / 2;
        const y = n.y - h / 2;
        const r = n.role === "trigger" ? [h / 2, 9, 9, h / 2] : 9;

        ctx.save();
        ctx.globalAlpha = f;

        // execution ring
        if (n.ring >= 0) {
          roundRect(x - n.ring * 10, y - n.ring * 10, w + n.ring * 20, h + n.ring * 20, 12 + n.ring * 6);
          ctx.strokeStyle = `rgba(${n.isN8n ? P.pink : P.orange}, ${(1 - n.ring) * 0.6})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        if (act > 0.2 || n.lift > 0.05) {
          ctx.shadowColor = n.lift > 0.05 ? `rgba(0, 0, 0, ${0.45 * n.lift})` : `rgba(${n.isN8n ? P.pink : P.orange}, ${act * 0.7})`;
          ctx.shadowBlur = n.lift > 0.05 ? 26 * n.lift : 18 * act;
          ctx.shadowOffsetY = 10 * n.lift;
        }
        roundRect(x, y, w, h, r);
        ctx.fillStyle = P.card;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        if (n.isN8n) {
          ctx.fillStyle = `rgba(${P.pink}, 0.08)`;
          ctx.fill();
        }
        ctx.lineWidth = act > 0.2 ? 1.6 : 1.2;
        ctx.strokeStyle =
          act > 0.2
            ? `rgba(${n.isN8n ? P.pink : P.orange}, ${0.5 + act * 0.5})`
            : n.isN8n
              ? `rgba(${P.pink}, 0.45)`
              : `rgba(${P.ink}, 0.2)`;
        ctx.stroke();

        drawIcon(n, P);

        // ports
        ctx.fillStyle = `rgba(${P.ink}, 0.35)`;
        if (n.role !== "trigger") {
          ctx.beginPath();
          ctx.arc(x, n.y, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        if (n.role !== "action") {
          ctx.beginPath();
          ctx.arc(x + w, n.y, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // success check, like n8n after a node runs
        if (n.ok > 0.05) {
          ctx.beginPath();
          ctx.arc(x + w - 1, y + 1, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${P.green}, ${Math.min(1, n.ok * 1.5)})`;
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(x + w - 4, y + 1.2);
          ctx.lineTo(x + w - 1.8, y + 3.4);
          ctx.lineTo(x + w + 2, y - 1.6);
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, n.ok * 1.5)})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // label underneath, like the n8n canvas
        if (!compact) {
          ctx.fillStyle = `rgba(${P.ink}, ${0.42 + n.hover * 0.4})`;
          const half = ctx.measureText(n.kind.label).width / 2 + 4; // keep labels on screen
          ctx.fillText(n.kind.label, Math.min(W - half, Math.max(half, n.x)), y + h + 15);
        }
        ctx.restore();
      });

      // click ripples
      ripples.forEach((rp) => {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${P.orange}, ${rp.a})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });
    };

    /* --- Loop & sizing --- */
    const frame = () => {
      raf = null;
      if (!visible || document.hidden) return;
      update();
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf === null && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const r = hero.getBoundingClientRect();
      W = Math.max(1, Math.floor(r.width));
      H = Math.max(1, Math.floor(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!lastW || Math.abs(W - lastW) > 60) {
        lastW = W;
        build();
      }
      if (raf === null) draw();
    };

    /* --- Interaction --- */
    const local = (e) => {
      const r = hero.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const hitNode = (x, y) => {
      for (let i = nodes.length - 1; i >= 0; i -= 1) {
        const n = nodes[i];
        if (Math.abs(x - n.x) <= n.w / 2 + 6 && Math.abs(y - n.y) <= n.h / 2 + 6) return n;
      }
      return null;
    };
    const overUi = (e) => e.target.closest && e.target.closest("a, button, h1, p, ul, .n8n-badge");

    hero.addEventListener("pointermove", (e) => {
      const p = local(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = e.pointerType === "mouse" || e.pointerType === "pen";

      if (drag) {
        const n = drag.node;
        if (!drag.moved && Math.hypot(p.x - drag.sx, p.y - drag.sy) > 4) drag.moved = true;
        n.bx = p.x - drag.offX;
        n.by = p.y - drag.offY;
        keepInside(n);
        // rewire as the node travels (not on every pixel, to keep it calm)
        if (Math.hypot(n.bx - drag.lastWireX, n.by - drag.lastWireY) > 14) {
          drag.lastWireX = n.bx;
          drag.lastWireY = n.by;
          rewire(n);
        }
        return;
      }

      if (canDrag()) hero.style.cursor = !overUi(e) && hitNode(p.x, p.y) ? "grab" : "";
    });

    hero.addEventListener("pointerleave", () => {
      pointer.active = false;
      if (!drag) hero.style.cursor = "";
    });

    hero.addEventListener("pointerdown", (e) => {
      if (overUi(e)) return;
      const p = local(e);

      const n = canDrag() && e.button === 0 ? hitNode(p.x, p.y) : null;
      if (n) {
        e.preventDefault();
        drag = { node: n, offX: p.x - n.bx, offY: p.y - n.by, sx: p.x, sy: p.y, moved: false, lastWireX: n.bx, lastWireY: n.by };
        hero.setPointerCapture?.(e.pointerId);
        hero.style.cursor = "grabbing";
        document.body.style.userSelect = "none";
        n.pulse = 1;
        start();
        return;
      }

      ripples.push({ x: p.x, y: p.y, r: 8, a: 0.6 });
      nodes
        .map((m) => ({ m, d: Math.hypot(m.x - p.x, m.y - p.y) }))
        .filter((o) => o.d < 240)
        .sort((a, b) => a.d - b.d)
        .slice(0, 6)
        .forEach((o) => fireFrom(o.m));
      start();
    });

    const endDrag = (e) => {
      if (!drag) return;
      const n = drag.node;
      const moved = drag.moved;
      drag = null;
      hero.releasePointerCapture?.(e.pointerId);
      hero.style.cursor = "grab";
      document.body.style.userSelect = "";
      if (moved) {
        outOfZone(n); // never leave a node on top of the headline
        rewire(n);
      }
      fireFrom(n); // a plain click on a node runs it
    };
    hero.addEventListener("pointerup", endDrag);
    hero.addEventListener("pointercancel", endDrag);

    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
    else window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", start);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => {
        visible = en[0].isIntersecting;
        start();
      }).observe(hero);
    }

    resize();
    start();
  };
  initHeroNetwork();

  /* ---------- Colombo clock ---------- */
  const clocks = $$("[data-colombo-time]");
  if (clocks.length) {
    const fShort = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit" });
    const fLong = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tickClock = () => {
      const now = new Date();
      clocks.forEach((c) => (c.textContent = (c.hasAttribute("data-seconds") ? fLong : fShort).format(now)));
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* ---------- Domain typing ---------- */
  const typed = $("#domain-typed");
  if (typed && !reduceMotion) {
    const names = ["yourname", "mybot", "leads", "shop", "agent", "studio"];
    (async () => {
      let i = 0;
      for (;;) {
        await wait(2200);
        const cur = typed.textContent;
        for (let k = cur.length; k >= 0; k -= 1) {
          typed.textContent = cur.slice(0, k);
          await wait(45);
        }
        i = (i + 1) % names.length;
        const next = names[i];
        for (let k = 1; k <= next.length; k += 1) {
          typed.textContent = next.slice(0, k);
          await wait(85);
        }
      }
    })();
  }

  /* ---------- API tags pulse ---------- */
  const apiTags = $$(".api-tags span");
  if (apiTags.length && !reduceMotion) {
    let a = 0;
    setInterval(() => {
      apiTags.forEach((t, i) => t.classList.toggle("is-hot", i === a));
      a = (a + 1) % apiTags.length;
    }, 1100);
  }

  /* ---------- Marquee: duplicate track for a seamless loop ---------- */
  const track = $(".marquee__track");
  if (track && !reduceMotion) {
    Array.from(track.children).forEach((c) => {
      const clone = c.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  }

  /* ---------- Terminal provisioning log ---------- */
  const term = $("#terminal code");
  const LINES = [
    { cmd: "axis provision --plan 3m --region eu" },
    { dim: "→ Creating dedicated VPS · 4 vCPU · 8 GB RAM · 100 GB SSD" },
    { ok: "Ubuntu LTS ready" },
    { ok: "UFW firewall enabled (22, 80, 443)" },
    { ok: "Docker engine running" },
    { ok: "PostgreSQL 16 container healthy" },
    { ok: "n8n (stable) started · TZ=Asia/Colombo" },
    { ok: "Caddy: TLS certificate issued (Let's Encrypt)" },
    { ok: "Daily backups scheduled · last 10 days kept" },
    { blank: true },
    { live: "https://yourname.axisedition.com" },
  ];
  let termRun = 0;

  const escapeHtml = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const lineHtml = (l, cmdText = l.cmd) => {
    if (l.cmd !== undefined) return `<span class="t-prompt">axis@eu-vps:~$</span> ${escapeHtml(cmdText)}`;
    if (l.dim) return `<span class="t-dim">${escapeHtml(l.dim)}</span>`;
    if (l.ok) return `<span class="t-ok">✓</span> ${escapeHtml(l.ok)}`;
    if (l.live) return `<span class="t-ok">●</span> Live at <span class="t-link">${escapeHtml(l.live)}</span>`;
    return "";
  };

  async function startTerminal() {
    if (!term) return;
    const run = ++termRun;
    if (reduceMotion) {
      term.innerHTML = LINES.map((l) => lineHtml(l)).join("\n");
      return;
    }
    const done = [];
    const render = (current) =>
      (term.innerHTML = [...done, current].filter((x) => x !== null).join("\n") + '<span class="t-cursor"></span>');

    await wait(300);
    for (const l of LINES) {
      if (run !== termRun) return;
      if (l.cmd !== undefined) {
        for (let k = 0; k <= l.cmd.length; k += 1) {
          if (run !== termRun) return;
          render(lineHtml(l, l.cmd.slice(0, k)));
          await wait(38);
        }
        await wait(450);
        done.push(lineHtml(l));
      } else {
        done.push(lineHtml(l));
        render(null);
        await wait(l.blank ? 150 : 260 + Math.random() * 260);
      }
    }
    render(null);
  }

  $("#terminal-replay")?.addEventListener("click", startTerminal);

  /* ---------- FAQ ---------- */
  const faqItems = $$(".faq__item");
  faqItems.forEach((item) => {
    const q = $(".faq__q", item);
    q?.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        $(".faq__q", other)?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Floating WhatsApp: hide over CTA / footer ---------- */
  const fab = $(".fab");
  const fabTargets = $$("#cta, .footer");
  if (fab && fabTargets.length && "IntersectionObserver" in window) {
    const seen = new Set();
    const fabObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      fab.classList.toggle("is-hidden", seen.size > 0);
    });
    fabTargets.forEach((t) => fabObs.observe(t));
  }

  /* ---------- Laptop mockup: first n8n login (example) ---------- */
  const lpScreen = $("#laptop-screen");
  if (lpScreen) {
    const setup = $("#lp-setup");
    const editor = $("#lp-editor");
    const path = $("#lp-path");
    const nextBtn = $("#lp-next");
    const inputs = $$(".lp-input", setup);
    let lpVisible = false;

    const runLaptop = async () => {
      for (;;) {
        if (!lpVisible || document.hidden) {
          await wait(400);
          continue;
        }
        // reset to the empty setup form
        inputs.forEach((el) => {
          el.textContent = "";
          el.classList.remove("is-typing");
        });
        editor.classList.remove("is-active");
        setup.classList.add("is-active");
        path.textContent = "/setup";
        await wait(900);

        // type each field like a real person
        for (const el of inputs) {
          el.classList.add("is-typing");
          const text = el.dataset.lpType;
          for (let i = 1; i <= text.length; i += 1) {
            el.textContent = text.slice(0, i);
            await wait(55 + Math.random() * 55);
          }
          el.classList.remove("is-typing");
          await wait(220);
        }

        // press Next
        await wait(350);
        nextBtn.classList.add("is-pressed");
        await wait(180);
        nextBtn.classList.remove("is-pressed");
        await wait(250);

        // land in the empty editor
        setup.classList.remove("is-active");
        editor.classList.add("is-active");
        path.textContent = "/home/workflows";
        await wait(4500);
      }
    };

    // 3D tilt that follows the mouse (desktop), plus a gentle float
    const laptop = $("#laptop");
    const laptopBody = $("#laptop-body");
    const access = $("#access");
    if (laptop && laptopBody && access && !reduceMotion) {
      laptop.classList.add("is-floating");
      if (finePointer) {
        access.addEventListener("pointermove", (e) => {
          const r = laptop.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 1.2)));
          const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 1.2)));
          laptopBody.style.setProperty("--ry", `${(nx * 10).toFixed(2)}deg`);
          laptopBody.style.setProperty("--rx", `${(-ny * 6).toFixed(2)}deg`);
        });
        access.addEventListener("pointerleave", () => {
          laptopBody.style.setProperty("--ry", "0deg");
          laptopBody.style.setProperty("--rx", "0deg");
        });
      }
    }

    if (reduceMotion) {
      // calm version: just show the filled-in form
      inputs.forEach((el) => (el.textContent = el.dataset.lpType));
    } else {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((e) => (lpVisible = e[0].isIntersecting), { threshold: 0.3 }).observe(lpScreen);
      } else {
        lpVisible = true;
      }
      runLaptop();
    }
  }

  /* ---------- Monitoring dashboard demo (example data) ---------- */
  const monChart = $("#mon-cpu-line");
  if (monChart) {
    const POINTS = 40;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let cpu = 18;
    let mem = 2.8;
    const cpuHist = [];
    const memHist = [];
    // Healthy-looking example data: CPU settles around 15-30%, with occasional short spikes
    const nextCpu = () => {
      const spike = Math.random() < 0.08 ? 18 + Math.random() * 22 : 0;
      cpu = clamp(cpu * 0.6 + 20 * 0.4 + (Math.random() - 0.5) * 8 + spike, 6, 70);
      return cpu;
    };
    const nextMem = () => {
      mem = clamp(mem * 0.9 + 2.8 * 0.1 + (Math.random() - 0.5) * 0.12, 2.4, 3.4);
      return mem;
    };
    for (let i = 0; i < POINTS; i += 1) {
      cpuHist.push(nextCpu());
      memHist.push(nextMem());
    }

    const toPts = (arr, max) =>
      arr.map((v, i) => `${((i / (POINTS - 1)) * 300).toFixed(1)},${(106 - (v / max) * 96).toFixed(1)}`).join(" ");

    const render = () => {
      const c = toPts(cpuHist, 100);
      monChart.setAttribute("points", c);
      $("#mon-mem-line").setAttribute("points", toPts(memHist, 8));
      $("#mon-cpu-area").setAttribute("d", `M0,110 L${c.split(" ").join(" L")} L300,110 Z`);
      const lastCpu = Math.round(cpuHist[POINTS - 1]);
      const lastMem = memHist[POINTS - 1];
      $("#mon-cpu").textContent = lastCpu;
      $("#mon-cpu-bar").style.setProperty("--v", (lastCpu / 100).toFixed(3));
      $("#mon-mem").textContent = lastMem.toFixed(1);
      $("#mon-mem-bar").style.setProperty("--v", (lastMem / 8).toFixed(3));
      $("#mon-down").textContent = (0.6 + Math.random() * 2.2).toFixed(1);
      $("#mon-up").textContent = (0.1 + Math.random() * 0.6).toFixed(1);
    };

    const step = () => {
      cpuHist.push(nextCpu());
      memHist.push(nextMem());
      cpuHist.shift();
      memHist.shift();
      render();
    };

    render();
    let monVisible = false;
    const monEl = $(".mon");
    if (monEl && "IntersectionObserver" in window) {
      new IntersectionObserver((e) => (monVisible = e[0].isIntersecting)).observe(monEl);
    }
    setInterval(() => {
      if (monVisible && !document.hidden) step();
    }, reduceMotion ? 4000 : 1600);
  }

  initReveal();
});
