const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const FORMSPREE_ID = "xbdzdjpb";

// ─── Data ─────────────────────────────────────────────────────────────────────
const state = {
  theme: localStorage.getItem("theme") || "dark",
  thmRooms: 0,

  projects: [
    {
      title: "FaceLock — Face-Presence Screen Locker",
      desc: "My CS dissertation. A cross-platform security tool that locks your screen the moment you step away and unlocks only when it recognises you — using face identity, mouse behavioural biometrics, and keystroke dynamics. Entirely local, no cloud.",
      tags: ["Python", "OpenCV", "MediaPipe", "ONNX", "scikit-learn", "Windows API"],
      links: {
        github: "https://github.com/kkempy/Privacy-Preserving-Walk-Away-Lock-with-Presence-Based-Security-Lightweight-Identity-Verification",
        live: "https://kkemp.co.uk"
      },
      caseStudy: {
        problem: "Unattended devices are a serious and often overlooked physical security risk. Timer-based locks are too slow and manual locking gets forgotten. I wanted to build something automatic that respected user privacy — all processing on-device, no cloud, no data leaving the machine.",
        approach: [
          "Built a tri-layer authentication pipeline: face identity (MediaPipe BlazeFace + OpenCV SFace via ONNX) as the primary layer, mouse behavioural biometrics (14-feature vector: velocity, acceleration, curvature, jitter, click patterns) as the second, and keystroke dynamics (12-feature vector: dwell time, flight time, digraph timing) as the third — each layer capable of independently triggering a lock.",
          "Used Welford online statistics and scikit-learn IsolationForest for the behavioural modules. Combined Gaussian likelihood and IsolationForest scores via min() rather than averaging, so a single anomalous layer cannot be masked by the others passing.",
          "Secured the face embedding gallery with HMAC-SHA256 integrity verification backed by the Windows Credential Store, and implemented TOFU SHA-256 pinning for both TFLite and ONNX model files to defend against silent model-replacement attacks.",
          "Designed self-improving gallery auto-enrolment (high-confidence embeddings, capped at 50), a 2-second best-frame selection window, 8-frame rolling score buffer, and meeting mode (camera release for video calls). Ships with CSV audit logging throughout.",
          "Targeted Windows first (LockWorkStation API), with cross-platform support for macOS and Linux via conditional OS detection."
        ],
        results: [
          "Full working application — automatic lock on departure, face + behavioural unlock on return, zero manual interaction during normal use.",
          "Entirely on-device: face recognition, anomaly detection, and credential storage all run locally with no external calls.",
          "Dissertation project for COMP6024 — documented end-to-end with published writeup and demo at kkemp.co.uk."
        ],
        stack: ["Python", "OpenCV", "MediaPipe", "ONNX", "scikit-learn", "Windows API", "HMAC-SHA256"]
      }
    },
    {
      title: "Sentiment & NLP Research Tool",
      desc: "Trained and compared BiLSTM vs fine-tuned DistilBERT for text sentiment classification, alongside Word2Vec embeddings from scratch, a seq2seq translation model, and extractive summarisation — all evaluated against real benchmarks.",
      tags: ["Python", "PyTorch", "DistilBERT", "BiLSTM", "NLP", "NumPy"],
      links: {
        github: "#",
        live: "#"
      },
      caseStudy: {
        problem: "For my NLP module (COMP6028) I wanted to go beyond running pretrained models and actually understand the difference between training from scratch and fine-tuning — and where each breaks down.",
        approach: [
          "Trained and compared BiLSTM (approx. 60% accuracy) vs fine-tuned DistilBERT (87.5%) on the SST-2 dataset using PyTorch — documented why the gap exists, not just that it does.",
          "Built Word2Vec embeddings from scratch; validated using analogy accuracy, cosine similarity scoring, and t-SNE cluster visualisation to confirm semantic structure was captured.",
          "Implemented a seq2seq machine translation model with attention mechanism over ~19,000 EN–FR sentence pairs; analysed overfitting patterns across training epochs.",
          "Evaluated extractive summarisation against Lead-3 baseline using ROUGE-1, ROUGE-2, and ROUGE-L metrics to assess whether the model added genuine value over a naive approach."
        ],
        results: [
          "DistilBERT fine-tune reached 87.5% on SST-2 vs BiLSTM at 60% — clear demonstration of transfer learning gains on limited compute.",
          "Full written research report produced covering methodology, experimental design, results, and analysis.",
          "Practical grounding in the full NLP pipeline: tokenisation, embeddings, attention, sequence modelling, and evaluation metrics."
        ],
        stack: ["Python", "PyTorch", "DistilBERT", "BiLSTM", "Word2Vec", "NumPy", "Pandas"]
      }
    },
    {
      title: "Minecraft Fabric Mod — Automated Chest Sorter",
      desc: "A server-side Java mod for Minecraft 1.21 that adds a /autosort command — scans a 10-block radius, collects all chest inventories, and redistributes items across an 11-category enum. Actively maintained.",
      tags: ["Java", "Fabric API", "Gradle", "Minecraft 1.21"],
      links: {
        github: "https://github.com/kkempy",
        live: "#"
      },
      caseStudy: {
        problem: "After going back to Minecraft I found myself spending too much time manually sorting chests. I wanted a command-driven tool that could reorganise an entire base's storage in one shot — and I wanted to build it properly, not just copy a script.",
        approach: [
          "Used the Fabric API to register a custom server-side command (/autosort) that fires on command execution and operates within a configurable block radius.",
          "Implemented a 10-block radius scan that collects all reachable chest inventories, pools the contents, and redistributes items across an 11-category enum (ores, food, tools, redstone, etc.).",
          "Built and actively maintained using an AI-assisted development workflow (Claude, GitHub Copilot) — treating it as a practical exercise in prompt engineering and iterative AI-augmented software development.",
          "Delivered as a complete multi-file project with Gradle build configuration and full README documentation so other users can set it up and run it themselves."
        ],
        results: [
          "Working server-side mod — /autosort command sorts an entire base's chest storage in seconds.",
          "Complete project with Gradle build config, structured codebase, and user documentation.",
          "Actively maintained: ongoing project that keeps my Java sharp and tests real-world AI-assisted development workflows."
        ],
        stack: ["Java", "Fabric API", "Gradle", "Minecraft 1.21"]
      }
    },
    {
      title: "IoT Fridge Door Monitor",
      desc: "A battery-friendly ESP32 firmware project that monitors fridge door open/close events and temperature via FSR and DHT22 sensors, sends push notifications through ntfy.sh, and configures itself via a captive portal — no hardcoded credentials. Includes a companion Android app and a 3D-printed enclosure.",
      tags: ["C", "ESP32", "IoT", "Arduino IDE", "MIT App Inventor", "3D Printing"],
      links: {
        github: "https://github.com/kkempy",
        live: "#"
      },
      caseStudy: {
        problem: "University IoT module project (COMP6015, 80% of grade). I wanted to go beyond a proof-of-concept and build something production-grade — with real hardware constraints, proper credential storage, low power operation, and a working companion app.",
        approach: [
          "Built on the ESP32 Feather V2 with a force-sensitive resistor (FSR) for door detection and a DHT22 for temperature monitoring. Push notifications delivered via ntfy.sh — no cloud subscription required.",
          "Implemented a captive portal for WiFi credential entry so the device configures itself on first boot without hardcoded SSIDs. Credentials stored securely in NVS (non-volatile storage).",
          "Diagnosed and resolved an ADC2/WiFi hardware conflict — ADC2 is unusable while WiFi is active on ESP32, requiring a pin remapping mid-project.",
          "Hit an IRAM overflow when running WiFi and BLE simultaneously — resolved by removing BLE and routing all configuration through the captive portal instead.",
          "Implemented light sleep between events to extend battery life. Firmware iterated through 8 versions and 27+ commits, with each major change code-audited before integration.",
          "Designed and 3D-printed a custom enclosure in multiple iterations — honeycomb lid venting for airflow, external screw ears for mounting, sized to fit the breadboard and wiring."
        ],
        results: [
          "Fully working IoT device — door events and temperature readings trigger real push notifications to an Android app.",
          "Self-configuring via captive portal with no hardcoded credentials and NVS credential persistence across reboots.",
          "Custom 3D-printed enclosure and companion MIT App Inventor Android app delivered alongside the firmware.",
          "Submitted for COMP6015 — one of two flagship projects used across job applications."
        ],
        stack: ["C", "ESP32", "Arduino IDE", "ntfy.sh", "MIT App Inventor", "NVS", "DHT22", "FSR"]
      }
    },
    {
      title: "Cyber Security Portfolio Site",
      desc: "This site — hand-coded from scratch in vanilla HTML, CSS, and JS with no frameworks, hosted on GitHub Pages with a custom domain, and built with security-conscious practices throughout.",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: {
        github: "https://github.com/kkempy/kkemp.github.io",
        live: "https://kkemp.co.uk"
      },
      caseStudy: {
        problem: "I needed something to actually show people — a live, deployed site that demonstrates both frontend ability and security awareness, without spending money on hosting or reaching for a framework I didn't need.",
        approach: [
          "Built the whole thing in vanilla HTML, CSS and JS. No React, no build pipeline, no dependencies — just the platform.",
          "Deployed to GitHub Pages with a custom .co.uk domain. Ongoing cost: the domain only.",
          "Applied security-conscious frontend thinking throughout: all dynamic content rendered through escapeHtml() to prevent XSS, no inline event handlers, semantic and accessible HTML.",
          "Added dark/light theming, Formspree contact form, animated stats counter, scroll progress bar, and a scrollable case-study modal — all without a single npm package."
        ],
        results: [
          "Live at kkemp.co.uk — a real deployed product, not a mock-up.",
          "Demonstrates frontend security awareness in a practical, tangible way.",
          "Fast, accessible, and costs nothing to run."
        ],
        stack: ["HTML", "CSS", "JavaScript", "GitHub Pages", "Formspree"]
      }
    }
  ],

  writeups: [
    {
      title: "Facial Recognition: How It Actually Works",
      date: "2026-03-01",
      desc: "I used facial recognition in FaceLock. Here's what I learned going beyond the library — encodings, cosine similarity distance matching, ONNX model deployment, and where it fails under real conditions.",
      href: "writeups/facial-recognition.html"
    },
    {
      title: "Keystroke & Mouse Tracking: What I Built and Why It Matters",
      date: "2026-02-10",
      desc: "I built a behavioural biometrics system for my dissertation. Here's how it works, what features matter, and how the same techniques get weaponised — and what that means for detection.",
      href: "writeups/keystroke-mouse-tracking.html"
    },
    {
      title: "NLP: What I Actually Learned",
      date: "2026-01-20",
      desc: "Notes from my NLP module — tokenisation, embeddings, attention, and why DistilBERT at 87.5% beats BiLSTM at 60%. Plus why NLP keeps showing up in security more than most people expect.",
      href: "writeups/nlp-what-i-learned.html"
    }
  ]
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const moonSVG  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const sunSVG   = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const menuSVG  = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
const closeSVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

// ─── Theme ────────────────────────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  $("#themeIcon").innerHTML = theme === "dark" ? moonSVG : sunSVG;
  state.theme = theme;
}
applyTheme(state.theme);
$("#menuIcon").innerHTML       = menuSVG;
$("#modalCloseIcon").innerHTML = closeSVG;
$("#themeBtn").addEventListener("click", () =>
  applyTheme(state.theme === "dark" ? "light" : "dark")
);

