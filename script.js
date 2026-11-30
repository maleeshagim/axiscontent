/* ==========================================================================
   AXIS EDITION — site interactions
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

  /* ---------- Theme ---------- */
  const themeBtn = $("#theme-toggle");
  const metaTheme = $("#meta-theme-color");
  const setTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    if (metaTheme) metaTheme.content = t === "dark" ? "#0E0E0E" : "#FFFFFF";
    try {
      localStorage.setItem("axis_theme", t);
    } catch (e) {
      /* storage unavailable */
    }
  };
  setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => setTheme(next));
    else setTheme(next);
  });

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

  /* ---------- Hero: cursor glow + window tilt ---------- */
  const hero = $("#hero");
  const spot = $("#hero-spot");
  const win = $("#hero-window");
  if (hero && finePointer && !reduceMotion) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      spot?.style.setProperty("--sx", `${e.clientX - r.left}px`);
      spot?.style.setProperty("--sy", `${e.clientY - r.top}px`);
      if (win) {
        const wr = win.getBoundingClientRect();
        const nx = (e.clientX - (wr.left + wr.width / 2)) / r.width;
        const ny = (e.clientY - (wr.top + wr.height / 2)) / r.height;
        win.style.setProperty("--ry", `${(nx * 8).toFixed(2)}deg`);
        win.style.setProperty("--rx", `${(-ny * 6).toFixed(2)}deg`);
      }
    });
    hero.addEventListener("pointerleave", () => {
      win?.style.setProperty("--rx", "0deg");
      win?.style.setProperty("--ry", "0deg");
      spot?.style.setProperty("--sx", "-999px");
    });
  }

  /* ---------- Hero: live workflow execution ---------- */
  const nodes = $$(".node");
  const wires = ["#w1", "#w2", "#w3"].map((s) => $(s));
  const motions = ["#m1", "#m2", "#m3"].map((s) => $(s));
  const packets = motions.map((m) => m?.parentElement);
  const exec = $("#exec-status");
  const execText = $("#exec-text");
  const smil = motions[0] && typeof motions[0].beginElement === "function";
  let heroVisible = true;

  const setExec = (state, text) => {
    if (!exec) return;
    exec.classList.toggle("is-running", state === "run");
    exec.classList.toggle("is-ok", state === "ok");
    execText.textContent = text;
  };
  const fire = (i) => {
    wires[i]?.classList.add("is-hot");
    if (smil && packets[i]) {
      packets[i].classList.add("is-on");
      motions[i].beginElement();
    }
  };
  const resetFlow = () => {
    nodes.forEach((n) => n.classList.remove("is-active", "is-done"));
    wires.forEach((w) => w?.classList.remove("is-hot"));
    packets.forEach((p) => p?.classList.remove("is-on"));
  };

  const runFlow = async () => {
    if (!nodes.length) return;
    if (reduceMotion) {
      nodes.forEach((n) => n.classList.add("is-done"));
      setExec("ok", "Execution succeeded · 4 nodes");
      return;
    }
    for (;;) {
      if (!heroVisible || document.hidden) {
        await wait(500);
        continue;
      }
      resetFlow();
      setExec("run", "Webhook received…");
      nodes[0].classList.add("is-active");
      await wait(600);
      fire(0);
      await wait(700);
      nodes[0].classList.replace("is-active", "is-done");
      nodes[1].classList.add("is-active");
      setExec("run", "AI Agent thinking…");
      await wait(1100);
      fire(1);
      fire(2);
      await wait(700);
      nodes[1].classList.replace("is-active", "is-done");
      nodes[2].classList.add("is-active");
      nodes[3].classList.add("is-active");
      setExec("run", "Sending reply & saving lead…");
      await wait(800);
      nodes[2].classList.replace("is-active", "is-done");
      nodes[3].classList.replace("is-active", "is-done");
      setExec("ok", `Execution succeeded · ${(0.9 + Math.random() * 0.8).toFixed(2)}s`);
      await wait(2800);
    }
  };

  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((e) => (heroVisible = e[0].isIntersecting), { threshold: 0.1 }).observe(hero);
  }
  runFlow();

  /* ---------- Hero: tiny background animations ---------- */
  const fx = $("#hero-fx");
  if (fx && hero && !reduceMotion) {
    const GRID = 56; // matches .hero__grid background-size
    const rand = (min, max) => min + Math.random() * (max - min);
    const small = window.innerWidth < 640;

    // 1. Twinkling points on grid intersections
    const placeDots = () => {
      $$(".fx-dot", fx).forEach((d) => d.remove());
      const cols = Math.floor(fx.clientWidth / GRID);
      const rows = Math.floor(fx.clientHeight / GRID);
      const count = small ? 10 : 22;
      for (let i = 0; i < count; i += 1) {
        const d = document.createElement("span");
        d.className = "fx-dot";
        d.style.left = `${Math.round(rand(1, cols)) * GRID}px`;
        d.style.top = `${Math.round(rand(1, rows)) * GRID}px`;
        d.style.setProperty("--t", `${rand(3, 6).toFixed(2)}s`);
        d.style.setProperty("--delay", `${rand(0, 6).toFixed(2)}s`);
        fx.appendChild(d);
      }
    };

    // 3. Specks drifting upward (created once, loop forever in CSS)
    const motes = small ? 10 : 22;
    for (let i = 0; i < motes; i += 1) {
      const m = document.createElement("span");
      m.className = `fx-mote${Math.random() < 0.35 ? " is-orange" : ""}`;
      m.style.left = `${rand(0, 100).toFixed(2)}%`;
      m.style.setProperty("--s", `${rand(1.5, 3.5).toFixed(1)}px`);
      m.style.setProperty("--dur", `${rand(10, 20).toFixed(1)}s`);
      m.style.setProperty("--delay", `${(-rand(0, 20)).toFixed(1)}s`);
      m.style.setProperty("--drift", `${rand(-40, 40).toFixed(0)}px`);
      m.style.setProperty("--rise", `${rand(300, 640).toFixed(0)}px`);
      m.style.setProperty("--o", rand(0.2, 0.55).toFixed(2));
      fx.appendChild(m);
    }

    // 2. Data streaks along grid lines, spawned every couple of seconds
    const spawnComet = () => {
      if (!heroVisible || document.hidden) return;
      const vertical = Math.random() < 0.4;
      const span = vertical ? fx.clientHeight : fx.clientWidth;
      const lines = Math.floor((vertical ? fx.clientWidth : fx.clientHeight) / GRID);
      if (lines < 1) return;
      const c = document.createElement("span");
      c.className = `fx-comet${vertical ? " fx-comet--v" : ""}`;
      c.style.setProperty("--pos", `${Math.round(rand(1, lines)) * GRID}px`);
      c.style.setProperty("--dist", `${span + 140}px`);
      c.style.setProperty("--dur", `${(span / rand(260, 420)).toFixed(2)}s`);
      c.addEventListener("animationend", () => c.remove());
      fx.appendChild(c);
    };

    placeDots();
    setTimeout(spawnComet, 600);
    setInterval(spawnComet, small ? 2600 : 1600);

    let fxWidth = fx.clientWidth;
    window.addEventListener("resize", () => {
      if (Math.abs(fx.clientWidth - fxWidth) > 80) {
        fxWidth = fx.clientWidth;
        placeDots();
      }
    });
  }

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
    { ok: "Daily backups scheduled · 7-day rolling" },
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

  initReveal();
});
