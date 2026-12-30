document.addEventListener("DOMContentLoaded", () => {
  const OWNER_EMAIL = "vasusethi882004@gmail.com";
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

  // 1. Theme Toggle (Dark Cyber-Slate default + Light Executive toggle)
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("vasu_theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");

  if (themeToggle) {
    const syncIcon = () => {
      themeToggle.textContent = document.body.classList.contains("light-theme") ? "\u263E" : "\u2600";
      themeToggle.title = document.body.classList.contains("light-theme") ? "Switch to Dark Theme" : "Switch to Light Theme";
    };
    syncIcon();
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
      localStorage.setItem("vasu_theme", document.body.classList.contains("light-theme") ? "light" : "dark");
      syncIcon();
    });
  }

  // 2. Scroll Progress & Active Nav Highlight
  const progressBar = document.getElementById("scroll-progress");
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 130) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Scroll Reveal Observer (safe: only animates below-the-fold items + scroll fallback)
  const reveals = document.querySelectorAll(".reveal");
  const revealVisibleNow = () => {
    const vh = window.innerHeight || 900;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("visible");
      }
    });
  };

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const vh = window.innerHeight || 900;
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top > vh * 0.96) {
        el.classList.add("reveal-pending");
      }
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll(".reveal.reveal-pending").forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
  }

  // 4. Typing Role Ticker
  const typedEl = document.getElementById("typed-role");
  const roles = [
    "AI/ML & Explainable AI Engineer",
    "5G / MEC & Edge IoT Systems Developer",
    "LLM & Retrieval-Augmented Generation (RAG) Builder",
    "B.Tech CSE '26 (9.3 CGPA) • GATE DA & CS Qualified"
  ];
  if (typedEl) {
    let rIdx = 0, cIdx = 0, deleting = false;
    const tick = () => {
      const word = roles[rIdx];
      typedEl.textContent = word.slice(0, cIdx);
      if (!deleting && cIdx < word.length) {
        cIdx++;
        setTimeout(tick, 42);
      } else if (!deleting && cIdx === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
      } else if (deleting && cIdx > 0) {
        cIdx--;
        setTimeout(tick, 22);
      } else {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        setTimeout(tick, 300);
      }
    };
    tick();
  }

  // 5. Interactive Particle Neural/5G Mesh Canvas
  const canvas = document.getElementById("bg-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const mouse = { x: -9999, y: -9999 };
    const nodes = [];
    const COUNT = 48;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * (w || 1200),
        y: Math.random() * (h || 600),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2
      });
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.body.classList.contains("light-theme");
      const dotColor = isLight ? "rgba(29, 78, 137, 0.35)" : "rgba(56, 189, 248, 0.55)";
      const lineRgb = isLight ? "29, 78, 137" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mDist < 170) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - mDist / 170) * 0.38})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  // 6. Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        card.classList.toggle("hidden", !(filter === "all" || tags.includes(filter)));
      });
    });
  });

  // 7. Media Switcher inside Project Cards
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

  // 8. Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const lbClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-zoomable]").forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = el.dataset.caption || img.alt;
      lbCap.textContent = el.dataset.caption || img.alt;
      lightbox.classList.add("open");
    });
  });

  const closeLb = () => lightbox.classList.remove("open");
  lbClose.addEventListener("click", closeLb);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // 9. Connect Hub Tabs (Direct Email vs. Meeting Scheduler)
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panes = document.querySelectorAll(".form-pane");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      panes.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.target).classList.add("active");
    });
  });

  // Time Slot Pills
  const slotPills = document.querySelectorAll(".slot-pill");
  const slotInput = document.getElementById("meet-slot");
  slotPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      slotPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      if (slotInput) slotInput.value = pill.dataset.slot;
    });
  });

  // Default Meeting Date = Next Day
  const dateInput = document.getElementById("meet-date");
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().split("T")[0];
    dateInput.min = new Date().toISOString().split("T")[0];
    dateInput.value = iso;
  }

  // Helper: Send via FormSubmit AJAX with automatic mailto fallback option
  const postToInbox = async (payload, statusEl, submitBtn, mailtoHref, successMsg) => {
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.className = "form-status";
    statusEl.style.display = "none";

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === "true" || data.success === true || !data.error)) {
        statusEl.className = "form-status success";
        statusEl.innerHTML = successMsg;
        statusEl.style.display = "block";
        return true;
      }
      throw new Error(data.message || "Delivery requires activation or fallback.");
    } catch (err) {
      statusEl.className = "form-status error";
      statusEl.innerHTML = `Could not send automatically right now (${err.message}). <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;">Click here to send directly via your email app</a>.`;
      statusEl.style.display = "block";
      return false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  };

  // Direct Email Form Handler
  const emailForm = document.getElementById("email-form");
  if (emailForm) {
    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("msg-name").value.trim();
      const senderEmail = document.getElementById("msg-email").value.trim();
      const org = document.getElementById("msg-org").value.trim() || "Not specified";
      const subject = document.getElementById("msg-subject").value.trim();
      const message = document.getElementById("msg-body").value.trim();
      const statusEl = document.getElementById("email-status");
      const btn = emailForm.querySelector('button[type="submit"]');

      const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`[Portfolio] ${subject} — ${name}`)}&body=${encodeURIComponent(`From: ${name} (${senderEmail})\nOrganization: ${org}\n\n${message}`)}`;

      const ok = await postToInbox(
        {
          _subject: `[Portfolio Inquiry] ${subject} — ${name}`,
          _replyto: senderEmail,
          _template: "table",
          Sender_Name: name,
          Sender_Email: senderEmail,
          Organization_Role: org,
          Subject: subject,
          Message: message
        },
        statusEl,
        btn,
        mailto,
        `<strong>Message delivered to Vasu Sethi's inbox!</strong> Vasu can reply directly to <strong>${senderEmail}</strong>.`
      );
      if (ok) emailForm.reset();
    });
  }

  // Meeting Booking Form Handler + .ics Download Helper
  const meetingForm = document.getElementById("meeting-form");
  const calendarHelper = document.getElementById("calendar-helper");

  const buildIcsDownload = (name, senderEmail, purpose, dateStr, slotStr, durationMin, mode) => {
    // Parse slot like "11:30" (24h in data-slot)
    const [hh, mm] = slotStr.split(":").map(Number);
    const [y, m, d] = dateStr.split("-").map(Number);
    const start = new Date(y, m - 1, d, hh, mm, 0);
    const end = new Date(start.getTime() + durationMin * 60000);
    const pad = (n) => String(n).padStart(2, "0");
    const fmt = (dt) => `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Vasu Sethi Portfolio//Meeting Request//EN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@vasu-sethi.github.io`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Meeting with Vasu Sethi — ${purpose}`,
      `DESCRIPTION:Requested by ${name} (${senderEmail}) | Mode: ${mode}. Pending email confirmation from Vasu Sethi (${OWNER_EMAIL}).`,
      `LOCATION:${mode}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    return "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
  };

  if (meetingForm) {
    meetingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("meet-name").value.trim();
      const senderEmail = document.getElementById("meet-email").value.trim();
      const purpose = document.getElementById("meet-purpose").value;
      const dateStr = document.getElementById("meet-date").value;
      const slotVal = document.getElementById("meet-slot").value;
      const slotLabel = document.querySelector(".slot-pill.active")?.textContent || slotVal;
      const duration = parseInt(document.getElementById("meet-duration").value, 10);
      const mode = document.getElementById("meet-mode").value;
      const notes = document.getElementById("meet-notes").value.trim() || "None";
      const statusEl = document.getElementById("meeting-status");
      const btn = meetingForm.querySelector('button[type="submit"]');

      const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`[Meeting Request] ${purpose} on ${dateStr} at ${slotLabel}`)}&body=${encodeURIComponent(`Hi Vasu,\n\nI would like to schedule a meeting:\n- Name: ${name}\n- Reply Email: ${senderEmail}\n- Purpose: ${purpose}\n- Date: ${dateStr}\n- Time: ${slotLabel} IST (${duration} min)\n- Mode: ${mode}\n- Notes: ${notes}\n\nPlease reply to confirm.`)}`;

      const ok = await postToInbox(
        {
          _subject: `[Meeting Booking Request] ${purpose} — ${dateStr} (${slotLabel})`,
          _replyto: senderEmail,
          _template: "table",
          Request_Type: "Meeting Schedule Request",
          Requester_Name: name,
          Reply_To_Email: senderEmail,
          Purpose: purpose,
          Preferred_Date: dateStr,
          Preferred_Time_IST: slotLabel,
          Duration_Minutes: `${duration} min`,
          Meeting_Mode: mode,
          Notes: notes
        },
        statusEl,
        btn,
        mailto,
        `<strong>Meeting request sent to Vasu Sethi!</strong> Vasu will reply directly to <strong>${senderEmail}</strong> with your confirmation and meeting link.`
      );

      if (ok && calendarHelper) {
        const icsHref = buildIcsDownload(name, senderEmail, purpose, dateStr, slotVal, duration, mode);
        calendarHelper.innerHTML = `<a href="${icsHref}" download="Vasu_Sethi_Meeting_Hold.ics" class="btn btn-outline btn-sm" style="margin-top:8px;">Download Tentative Calendar Hold (.ics)</a>`;
      }
    });
  }
});