// ─── Mobile menu ──────────────────────────────────────────────────────────────
const menuBtn    = $("#menuBtn");
const mobileMenu = $("#mobileMenu");
menuBtn.addEventListener("click", () => {
  if (mobileMenu.hasAttribute("hidden")) mobileMenu.removeAttribute("hidden");
  else mobileMenu.setAttribute("hidden", "");
});
$$(".mobile-menu a").forEach(a =>
  a.addEventListener("click", () => mobileMenu.setAttribute("hidden", ""))
);

// ─── Scroll progress ──────────────────────────────────────────────────────────
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const pct = doc.scrollHeight - doc.clientHeight > 0
    ? (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100 : 0;
  $(".scroll-progress").style.width = `${pct}%`;
}, { passive: true });

// ─── Visitor counter ──────────────────────────────────────────────────────────
function renderVisitorCounter(num) {
  const container = $("#visitorCounter");
  if (!container) return;
  const raw = String(num).padStart(5, "0");
  const parts = [raw.slice(0, 2), raw.slice(2, 3), raw.slice(3)];
  const groups = [parts[0].split(""), [","], parts[1].split(""), [","], parts[2].split("")];
  container.innerHTML = groups.flat().map(ch =>
    ch === "," ? `<span class="v-sep">,</span>` : `<span class="v-digit">${escapeHtml(ch)}</span>`
  ).join("");
}

