const CONFIG = {
  whatsappNumber: "94700000000",
  facebookUrl: "https://facebook.com/yourpage",
  brandEmail: "admin@axisedition.com",
};

const N8N_STACK_LABEL = "Ready-to-Use n8n + Ubuntu LTS + PostgreSQL 16 + Auto-SSL";

const TRANSLATIONS = {
  en: {
    pageTitle: "AXIS EDITION — Dedicated n8n Cloud VPS Servers in Sri Lanka",
    skipLink: "Skip to content",
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.how": "How It Works",
    "nav.faq": "FAQ",
    "nav.orderWa": "Order on WhatsApp",
    "hero.title": "Fast, Dedicated Cloud VPS & Ready-to-Use n8n Servers in Sri Lanka",
    "hero.subtitle":
      "Skip USD cards and complex Linux setup. Pay in LKR via Bank Transfer or LankaQR and get your own dedicated Europe (EU) server pre-configured with n8n, PostgreSQL, and automatic HTTPS.",
    "hero.ctaPrimary": "View Packages",
    "hero.ctaSecondary": "Chat on WhatsApp",
    "hero.specRegion": "Europe (EU) Region",
    "hero.specUbuntu": "Ubuntu Backed VPS",
    "hero.specTraffic": "Unlimited Network Traffic (In & Out)",
    "features.eyebrow": "Infrastructure & Stack",
    "features.title": "Built for Reliable Automation & Speed",
    "features.subtitle":
      "Dedicated European compute engineered for n8n workflows, bots, and automation pipelines—with zero USD billing headaches.",
    "features.card1Title": "100% Dedicated VPS",
    "features.card1Desc":
      "1 server per customer—never shared. Full resource isolation so no neighbor can slow down your workflows.",
    "features.card2Title": "Production n8n Stack",
    "features.card2Desc":
      "Pre-installed with Docker, n8n (stable), PostgreSQL 16, and Caddy reverse proxy with automatic Let's Encrypt SSL.",
    "features.card3Title": "Free Subdomain or Custom Domain",
    "features.card3Desc":
      "Get a ready HTTPS endpoint like <code>yourname.axisedition.com</code>, or connect your own domain with a single DNS A-record.",
    "features.card4Title": "Automated Daily Backups",
    "features.card4Desc":
      "Rolling 7-day automated PostgreSQL backups and UFW firewall protection configured out of the box.",
    "features.card5Title": "Local LKR Payments",
    "features.card5Desc":
      "Pay easily via Sri Lankan Bank Transfer or LankaQR. No international credit card required.",
    "features.card6Title": "Sri Lanka Timezone Ready",
    "features.card6Desc":
      "Pre-configured to <code>Asia/Colombo</code> so scheduled workflows and cron triggers run on exact local time.",
    "pricing.eyebrow": "Transparent Pricing",
    "pricing.title": "Simple Short-Term Packages (LKR)",
    "pricing.subtitle":
      "4 vCPU | 8 GB RAM | 100 GB SSD | Unlimited Traffic • Europe (EU) Region",
    "pricing.stackBanner":
      "Ready-to-Use n8n Stack Included — Ubuntu LTS + PostgreSQL 16 + Docker + Auto-SSL",
    "pricing.plan1Title": "1 Month",
    "pricing.plan1Badge": "Flexible Start",
    "pricing.plan1Rate": "Rs. 3,990 / month",
    "pricing.plan1Btn": "Order 1-Month Plan",
    "pricing.plan2Title": "2 Months",
    "pricing.plan2Badge": "Save Rs. 990",
    "pricing.plan2Rate": "Rs. 3,495 / month",
    "pricing.plan2Btn": "Order 2-Month Plan",
    "pricing.plan3Ribbon": "Best Value",
    "pricing.plan3Title": "3 Months",
    "pricing.plan3Badge": "Save Rs. 1,980",
    "pricing.plan3Rate": "Rs. 3,330 / month",
    "pricing.plan3Btn": "Order 3-Month Plan",
    "pricing.cardSubtitle": "Dedicated EU n8n VPS + PostgreSQL 16 & Auto-SSL",
    "pricing.feat1": "4 vCPU Cores • 8 GB RAM • 100 GB SSD",
    "pricing.feat2": "Unlimited Network Traffic (In & Out) • Europe (EU)",
    "pricing.feat3": "Ubuntu + n8n + Docker + Caddy SSL + Daily Backups",
    "pricing.note":
      "<strong>All-Inclusive n8n Setup:</strong> Pre-configured n8n + Auto-SSL included. Renewals stay at the same low server rate.",
    "usecases.eyebrow": "Use Cases",
    "usecases.title": "Best For",
    "usecases.card1": "WhatsApp & Telegram AI Bots",
    "usecases.card2": "Digital Marketing & Lead Automation (n8n)",
    "usecases.card3": "AI Agents, Webhooks & API Workflows (n8n)",
    "usecases.card4": "University Final-Year Projects & Labs",
    "how.eyebrow": "Simple Onboarding",
    "how.title": "How It Works",
    "how.subtitle":
      "Go from choosing a package to your own live HTTPS automation server in four quick steps.",
    "how.step1Title": "Select a Package",
    "how.step1Desc":
      "Pick your 1, 2, or 3-month plan and click Order to message us on WhatsApp.",
    "how.step2Title": "Verify & Pay in LKR",
    "how.step2Desc":
      "Complete a quick NIC verification and pay via local Bank Transfer or LankaQR.",
    "how.step3Title": "Fast Provisioning",
    "how.step3Desc":
      "We deploy your dedicated EU server, firewall, Auto-SSL, and n8n stack.",
    "how.step4Title": "Start Building",
    "how.step4Desc":
      "Receive your live <code>https://</code> link and create your own private owner account.",
    "how.p1Tag": "Interactive Plan Preview",
    "how.p1Title": "Choose Your Duration & Send Order",
    "how.p1Cta": "Order Selected Plan",
    "how.p2Tag": "100% Local Sri Lankan Payment",
    "how.p2Title": "Quick NIC Check & Instant LKR Transfer",
    "how.p2Qr": "LankaQR Scan",
    "how.p2Bank": "Local Bank Transfer",
    "how.p2NicTitle": "NIC Verification",
    "how.p2NicBadge": "Verified & Clean",
    "how.p2QrTitle": "LankaQR (LKR)",
    "how.p2BankTitle": "Sri Lankan Bank Transfer",
    "how.p2NoUsd": "No USD Card Needed",
    "how.p3Tag": "Automated Server Stack",
    "how.p3Title": "Dedicated EU Ubuntu + n8n Architecture",
    "how.p3Replay": "Replay",
    "how.p4Tag": "Live n8n Workspace",
    "how.p4Title": "Your Private HTTPS Automation Canvas",
    "how.p4Idle": "Click to simulate an execution",
    "how.p4Running": "Running workflow...",
    "how.p4Done": "Execution complete in 420ms",
    "how.p4Run": "Test Workflow",
    "how.stepLabel": "Step",
    "how.waPreviewTemplate": "Hi AXIS EDITION, I would like to order the {plan} n8n VPS Plan ({price}).",
    "faq.eyebrow": "Common Questions",
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "Do I need a USD card to buy?",
    "faq.a1": "No, 100% local LKR Bank Transfer or LankaQR.",
    "faq.q2": "Can I connect my own custom domain?",
    "faq.a2":
      "Yes, either use a free <code>yourname.axisedition.com</code> subdomain or point your own domain via one DNS A-record.",
    "faq.q3": "What does support cover?",
    "faq.a3":
      "We maintain server uptime, SSL, and container health. Building custom n8n workflows and third-party API debugging are handled by the client.",
    "faq.q4": "Why is the server hosted in Europe (EU)?",
    "faq.a4":
      "EU data centers give the highest RAM/CPU value per rupee and fast routing to global APIs like OpenAI, Gemini, Google, and Meta/WhatsApp.",
    "faq.q5": "Why is NIC verification required?",
    "faq.a5":
      "To keep our infrastructure clean and prevent abuse, spam, or illegal traffic.",
    "faq.q6": "What happens when my package expires?",
    "faq.a6":
      "We send a WhatsApp reminder 5 days before expiry so you can easily renew for 1, 2, or 3 months.",
    "cta.title": "Ready to Launch Your Dedicated n8n Server?",
    "cta.subtitle":
      "Get your Ubuntu-backed Europe n8n VPS in LKR—pre-configured with PostgreSQL 16 and automatic HTTPS.",
    "cta.btn": "Order via WhatsApp",
    "footer.notice":
      "Dedicated n8n VPS rental & setup service. Strictly no DDoS, phishing, spam, or illegal activity. NIC verification required.",
    "footer.facebook": "Facebook Page",
    "footer.whatsapp": "WhatsApp",
    "footer.euRegion": "Europe (EU) Servers",
    "footer.copyright": "© 2026 AXIS EDITION. All rights reserved.",
  },
  si: {
    pageTitle: "AXIS EDITION — ශ්‍රී ලංකාවේ Dedicated n8n Cloud VPS සර්වර්",
    skipLink: "අන්තර්ගතයට යන්න",
    "nav.features": "විශේෂාංග",
    "nav.pricing": "මිල ගණන්",
    "nav.how": "ක්‍රියාත්මක වන ආකාරය",
    "nav.faq": "ප්‍රශ්න සහ පිළිතුරු",
    "nav.orderWa": "WhatsApp හරහා ඇණවුම් කරන්න",
    "hero.title": "ශ්‍රී ලංකාවේ වේගවත්, Dedicated Cloud VPS සහ Ready-to-Use n8n සර්වර්",
    "hero.subtitle":
      "USD කාඩ්පත් සහ සංකීර්ණ Linux සැකසුම් මඟහරින්න. බැංකු හුවමාරු හෝ LankaQR හරහා රුපියල් (LKR) වලින් ගෙවා, n8n, PostgreSQL සහ ස්වයංක්‍රීය HTTPS සමඟ පෙර-සකසන ලද ඔබේම Europe (EU) සර්වරය ලබා ගන්න.",
    "hero.ctaPrimary": "පැකේජ බලන්න",
    "hero.ctaSecondary": "WhatsApp හරහා කතා කරන්න",
    "hero.specRegion": "යුරෝපීය (EU) කලාපය",
    "hero.specUbuntu": "Ubuntu පාදක VPS",
    "hero.specTraffic": "සීමාරහිත ජාල දත්ත (In & Out)",
    "features.eyebrow": "යටිතල පහසුකම්",
    "features.title": "විශ්වාසදායක ස්වයංක්‍රීයකරණය සහ වේගය සඳහා නිමවා ඇත",
    "features.subtitle":
      "USD ගෙවීම් කරදරයකින් තොරව n8n workflows, AI bots සහ automation සඳහාම සැකසූ Dedicated යුරෝපීය සර්වර්.",
    "features.card1Title": "100% Dedicated VPS",
    "features.card1Desc":
      "එක් පාරිභෝගිකයෙකුට එක් සර්වරයක් පමණි—කිසිවිටෙක බෙදා නොගනී. වෙනත් අයගේ භාවිතය නිසා ඔබේ workflows මන්දගාමී නොවේ.",
    "features.card2Title": "Production n8n Stack",
    "features.card2Desc":
      "Docker, n8n (stable), PostgreSQL 16 සහ ස්වයංක්‍රීය Let's Encrypt SSL සහිත Caddy reverse proxy පෙර-ස්ථාපනය කර ඇත.",
    "features.card3Title": "නොමිලේ Subdomain හෝ Custom Domain",
    "features.card3Desc":
      "<code>yourname.axisedition.com</code> වැනි සූදානම් HTTPS ලිපිනයක් ලබාගන්න, නැතහොත් තනි DNS A-record එකකින් ඔබේම domain එක සම්බන්ධ කරන්න.",
    "features.card4Title": "ස්වයංක්‍රීය දෛනික Backups",
    "features.card4Desc":
      "දින 7ක ස්වයංක්‍රීය PostgreSQL backups සහ UFW firewall ආරක්ෂාව මුල සිටම සකසා ඇත.",
    "features.card5Title": "දේශීය LKR ගෙවීම්",
    "features.card5Desc":
      "ශ්‍රී ලාංකික බැංකු හුවමාරු හෝ LankaQR හරහා පහසුවෙන් ගෙවන්න. ජාත්‍යන්තර ක්‍රෙඩිට් කාඩ්පත් අවශ්‍ය නොවේ.",
    "features.card6Title": "ශ්‍රී ලංකා වේලා කලාපයට සූදානම්",
    "features.card6Desc":
      "<code>Asia/Colombo</code> වේලා කලාපයට පෙර-සකසා ඇති බැවින් scheduled workflows සහ cron triggers නිවැරදි දේශීය වේලාවට ක්‍රියාත්මක වේ.",
    "pricing.eyebrow": "විනිවිද පෙනෙන මිල ගණන්",
    "pricing.title": "සරල කෙටි කාලීන පැකේජ (LKR)",
    "pricing.subtitle":
      "4 vCPU | 8 GB RAM | 100 GB SSD | සීමාරහිත දත්ත • Europe (EU) කලාපය",
    "pricing.stackBanner":
      "Ready-to-Use n8n Stack ඇතුළත් — Ubuntu LTS + PostgreSQL 16 + Docker + Auto-SSL",
    "pricing.plan1Title": "මාස 1",
    "pricing.plan1Badge": "නම්‍යශීලී ඇරඹුම",
    "pricing.plan1Rate": "රු. 3,990 / මාසයකට",
    "pricing.plan1Btn": "මාස 1 පැකේජය ඇණවුම් කරන්න",
    "pricing.plan2Title": "මාස 2",
    "pricing.plan2Badge": "රු. 990 ක් ඉතිරි කරන්න",
    "pricing.plan2Rate": "රු. 3,495 / මාසයකට",
    "pricing.plan2Btn": "මාස 2 පැකේජය ඇණවුම් කරන්න",
    "pricing.plan3Ribbon": "හොඳම වටිනාකම",
    "pricing.plan3Title": "මාස 3",
    "pricing.plan3Badge": "රු. 1,980 ක් ඉතිරි කරන්න",
    "pricing.plan3Rate": "රු. 3,330 / මාසයකට",
    "pricing.plan3Btn": "මාස 3 පැකේජය ඇණවුම් කරන්න",
    "pricing.cardSubtitle": "Dedicated EU n8n VPS + PostgreSQL 16 සහ Auto-SSL",
    "pricing.feat1": "4 vCPU Cores • 8 GB RAM • 100 GB SSD",
    "pricing.feat2": "සීමාරහිත ජාල දත්ත (In & Out) • Europe (EU)",
    "pricing.feat3": "Ubuntu + n8n + Docker + Caddy SSL + දෛනික Backups",
    "pricing.note":
      "<strong>සම්පූර්ණ n8n සැකසුම:</strong> පෙර-සකසන ලද n8n + Auto-SSL ඇතුළත් වේ. අලුත් කිරීම්ද එම අඩු මිලටම සිදුවේ.",
    "usecases.eyebrow": "භාවිතා කළ හැකි අවස්ථා",
    "usecases.title": "වඩාත් සුදුසු වන්නේ",
    "usecases.card1": "WhatsApp සහ Telegram AI Bots",
    "usecases.card2": "ඩිජිටල් අලෙවිකරණ සහ Lead Automation (n8n)",
    "usecases.card3": "AI Agents, Webhooks සහ API Workflows (n8n)",
    "usecases.card4": "විශ්වවිද්‍යාල අවසන් වසර ව්‍යාපෘති සහ Labs",
    "how.eyebrow": "සරල ආරම්භය",
    "how.title": "ක්‍රියාත්මක වන ආකාරය",
    "how.subtitle":
      "පැකේජයක් තෝරාගැනීමේ සිට ඔබේම සජීවී HTTPS automation සර්වරය දක්වා පියවර හතරකින්.",
    "how.step1Title": "පැකේජයක් තෝරන්න",
    "how.step1Desc":
      "ඔබේ මාස 1, 2 හෝ 3 පැකේජය තෝරා Order ක්ලික් කර WhatsApp හරහා අපට පණිවිඩයක් එවන්න.",
    "how.step2Title": "තහවුරු කර LKR වලින් ගෙවන්න",
    "how.step2Desc":
      "කෙටි NIC තහවුරු කිරීමක් සම්පූර්ණ කර දේශීය බැංකු හුවමාරු හෝ LankaQR හරහා ගෙවන්න.",
    "how.step3Title": "වේගවත් සැකසීම",
    "how.step3Desc":
      "අපි ඔබේ Dedicated EU සර්වරය, firewall, Auto-SSL සහ n8n stack එක සකසා දෙන්නෙමු.",
    "how.step4Title": "ගොඩනැගීම අරඹන්න",
    "how.step4Desc":
      "ඔබේ සජීවී <code>https://</code> ලිපිනය ලබාගෙන ඔබේම පෞද්ගලික owner ගිණුම සාදාගන්න.",
    "how.p1Tag": "පැකේජ පෙරදසුන",
    "how.p1Title": "කාලසීමාව තෝරා ඇණවුම එවන්න",
    "how.p1Cta": "තෝරාගත් පැකේජය ඇණවුම් කරන්න",
    "how.p2Tag": "100% දේශීය ශ්‍රී ලාංකික ගෙවීම්",
    "how.p2Title": "කෙටි NIC පරීක්ෂාව සහ ක්ෂණික LKR ගෙවීම",
    "how.p2Qr": "LankaQR ස්කෑන්",
    "how.p2Bank": "දේශීය බැංකු හුවමාරු",
    "how.p2NicTitle": "NIC තහවුරු කිරීම",
    "how.p2NicBadge": "තහවුරු කළ ආරක්ෂිත ජාලය",
    "how.p2QrTitle": "LankaQR (LKR)",
    "how.p2BankTitle": "ශ්‍රී ලාංකික බැංකු හුවමාරු",
    "how.p2NoUsd": "USD කාඩ්පත් අවශ්‍ය නැත",
    "how.p3Tag": "ස්වයංක්‍රීය සර්වර් පද්ධතිය",
    "how.p3Title": "Dedicated EU Ubuntu + n8n සැකැස්ම",
    "how.p3Replay": "නැවත බලන්න",
    "how.p4Tag": "සජීවී n8n වැඩබිම",
    "how.p4Title": "ඔබේම පෞද්ගලික HTTPS Automation Canvas",
    "how.p4Idle": "ක්‍රියාත්මක වන අයුරු බැලීමට ක්ලික් කරන්න",
    "how.p4Running": "Workflow ක්‍රියාත්මක වෙමින් පවතී...",
    "how.p4Done": "මිලි තත්පර 420 කින් සාර්ථකව නිමවිය",
    "how.p4Run": "Workflow පරීක්ෂා කරන්න",
    "how.stepLabel": "පියවර",
    "how.waPreviewTemplate": "ආයුබෝවන් AXIS EDITION, මම {plan} n8n VPS පැකේජය ({price}) ඇණවුම් කිරීමට කැමතියි.",
    "faq.eyebrow": "බහුලව අසන ප්‍රශ්න",
    "faq.title": "නිතර අසන ප්‍රශ්න",
    "faq.q1": "මිලදී ගැනීමට USD කාඩ්පතක් අවශ්‍යද?",
    "faq.a1": "නැත, 100% දේශීය LKR බැංකු හුවමාරු හෝ LankaQR හරහා ගෙවිය හැක.",
    "faq.q2": "මගේම custom domain එකක් සම්බන්ධ කළ හැකිද?",
    "faq.a2":
      "ඔව්, නොමිලේ ලැබෙන <code>yourname.axisedition.com</code> subdomain එකක් භාවිතා කිරීමට හෝ තනි DNS A-record එකකින් ඔබේම domain එක සම්බන්ධ කිරීමට හැක.",
    "faq.q3": "සහය (Support) යටතට අයත් වන්නේ මොනවාද?",
    "faq.a3":
      "සර්වරයේ uptime, SSL සහ container සෞඛ්‍යය අප විසින් නඩත්තු කරනු ලැබේ. පෞද්ගලික n8n workflows නිර්මාණය සහ third-party API debugging පාරිභෝගිකයා විසින් සිදු කළ යුතුය.",
    "faq.q4": "සර්වරය Europe (EU) කලාපයේ පිහිටා ඇත්තේ ඇයි?",
    "faq.a4":
      "EU දත්ත මධ්‍යස්ථාන මගින් රුපියලට ඉහළම RAM/CPU වටිනාකමක් ලැබෙන අතර OpenAI, Gemini, Google සහ Meta/WhatsApp වැනි ගෝලීය APIs වෙත වේගවත් සම්බන්ධතාවයක් ලබාදේ.",
    "faq.q5": "NIC තහවුරු කිරීම අවශ්‍ය ඇයි?",
    "faq.a5":
      "අපගේ යටිතල පහසුකම් පිරිසිදුව තබා ගැනීමට සහ අනිසි භාවිතය, spam හෝ නීතිවිරෝධී ක්‍රියා වැළැක්වීමටය.",
    "faq.q6": "පැකේජ කාලය අවසන් වූ විට කුමක් සිදුවේද?",
    "faq.a6":
      "කාලය අවසන් වීමට දින 5කට පෙර අපි WhatsApp මගින් මතක් කිරීමක් එවන්නෙමු. එවිට මාස 1, 2 හෝ 3 සඳහා පහසුවෙන් අලුත් කළ හැක.",
    "cta.title": "ඔබේ Dedicated n8n සර්වරය ආරම්භ කිරීමට සූදානම්ද?",
    "cta.subtitle":
      "PostgreSQL 16 සහ ස්වයංක්‍රීය HTTPS සමඟ පෙර-සකසන ලද ඔබේ Ubuntu පාදක යුරෝපීය n8n VPS එක LKR වලින් ලබාගන්න.",
    "cta.btn": "WhatsApp හරහා ඇණවුම් කරන්න",
    "footer.notice":
      "Dedicated n8n VPS කුලී සහ සැකසුම් සේවාව. DDoS, phishing, spam හෝ නීතිවිරෝධී ක්‍රියා සපුරා තහනම්. NIC තහවුරු කිරීම අවශ්‍ය වේ.",
    "footer.facebook": "Facebook පිටුව",
    "footer.whatsapp": "WhatsApp",
    "footer.euRegion": "Europe (EU) සර්වර්",
    "footer.copyright": "© 2026 AXIS EDITION. සියලුම හිමිකම් ඇවිරිණි.",
  },
};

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

  // 4. Language Switcher (English / Sinhala)
  const langToggleBtn = document.getElementById("lang-toggle");
  let currentLang = "en";

  const applyLanguage = (lang) => {
    currentLang = lang === "si" ? "si" : "en";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.setAttribute("lang", currentLang);
    if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((badge) => {
      badge.classList.toggle("is-active", badge.getAttribute("data-lang-label") === currentLang);
    });

    if (typeof refreshHowItWorksLabels === "function") {
      refreshHowItWorksLabels();
    }

    try {
      localStorage.setItem("axis_lang", currentLang);
    } catch {
      // Ignore storage errors
    }
  };

  let refreshHowItWorksLabels = null;
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("axis_lang") || "en";
  } catch {
    savedLang = "en";
  }
  applyLanguage(savedLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "si" : "en");
    });
  }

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

  // 7B. Interactive How It Works Pipeline & Diagrams
  const initHowItWorksInteractive = () => {
    const stepButtons = Array.from(document.querySelectorAll("[data-how-step]"));
    const panels = Array.from(document.querySelectorAll("[data-how-panel]"));
    const counterEl = document.getElementById("how-stage-counter");
    const prevBtn = document.getElementById("how-prev-btn");
    const nextBtn = document.getElementById("how-next-btn");

    if (stepButtons.length === 0 || panels.length === 0) return;

    let activeStep = 1;
    let previewPlan = "3-Month";
    let previewPrice = "Rs. 9,990";
    let payMode = "qr";
    let provisionTimers = [];
    let workflowTimers = [];

    const waPreviewEl = document.getElementById("diagram-wa-preview-text");
    const orderPreviewBtn = document.getElementById("diagram-order-now");
    const planPills = document.querySelectorAll("[data-preview-plan]");
    const payPills = document.querySelectorAll("[data-pay-mode]");
    const qrGraphic = document.getElementById("diagram-qr-graphic");
    const bankGraphic = document.getElementById("diagram-bank-graphic");
    const payTitleEl = document.getElementById("diagram-pay-title");
    const provisionLines = Array.from(document.querySelectorAll(".provision-line"));
    const replayProvBtn = document.getElementById("replay-provision-btn");
    const wfNodes = Array.from(document.querySelectorAll("[data-wf-node]"));
    const testWfBtn = document.getElementById("test-workflow-btn");
    const wfStatusEl = document.getElementById("wf-status-text");

    const updateCounter = () => {
      if (!counterEl) return;
      const stepLabel = TRANSLATIONS[currentLang]["how.stepLabel"] || "Step";
      counterEl.textContent = `${stepLabel} 0${activeStep} / 0${stepButtons.length}`;
    };

    const updateWaPreview = () => {
      if (!waPreviewEl) return;
      const tpl =
        TRANSLATIONS[currentLang]["how.waPreviewTemplate"] ||
        "Hi AXIS EDITION, I would like to order the {plan} n8n VPS Plan ({price}).";
      waPreviewEl.textContent = tpl
        .replace("{plan}", previewPlan)
        .replace("{price}", previewPrice);
    };

    const updatePayPreview = () => {
      if (qrGraphic) qrGraphic.hidden = payMode !== "qr";
      if (bankGraphic) bankGraphic.hidden = payMode !== "bank";
      if (payTitleEl) {
        const key = payMode === "qr" ? "how.p2QrTitle" : "how.p2BankTitle";
        payTitleEl.textContent = TRANSLATIONS[currentLang][key] || payTitleEl.textContent;
      }
    };

    const runProvisionAnimation = () => {
      provisionTimers.forEach((id) => clearTimeout(id));
      provisionTimers = [];

      provisionLines.forEach((line) => line.classList.remove("is-done"));
      provisionLines.forEach((line, index) => {
        const timerId = setTimeout(() => {
          line.classList.add("is-done");
        }, 120 + index * 320);
        provisionTimers.push(timerId);
      });
    };

    const resetWorkflowSimulation = () => {
      workflowTimers.forEach((id) => clearTimeout(id));
      workflowTimers = [];
      wfNodes.forEach((node) => node.classList.remove("is-running"));
      if (wfStatusEl) {
        wfStatusEl.textContent = TRANSLATIONS[currentLang]["how.p4Idle"];
      }
    };

    const runWorkflowSimulation = () => {
      resetWorkflowSimulation();
      if (wfStatusEl) {
        wfStatusEl.textContent = TRANSLATIONS[currentLang]["how.p4Running"];
      }
      wfNodes.forEach((node, index) => {
        const t = setTimeout(() => {
          wfNodes.forEach((n) => n.classList.remove("is-running"));
          node.classList.add("is-running");
        }, index * 360);
        workflowTimers.push(t);
      });

      const doneTimer = setTimeout(() => {
        wfNodes.forEach((n) => n.classList.remove("is-running"));
        if (wfStatusEl) {
          wfStatusEl.textContent = TRANSLATIONS[currentLang]["how.p4Done"];
        }
      }, wfNodes.length * 360 + 260);
      workflowTimers.push(doneTimer);
    };

    const setActiveStep = (stepNumber) => {
      activeStep = Math.max(1, Math.min(stepButtons.length, Number(stepNumber) || 1));

      stepButtons.forEach((btn) => {
        const isMatch = Number(btn.dataset.howStep) === activeStep;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });

      panels.forEach((panel) => {
        const isMatch = Number(panel.dataset.howPanel) === activeStep;
        panel.hidden = !isMatch;
        panel.classList.toggle("is-active", isMatch);
      });

      updateCounter();

      if (activeStep === 3) {
        runProvisionAnimation();
      }
      if (activeStep === 4) {
        resetWorkflowSimulation();
      }
    };

    stepButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        setActiveStep(btn.dataset.howStep);
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          const next = stepButtons[(idx + 1) % stepButtons.length];
          next.focus();
          setActiveStep(next.dataset.howStep);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = stepButtons[(idx - 1 + stepButtons.length) % stepButtons.length];
          prev.focus();
          setActiveStep(prev.dataset.howStep);
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const prevStep = activeStep <= 1 ? stepButtons.length : activeStep - 1;
        setActiveStep(prevStep);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextStep = activeStep >= stepButtons.length ? 1 : activeStep + 1;
        setActiveStep(nextStep);
      });
    }

    planPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        previewPlan = pill.dataset.previewPlan || "3-Month";
        previewPrice = pill.dataset.previewPrice || "Rs. 9,990";
        planPills.forEach((p) => p.classList.toggle("is-selected", p === pill));
        updateWaPreview();
      });
    });

    if (orderPreviewBtn) {
      orderPreviewBtn.addEventListener("click", () => {
        const message = [
          "Hi AXIS EDITION, I would like to order a Dedicated n8n Cloud VPS:",
          `• Plan: ${previewPlan} Plan (${previewPrice})`,
          `• Stack: ${N8N_STACK_LABEL}`,
          "• Region: Europe (EU) | Unlimited Network Traffic (In & Out)",
          "Please share NIC verification and LKR payment details.",
        ].join("\n");
        window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      });
    }

    payPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        payMode = pill.dataset.payMode === "bank" ? "bank" : "qr";
        payPills.forEach((p) => p.classList.toggle("is-selected", p === pill));
        updatePayPreview();
      });
    });

    if (replayProvBtn) {
      replayProvBtn.addEventListener("click", runProvisionAnimation);
    }

    if (testWfBtn) {
      testWfBtn.addEventListener("click", runWorkflowSimulation);
    }

    refreshHowItWorksLabels = () => {
      updateCounter();
      updateWaPreview();
      updatePayPreview();
      resetWorkflowSimulation();
    };

    setActiveStep(1);
    updateWaPreview();
    updatePayPreview();
  };

  initHowItWorksInteractive();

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

  // 10. Interactive Hero Background Animations (Supports network | circuit | wave | hex)
  const initHeroBackground = () => {
    const heroSection = document.getElementById("hero");
    const canvas = document.getElementById("hero-network-canvas");
    const circuitRings = document.querySelector(".circuit-rings");
    if (!heroSection || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const variant = heroSection.dataset.heroVariant || "network";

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

    // Variant state containers
    let nodes = [];
    let edges = [];
    let packets = [];
    let traces = [];
    let circuitPackets = [];
    let hexCells = [];
    let waveOrbs = [];
    let globePoints = [];
    let globeArcs = [];
    let globeYaw = 0;
    let globePitch = 0.28;
    let radarBlips = [];
    let radarAngle = 0;
    let matrixCols = [];
    let matrixPulseRow = -1;
    let constParticles = [];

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

    /* ----------------------------------------------------------------------
       Variant 2: "circuit" (index2.html) — Orthogonal Cloud Bus & Telemetry
       ---------------------------------------------------------------------- */
    const CIRCUIT_TAGS = ["EU-VPS", "n8n:5678", "PG:16", "TLS 1.3", "DOCKER", "UBUNTU", "HTTPS"];

    const createCircuitTopology = () => {
      const grid = 40;
      const count = width < 640 ? 12 : 22;
      traces = [];
      circuitPackets = [];

      for (let i = 0; i < count; i += 1) {
        const startX = Math.round((Math.random() * width) / grid) * grid;
        const startY = Math.round((Math.random() * height) / grid) * grid;
        const pts = [{ x: startX, y: startY }];
        let curX = startX;
        let curY = startY;
        const segments = 3 + Math.floor(Math.random() * 3);
        let horiz = Math.random() > 0.5;

        for (let s = 0; s < segments; s += 1) {
          const step = (2 + Math.floor(Math.random() * 4)) * grid * (Math.random() > 0.5 ? 1 : -1);
          if (horiz) {
            curX = Math.max(20, Math.min(width - 20, curX + step));
          } else {
            curY = Math.max(20, Math.min(height - 20, curY + step));
          }
          pts.push({ x: curX, y: curY });
          horiz = !horiz;
        }

        // Compute total path length for uniform packet speed
        let totalLen = 0;
        for (let k = 0; k < pts.length - 1; k += 1) {
          totalLen += Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
        }
        if (totalLen < 60) continue;

        traces.push({
          pts,
          totalLen,
          glow: 0,
          isN8n: i % 3 === 0,
          label: i % 3 === 0 ? CIRCUIT_TAGS[i % CIRCUIT_TAGS.length] : null,
        });
      }

      for (let i = 0; i < Math.min(traces.length, 10); i += 1) {
        circuitPackets.push({
          traceIdx: i % traces.length,
          dist: Math.random() * traces[i % traces.length].totalLen,
          speed: 1.4 + Math.random() * 1.4,
        });
      }
    };

    const pointAlongTrace = (trace, dist) => {
      let remaining = dist;
      for (let i = 0; i < trace.pts.length - 1; i += 1) {
        const a = trace.pts[i];
        const b = trace.pts[i + 1];
        const segLen = Math.hypot(b.x - a.x, b.y - a.y);
        if (remaining <= segLen || i === trace.pts.length - 2) {
          const t = segLen > 0 ? Math.min(1, remaining / segLen) : 0;
          return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        }
        remaining -= segLen;
      }
      return trace.pts[0];
    };

    /* ----------------------------------------------------------------------
       Variant 3: "wave" (index3.html) — 3D Automation Wave Ribbons & Tech Orbs
       ---------------------------------------------------------------------- */
    const createWaveTopology = () => {
      const orbColors = ["orangeRgb", "n8nRgb", "dockerRgb", "pgRgb", "ubuntuRgb"];
      const orbCount = width < 640 ? 10 : 18;
      waveOrbs = [];
      for (let i = 0; i < orbCount; i += 1) {
        waveOrbs.push({
          u: (i + 0.5) / orbCount,
          ribbonIdx: i % 5,
          radius: 4 + (i % 3) * 2,
          colorKey: orbColors[i % orbColors.length],
          pulse: 0,
        });
      }
    };

    /* ----------------------------------------------------------------------
       Variant 4: "hex" (index4.html) — Isolated VPS Hex-Cluster Matrix
       ---------------------------------------------------------------------- */
    const createHexTopology = () => {
      const r = width < 640 ? 28 : 34;
      const hexW = Math.sqrt(3) * r;
      const rowH = r * 1.5;
      const cols = Math.ceil(width / hexW) + 2;
      const rows = Math.ceil(height / rowH) + 2;

      hexCells = [];
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x = col * hexW + (row % 2 === 1 ? hexW / 2 : 0) - hexW * 0.5;
          const y = row * rowH - r * 0.3;
          hexCells.push({
            x,
            y,
            r: r - 2.5,
            glow: Math.random() > 0.92 ? 0.8 : 0,
            isN8nCell: (row + col) % 7 === 0,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const drawHexagon = (cx, cy, radius) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + radius * Math.cos(angle);
        const py = cy + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    /* ----------------------------------------------------------------------
       Variant 5: "globe" (index5.html) — 3D EU <-> LK Cloud Globe & Data Arcs
       ---------------------------------------------------------------------- */
    const createGlobeTopology = () => {
      const total = width < 640 ? 110 : 185;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      globePoints = [];
      for (let i = 0; i < total; i += 1) {
        const y = 1 - (i / (total - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        globePoints.push({
          x: Math.cos(theta) * r,
          y,
          z: Math.sin(theta) * r,
          isHub: i % 19 === 0,
          isN8n: i % 29 === 0,
        });
      }

      globeArcs = [];
      const hubIndices = globePoints
        .map((pt, idx) => (pt.isHub ? idx : -1))
        .filter((idx) => idx >= 0);
      for (let i = 0; i < Math.min(8, hubIndices.length); i += 1) {
        const from = hubIndices[i];
        const to = hubIndices[(i + 3) % hubIndices.length];
        globeArcs.push({
          from,
          to,
          progress: Math.random(),
          speed: 0.008 + Math.random() * 0.007,
        });
      }
    };

    const projectGlobePoint = (pt, radius, cx, cy, yaw, pitch) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = pt.y * cosP - z1 * sinP;
      const z2 = pt.y * sinP + z1 * cosP;

      return {
        x: cx + x1 * radius,
        y: cy + y2 * radius,
        z: z2,
      };
    };

    /* ----------------------------------------------------------------------
       Variant 6: "radar" (index6.html) — Live Cloud Uptime Radar & Ping Sweep
       ---------------------------------------------------------------------- */
    const createRadarTopology = () => {
      const blipCount = width < 640 ? 12 : 22;
      const maxR = Math.min(width, height) * 0.44;
      radarBlips = [];
      for (let i = 0; i < blipCount; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = (0.2 + Math.random() * 0.78) * maxR;
        radarBlips.push({
          angle,
          dist,
          glow: Math.random() * 0.6,
          isN8n: i % 3 === 0,
        });
      }
    };

    /* ----------------------------------------------------------------------
       Variant 7: "matrix" (index7.html) — Cloud Telemetry Fiber Streams
       ---------------------------------------------------------------------- */
    const TELEMETRY_TOKENS = [
      "n8n",
      "EU",
      "SSL",
      "200",
      "VPS",
      "POST",
      "PG16",
      "SYNC",
      "TLS",
      "API",
    ];

    const createMatrixTopology = () => {
      const colStep = width < 640 ? 44 : 52;
      const count = Math.ceil(width / colStep);
      matrixCols = [];
      for (let i = 0; i < count; i += 1) {
        matrixCols.push({
          x: i * colStep + colStep * 0.5,
          y: Math.random() * height,
          speed: 0.9 + Math.random() * 1.35,
          len: 5 + Math.floor(Math.random() * 5),
          tokenIdx: i % TELEMETRY_TOKENS.length,
          isN8n: i % 4 === 0,
        });
      }
    };

    /* ----------------------------------------------------------------------
       Variant 8: "constellation" (index8.html) — Magnetic Gravity Particle Mesh
       ---------------------------------------------------------------------- */
    const createConstellationTopology = () => {
      const count = width < 640 ? 32 : 58;
      constParticles = [];
      for (let i = 0; i < count; i += 1) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        constParticles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: 2 + (i % 3) * 0.9,
          isN8n: i % 5 === 0,
          isOrange: i % 3 === 0,
          glow: 0,
        });
      }
    };

    /* ----------------------------------------------------------------------
       Master Topology, Update, and Render Dispatch
       ---------------------------------------------------------------------- */
    const rebuildVariant = () => {
      if (variant === "circuit") createCircuitTopology();
      else if (variant === "wave") createWaveTopology();
      else if (variant === "hex") createHexTopology();
      else if (variant === "globe") createGlobeTopology();
      else if (variant === "radar") createRadarTopology();
      else if (variant === "matrix") createMatrixTopology();
      else if (variant === "constellation") createConstellationTopology();
      else createNetworkTopology();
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
        rebuildVariant();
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

      if (variant === "circuit") {
        for (let i = 0; i < traces.length; i += 1) {
          const tr = traces[i];
          tr.glow = Math.max(0, tr.glow - 0.025);
          if (pointer.active) {
            for (let k = 0; k < tr.pts.length; k += 1) {
              if (Math.hypot(pointer.x - tr.pts[k].x, pointer.y - tr.pts[k].y) < 130) {
                tr.glow = Math.max(tr.glow, 0.85);
              }
            }
          }
        }
        for (let i = 0; i < circuitPackets.length; i += 1) {
          const pkt = circuitPackets[i];
          const tr = traces[pkt.traceIdx];
          if (!tr) continue;
          pkt.dist += pkt.speed * motionScale;
          if (pkt.dist >= tr.totalLen) {
            pkt.dist = 0;
            pkt.traceIdx = Math.floor(Math.random() * traces.length);
          }
        }
        return;
      }

      if (variant === "wave") {
        for (let i = 0; i < waveOrbs.length; i += 1) {
          waveOrbs[i].pulse = Math.max(0, waveOrbs[i].pulse - 0.02);
        }
        return;
      }

      if (variant === "hex") {
        if (tick % 24 === 0 && hexCells.length > 0) {
          const randomCell = hexCells[Math.floor(Math.random() * hexCells.length)];
          randomCell.glow = Math.max(randomCell.glow, 0.75);
        }
        for (let i = 0; i < hexCells.length; i += 1) {
          const cell = hexCells[i];
          cell.glow = Math.max(0, cell.glow - 0.015);
          if (pointer.active) {
            const dist = Math.hypot(pointer.x - cell.x, pointer.y - cell.y);
            if (dist < 140) {
              cell.glow = Math.max(cell.glow, (1 - dist / 140) * 0.95);
            }
          }
        }
        return;
      }

      if (variant === "globe") {
        globeYaw += (0.0045 + (pointer.active ? pointer.normX * 0.012 : 0)) * motionScale;
        const targetPitch = 0.28 + (pointer.active ? pointer.normY * 0.38 : 0);
        globePitch += (targetPitch - globePitch) * 0.06;

        for (let i = 0; i < globeArcs.length; i += 1) {
          globeArcs[i].progress =
            (globeArcs[i].progress + globeArcs[i].speed * motionScale) % 1;
        }
        return;
      }

      if (variant === "radar") {
        radarAngle = (radarAngle + 0.022 * motionScale) % (Math.PI * 2);
        for (let i = 0; i < radarBlips.length; i += 1) {
          const b = radarBlips[i];
          let diff = radarAngle - b.angle;
          while (diff < 0) diff += Math.PI * 2;
          while (diff >= Math.PI * 2) diff -= Math.PI * 2;
          if (diff < 0.08) {
            b.glow = 1;
          } else {
            b.glow = Math.max(0, b.glow - 0.012);
          }
        }
        return;
      }

      if (variant === "matrix") {
        if (matrixPulseRow >= 0) {
          matrixPulseRow += 7 * motionScale;
          if (matrixPulseRow > height + 60) matrixPulseRow = -1;
        }
        for (let i = 0; i < matrixCols.length; i += 1) {
          const col = matrixCols[i];
          col.y += col.speed * motionScale;
          if (col.y - col.len * 22 > height) {
            col.y = -20;
            col.tokenIdx = (col.tokenIdx + 1) % TELEMETRY_TOKENS.length;
          }
        }
        return;
      }

      if (variant === "constellation") {
        for (let i = 0; i < constParticles.length; i += 1) {
          const p = constParticles[i];
          p.x += p.vx * motionScale;
          p.y += p.vy * motionScale;

          if (p.x < 10 || p.x > width - 10) p.vx *= -1;
          if (p.y < 10 || p.y > height - 10) p.vy *= -1;
          p.x = Math.max(10, Math.min(width - 10, p.x));
          p.y = Math.max(10, Math.min(height - 10, p.y));

          p.glow = Math.max(0, p.glow - 0.02);
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 18 && dist < 190) {
              const pull = (1 - dist / 190) * 0.025;
              p.x += dx * pull;
              p.y += dy * pull;
              p.glow = Math.max(p.glow, 1 - dist / 190);
            }
          }
        }
        return;
      }

      // Default: "network"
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

    const drawCircuitScene = (palette) => {
      // Subtle isometric/PCB dot grid
      const step = 40;
      ctx.fillStyle = `rgba(${palette.neutralRgb}, 0.08)`;
      for (let x = 0; x < width; x += step) {
        for (let y = 0; y < height; y += step) {
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      // Orthogonal traces & corner vias
      for (let i = 0; i < traces.length; i += 1) {
        const tr = traces[i];
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let k = 1; k < tr.pts.length; k += 1) {
          ctx.lineTo(tr.pts[k].x, tr.pts[k].y);
        }
        const rgb = tr.isN8n ? palette.n8nRgb : palette.orangeRgb;
        ctx.strokeStyle =
          tr.glow > 0.1
            ? `rgba(${rgb}, ${0.22 + tr.glow * 0.45})`
            : `rgba(${palette.neutralRgb}, 0.12)`;
        ctx.lineWidth = tr.glow > 0.1 ? 1.8 : 1.15;
        ctx.stroke();

        // Corner vias
        for (let k = 0; k < tr.pts.length; k += 1) {
          ctx.beginPath();
          ctx.arc(tr.pts[k].x, tr.pts[k].y, k === 0 || k === tr.pts.length - 1 ? 3.2 : 2, 0, Math.PI * 2);
          ctx.fillStyle =
            tr.glow > 0.1
              ? `rgba(${rgb}, ${0.45 + tr.glow * 0.45})`
              : `rgba(${palette.neutralRgb}, 0.2)`;
          ctx.fill();
        }

        // Subtle telemetry pill at endpoint
        if (tr.label) {
          const end = tr.pts[tr.pts.length - 1];
          ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
          const tw = ctx.measureText(tr.label).width + 12;
          drawRoundedRect(end.x, end.y - 14, tw, 18, 5);
          ctx.fillStyle = palette.cardFill;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle =
            tr.glow > 0.1 ? `rgba(${palette.n8nRgb}, 0.65)` : `rgba(${palette.neutralRgb}, 0.16)`;
          ctx.stroke();
          ctx.fillStyle =
            tr.glow > 0.1 ? `rgba(${palette.n8nRgb}, 0.95)` : `rgba(${palette.neutralRgb}, 0.55)`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(tr.label, end.x, end.y - 14);
        }
      }

      // Fast orthogonal packets
      for (let i = 0; i < circuitPackets.length; i += 1) {
        const pkt = circuitPackets[i];
        const tr = traces[pkt.traceIdx];
        if (!tr) continue;
        const head = pointAlongTrace(tr, pkt.dist);
        const tail = pointAlongTrace(tr, Math.max(0, pkt.dist - 22));
        const rgb = tr.isN8n ? palette.n8nRgb : palette.orangeRgb;

        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.strokeStyle = `rgba(${rgb}, 0.78)`;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 1)`;
        ctx.fill();
      }

      // Cursor proximity ring
      if (pointer.active) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 65, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.orangeRgb}, 0.18)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      drawRipples(palette);
    };

    const drawWaveScene = (palette) => {
      const ribbonCount = 5;
      const t = tick * (prefersReducedMotion ? 0.006 : 0.016);
      const tiltY = pointer.active ? pointer.normY * 26 : 0;
      const tiltX = pointer.active ? pointer.normX * 18 : 0;

      const getWaveY = (u, rIdx) => {
        const base = height * (0.22 + rIdx * 0.15) + tiltY * ((rIdx - 2) * 0.28);
        const amp = 22 + rIdx * 6;
        const freq = 2.4 + rIdx * 0.35;
        let y = base + Math.sin(u * Math.PI * freq + t + rIdx * 0.9) * amp;
        y += Math.cos(u * Math.PI * 1.4 - t * 0.7 + rIdx) * 10;

        if (pointer.active) {
          const px = u * width;
          const dist = Math.hypot(px - pointer.x, y - pointer.y);
          if (dist < 180) {
            y += ((y - pointer.y) / Math.max(dist, 20)) * (1 - dist / 180) * 26;
          }
        }
        return y;
      };

      // Flowing automation wave ribbons
      for (let r = 0; r < ribbonCount; r += 1) {
        ctx.beginPath();
        const steps = 48;
        for (let s = 0; s <= steps; s += 1) {
          const u = s / steps;
          const x = u * width + tiltX * ((r - 2) * 0.22);
          const y = getWaveY(u, r);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const isOrange = r % 2 === 0;
        ctx.strokeStyle = isOrange
          ? `rgba(${palette.orangeRgb}, 0.24)`
          : `rgba(${palette.n8nRgb}, 0.2)`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Traveling tech orbs along ribbons
      for (let i = 0; i < waveOrbs.length; i += 1) {
        const orb = waveOrbs[i];
        orb.u = (orb.u + (prefersReducedMotion ? 0.0004 : 0.0012)) % 1;
        const x = orb.u * width + tiltX * ((orb.ribbonIdx - 2) * 0.22);
        const y = getWaveY(orb.u, orb.ribbonIdx);
        const rgb = palette[orb.colorKey] || palette.orangeRgb;

        if (pointer.active) {
          const d = Math.hypot(pointer.x - x, pointer.y - y);
          if (d < 150) {
            orb.pulse = Math.max(orb.pulse, 1 - d / 150);
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(x, y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 150) * 0.35})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, orb.radius + orb.pulse * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${0.18 + orb.pulse * 0.35})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, orb.radius * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.9)`;
        ctx.fill();
      }

      drawRipples(palette);
    };

    const drawHexScene = (palette) => {
      for (let i = 0; i < hexCells.length; i += 1) {
        const cell = hexCells[i];
        const ambient = 0.03 + 0.025 * Math.sin(tick * 0.02 + cell.phase);
        const g = cell.glow;
        const rgb = cell.isN8nCell ? palette.n8nRgb : palette.orangeRgb;

        drawHexagon(cell.x, cell.y, cell.r);
        if (g > 0.06) {
          ctx.fillStyle = `rgba(${rgb}, ${g * 0.14})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${rgb}, ${0.18 + g * 0.52})`;
          ctx.lineWidth = 1.4;
        } else {
          ctx.strokeStyle = `rgba(${palette.neutralRgb}, ${0.06 + ambient})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        if (cell.isN8nCell && g > 0.25) {
          drawMiniN8nMark(cell.x, cell.y, `rgba(${palette.n8nRgb}, ${g})`, palette.dotFill);
        }
      }

      drawRipples(palette);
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

    const drawGlobeScene = (palette) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width * 0.42, height * 0.46, 260);

      // Outer atmospheric sphere outline
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${palette.neutralRgb}, 0.1)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const projected = globePoints.map((pt) =>
        projectGlobePoint(pt, radius, cx, cy, globeYaw, globePitch)
      );

      // Connect front-facing hub points subtly
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.z < -0.1) continue;
        const depthAlpha = (a.z + 1) * 0.5;
        const src = globePoints[i];

        let hoverBoost = 0;
        if (pointer.active) {
          const d = Math.hypot(pointer.x - a.x, pointer.y - a.y);
          if (d < 130) hoverBoost = 1 - d / 130;
        }

        if (src.isN8n || hoverBoost > 0.25) {
          const rgb = src.isN8n ? palette.n8nRgb : palette.orangeRgb;
          ctx.beginPath();
          ctx.arc(a.x, a.y, 2.8 + hoverBoost * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${0.35 + depthAlpha * 0.5})`;
          ctx.fill();
        } else if (src.isHub) {
          ctx.beginPath();
          ctx.arc(a.x, a.y, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${palette.orangeRgb}, ${0.35 + depthAlpha * 0.45})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${palette.neutralRgb}, ${0.08 + depthAlpha * 0.22})`;
          ctx.fill();
        }
      }

      // Curved EU <-> LK data arcs over globe surface
      for (let i = 0; i < globeArcs.length; i += 1) {
        const arc = globeArcs[i];
        const a = projected[arc.from];
        const b = projected[arc.to];
        if (!a || !b) continue;

        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        const dx = midX - cx;
        const dy = midY - cy;
        const ctrlX = cx + dx * 1.48;
        const ctrlY = cy + dy * 1.48;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
        ctx.strokeStyle = `rgba(${palette.orangeRgb}, 0.24)`;
        ctx.lineWidth = 1.3;
        ctx.stroke();

        const t = arc.progress;
        const omt = 1 - t;
        const px = omt * omt * a.x + 2 * omt * t * ctrlX + t * t * b.x;
        const py = omt * omt * a.y + 2 * omt * t * ctrlY + t * t * b.y;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.orangeRgb}, 0.95)`;
        ctx.fill();
      }

      drawRipples(palette);
    };

    const drawRadarScene = (palette) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.46;

      // Range rings & crosshairs
      for (let r = 1; r <= 4; r += 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR * r) / 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.neutralRgb}, 0.09)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.strokeStyle = `rgba(${palette.neutralRgb}, 0.06)`;
      ctx.stroke();

      // Rotating radar sweep wedge
      const sweepSpan = 0.55;
      for (let s = 0; s < 10; s += 1) {
        const a0 = radarAngle - (s / 10) * sweepSpan;
        const a1 = radarAngle - ((s + 1) / 10) * sweepSpan;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, a1, a0);
        ctx.closePath();
        ctx.fillStyle = `rgba(${palette.orangeRgb}, ${(1 - s / 10) * 0.06})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(radarAngle) * maxR, cy + Math.sin(radarAngle) * maxR);
      ctx.strokeStyle = `rgba(${palette.orangeRgb}, 0.45)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Server & webhook blips
      for (let i = 0; i < radarBlips.length; i += 1) {
        const b = radarBlips[i];
        const bx = cx + Math.cos(b.angle) * b.dist;
        const by = cy + Math.sin(b.angle) * b.dist;
        const rgb = b.isN8n ? palette.n8nRgb : palette.orangeRgb;

        let hoverBoost = 0;
        if (pointer.active) {
          const d = Math.hypot(pointer.x - bx, pointer.y - by);
          if (d < 130) {
            hoverBoost = 1 - d / 130;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(bx, by);
            ctx.strokeStyle = `rgba(${rgb}, ${hoverBoost * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const strength = Math.max(b.glow, hoverBoost);
        if (strength > 0.08) {
          ctx.beginPath();
          ctx.arc(bx, by, 5 + strength * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, ${strength * 0.38})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${0.22 + strength * 0.78})`;
        ctx.fill();
      }

      drawRipples(palette);
    };

    const drawMatrixScene = (palette) => {
      ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < matrixCols.length; i += 1) {
        const col = matrixCols[i];
        let xOffset = 0;
        let pointerBoost = 0;

        if (pointer.active) {
          const dx = col.x - pointer.x;
          if (Math.abs(dx) < 120) {
            const factor = 1 - Math.abs(dx) / 120;
            xOffset = (dx >= 0 ? 1 : -1) * factor * 12;
            pointerBoost = factor;
          }
        }

        // Faint vertical fiber track
        ctx.beginPath();
        ctx.moveTo(col.x + xOffset, 0);
        ctx.lineTo(col.x + xOffset, height);
        ctx.strokeStyle = `rgba(${palette.neutralRgb}, ${0.04 + pointerBoost * 0.08})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        for (let t = 0; t < col.len; t += 1) {
          const ty = col.y - t * 24;
          if (ty < -20 || ty > height + 20) continue;

          const isHead = t === 0;
          const fade = 1 - t / col.len;
          const rowPulse =
            matrixPulseRow >= 0 && Math.abs(ty - matrixPulseRow) < 35 ? 0.6 : 0;
          const rgb = col.isN8n ? palette.n8nRgb : palette.orangeRgb;

          if (isHead || pointerBoost > 0.35 || rowPulse > 0) {
            ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.95, 0.45 * fade + pointerBoost * 0.4 + rowPulse)})`;
          } else {
            ctx.fillStyle = `rgba(${palette.neutralRgb}, ${0.22 * fade})`;
          }

          const token = TELEMETRY_TOKENS[(col.tokenIdx + t) % TELEMETRY_TOKENS.length];
          ctx.fillText(token, col.x + xOffset, ty);
        }
      }

      drawRipples(palette);
    };

    const drawConstellationScene = (palette) => {
      const linkDist = width < 640 ? 110 : 145;

      for (let i = 0; i < constParticles.length; i += 1) {
        const a = constParticles[i];
        for (let j = i + 1; j < constParticles.length; j += 1) {
          const b = constParticles[j];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist > linkDist) continue;
          const falloff = 1 - dist / linkDist;
          const glow = Math.max(a.glow, b.glow);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            glow > 0.15
              ? `rgba(${palette.orangeRgb}, ${(0.14 + glow * 0.38) * falloff})`
              : `rgba(${palette.neutralRgb}, ${0.13 * falloff})`;
          ctx.lineWidth = glow > 0.15 ? 1.4 : 1;
          ctx.stroke();
        }
      }

      if (pointer.active) {
        for (let i = 0; i < constParticles.length; i += 1) {
          const p = constParticles[i];
          const d = Math.hypot(pointer.x - p.x, pointer.y - p.y);
          if (d < 170) {
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(${palette.orangeRgb}, ${(1 - d / 170) * 0.42})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < constParticles.length; i += 1) {
        const p = constParticles[i];
        const rgb = p.isN8n
          ? palette.n8nRgb
          : p.isOrange || p.glow > 0.2
            ? palette.orangeRgb
            : palette.neutralRgb;
        const alpha = p.isN8n || p.isOrange ? 0.55 + p.glow * 0.4 : 0.25 + p.glow * 0.55;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + p.glow * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, alpha)})`;
        ctx.fill();
      }

      drawRipples(palette);
    };

    const drawScene = () => {
      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      if (variant === "circuit") drawCircuitScene(palette);
      else if (variant === "wave") drawWaveScene(palette);
      else if (variant === "hex") drawHexScene(palette);
      else if (variant === "globe") drawGlobeScene(palette);
      else if (variant === "radar") drawRadarScene(palette);
      else if (variant === "matrix") drawMatrixScene(palette);
      else if (variant === "constellation") drawConstellationScene(palette);
      else drawNetworkScene(palette);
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

      if (circuitRings) {
        circuitRings.style.setProperty("--px", `${(pointer.normX * -14).toFixed(1)}px`);
        circuitRings.style.setProperty("--py", `${(pointer.normY * -10).toFixed(1)}px`);
      }
    });

    heroSection.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
      if (circuitRings) {
        circuitRings.style.setProperty("--px", "0px");
        circuitRings.style.setProperty("--py", "0px");
      }
    });

    heroSection.addEventListener("pointerdown", (event) => {
      const rect = heroSection.getBoundingClientRect();
      const cx = event.clientX - rect.left;
      const cy = event.clientY - rect.top;
      ripples.push({ x: cx, y: cy, radius: 10, alpha: 0.62 });

      if (variant === "circuit") {
        for (let i = 0; i < traces.length; i += 1) {
          const tr = traces[i];
          for (let k = 0; k < tr.pts.length; k += 1) {
            if (Math.hypot(tr.pts[k].x - cx, tr.pts[k].y - cy) < 200) {
              tr.glow = 1;
              if (circuitPackets.length < 18) {
                circuitPackets.push({ traceIdx: i, dist: 0, speed: 2.2 });
              }
              break;
            }
          }
        }
      } else if (variant === "hex") {
        for (let i = 0; i < hexCells.length; i += 1) {
          const d = Math.hypot(hexCells[i].x - cx, hexCells[i].y - cy);
          if (d < 210) {
            hexCells[i].glow = 1 - d / 240;
          }
        }
      } else if (variant === "wave") {
        for (let i = 0; i < waveOrbs.length; i += 1) {
          waveOrbs[i].pulse = 1;
        }
      } else if (variant === "globe") {
        globeYaw += 0.35;
      } else if (variant === "radar") {
        const maxR = Math.min(width, height) * 0.46;
        const rdx = cx - width * 0.5;
        const rdy = cy - height * 0.5;
        radarBlips.push({
          angle: Math.atan2(rdy, rdx),
          dist: Math.min(maxR * 0.95, Math.hypot(rdx, rdy)),
          glow: 1,
          isN8n: true,
        });
        if (radarBlips.length > 32) radarBlips.shift();
      } else if (variant === "matrix") {
        matrixPulseRow = cy;
      } else if (variant === "constellation") {
        for (let i = 0; i < constParticles.length; i += 1) {
          const p = constParticles[i];
          const dx = p.x - cx;
          const dy = p.y - cy;
          const d = Math.hypot(dx, dy);
          if (d > 1 && d < 220) {
            const push = (1 - d / 220) * 3.2;
            p.vx += (dx / d) * push * 0.35;
            p.vy += (dy / d) * push * 0.35;
            p.vx = Math.max(-1.6, Math.min(1.6, p.vx));
            p.vy = Math.max(-1.6, Math.min(1.6, p.vy));
            p.glow = 1;
          }
        }
      } else {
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