function getVisitorCount() {
  const STORE_KEY = "kkemp_visits";
  const count = parseInt(localStorage.getItem(STORE_KEY) || "0", 10) + 1;
  localStorage.setItem(STORE_KEY, String(count));
  return count;
}
renderVisitorCounter(getVisitorCount());

// ─── Animated counter ─────────────────────────────────────────────────────────
function animateCounter(el, target, duration = 900) {
  const num  = parseInt(target);
  if (num === 0) { el.textContent = "0"; return; }
  const start = performance.now();
  (function step(now) {
    const p     = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * num);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = String(target);
  })(start);
}

new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter($("#statProjects"), state.projects.length);
    animateCounter($("#statWriteups"), state.writeups.length);
    animateCounter($("#statRooms"),    state.thmRooms);
    obs.disconnect();
  });
}, { threshold: 0.5 }).observe($(".stats"));

// ─── Ticker ───────────────────────────────────────────────────────────────────
const tickerItems = [
  "Web Security", "AppSec", "FaceLock", "Python", "Secure Dev",
  "Penetration Testing", "Burp Suite", "Linux", "OWASP Top 10",
  "Biometrics", "PyTorch", "ONNX", "NLP", "Computer Vision",
  "JavaScript", "GitHub Pages", "TCP/IP", "Bash", "Java", "TryHackMe",
  "scikit-learn", "IsolationForest", "First Class Honours"
];
function buildTicker() {
  const track = $("#tickerTrack");
  if (!track) return;
  const doubled = [...tickerItems, ...tickerItems];
  track.innerHTML = doubled.map(item =>
    `<span class="ticker-item">${escapeHtml(item)}<span class="sep">✦</span></span>`
  ).join("");
}
buildTicker();

// ─── Card spotlight effect ────────────────────────────────────────────────────
document.addEventListener("mousemove", e => {
  $$(".card").forEach(card => {
    const rect = card.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${mx}%`);
    card.style.setProperty("--my", `${my}%`);
  });
});

// ─── Projects ─────────────────────────────────────────────────────────────────
function projectCard(p, idx) {
  const tags = p.tags.map(t => `<span class="badge">${escapeHtml(t)}</span>`).join("");
  const num  = String(idx + 1).padStart(2, "0");
  const gh   = p.links.github && p.links.github !== "#"
    ? `<a class="link" href="${p.links.github}" target="_blank" rel="noreferrer">GitHub →</a>` : "";
  const live = p.links.live && p.links.live !== "#"
    ? `<a class="link" href="${p.links.live}" target="_blank" rel="noreferrer">Live →</a>` : "";
  return `
    <article class="card">
      <span class="card-num">Project ${escapeHtml(num)}</span>
      <div class="project-top"><h3>${escapeHtml(p.title)}</h3></div>
      <p class="muted" style="font-size:0.86rem;line-height:1.7;margin-top:6px;">${escapeHtml(p.desc)}</p>
      <div class="badges">${tags}</div>
      <div class="card-actions">
        <button class="link" type="button" data-open="${idx}">Case Study</button>
        ${gh}${live}
      </div>
    </article>`;
}
$("#projectsGrid").innerHTML = state.projects.map(projectCard).join("");

// ─── Writeups ─────────────────────────────────────────────────────────────────
function writeupCard(w, idx) {
  const num    = String(idx + 1).padStart(2, "0");
  const action = w.href === "#"
    ? `<span class="link link-disabled">Coming soon</span>`
    : `<a class="link" href="${w.href}">Read →</a>`;
  return `
    <article class="card">
      <span class="card-num">Writeup ${escapeHtml(num)} · <span style="font-family:var(--mono)">${escapeHtml(w.date)}</span></span>
      <div class="project-top"><h3>${escapeHtml(w.title)}</h3></div>
      <p class="muted" style="font-size:0.86rem;line-height:1.7;margin-top:6px;">${escapeHtml(w.desc)}</p>
      <div class="card-actions">${action}</div>
    </article>`;
}
$("#writeupsGrid").innerHTML = state.writeups.map(writeupCard).join("");

// ─── Modal ────────────────────────────────────────────────────────────────────
const modal      = $("#modal");
const modalTitle = $("#modalTitle");
const modalBody  = $("#modalBody");
const modalFoot  = $("#modalFoot");

function openModal(idx) {
  const p = state.projects[idx];
  if (!p) return;
  const cs = p.caseStudy;
  modalTitle.textContent = p.title;
  modalBody.innerHTML = `
    <p>${escapeHtml(p.desc)}</p>
    <hr class="sep" />
    <h4>Problem</h4><p>${escapeHtml(cs.problem)}</p>
    <h4>Approach</h4>
    <ul>${cs.approach.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
    <h4>Results</h4>
    <ul>${cs.results.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
    <h4>Stack</h4>
    <p>${cs.stack.map(s => `<span class="badge">${escapeHtml(s)}</span>`).join(" ")}</p>`;
  const links = [];
  if (p.links.github && p.links.github !== "#")
    links.push(`<a class="link" href="${p.links.github}" target="_blank" rel="noreferrer">GitHub →</a>`);
  if (p.links.live && p.links.live !== "#")
    links.push(`<a class="link" href="${p.links.live}" target="_blank" rel="noreferrer">Live →</a>`);
  modalFoot.innerHTML = links.join("");
  modal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-open]");
  if (btn) { openModal(Number(btn.getAttribute("data-open"))); return; }
  if (e.target.matches("[data-close]") || e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hasAttribute("hidden")) closeModal();
});

// ─── Contact form → Formspree ─────────────────────────────────────────────────
const contactForm = $("#contactForm");
const formStatus  = $("#formStatus");
const submitBtn   = $("#submitBtn");

contactForm.addEventListener("submit", async e => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending…";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    if (res.ok) {
      formStatus.textContent = "✓ Message sent — I'll get back to you soon.";
      formStatus.className = "form-status form-success";
      contactForm.reset();
    } else {
      const json = await res.json().catch(() => ({}));
      formStatus.textContent = `✗ ${json?.errors?.[0]?.message || "Something went wrong — try emailing directly."}`;
      formStatus.className = "form-status form-error";
    }
  } catch {
    formStatus.textContent = "✗ Could not send — check your connection or email me directly.";
    formStatus.className = "form-status form-error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send message";
  }
});

// ─── Footer year ──────────────────────────────────────────────────────────────
$("#year").textContent = String(new Date().getFullYear());

// ─── XSS-safe escaping ────────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
