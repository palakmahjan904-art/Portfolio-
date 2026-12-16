document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-enabled");

  // 1. Mobile Navigation Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768 && navLinks.classList.contains("open")) {
          navLinks.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // 2. Active Navigation Highlight
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const hrefFile = link.getAttribute("href");
    if (hrefFile === currentFile) {
      link.classList.add("active");
    }
  });

  // 3. Navbar Scroll Shadow
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const updateNavbarState = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    };
    updateNavbarState();
    window.addEventListener("scroll", updateNavbarState, { passive: true });
  }

  // 4. Typing & Deleting Role Animation
  const typingText = document.getElementById("typing-text");
  const roles = [
    "Software Developer",
    "Python Programmer",
    "Problem Solver",
    "Tech Enthusiast"
  ];

  if (typingText && roles.length > 0) {
    let roleIndex = 0;
    let charIndex = typingText.textContent.trim().length;
    let isDeleting = false;

    const runTypingLoop = () => {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;
        typingText.textContent = currentRole.slice(0, charIndex);

        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(runTypingLoop, 1500);
          return;
        }
      } else {
        charIndex--;
        typingText.textContent = currentRole.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      const nextDelay = isDeleting ? 55 : 95;
      setTimeout(runTypingLoop, nextDelay);
    };

    setTimeout(runTypingLoop, 1200);
  }

  // 5. Scroll Reveal for Cards
  const revealItems = document.querySelectorAll(".reveal-item");
  if (revealItems.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
      );

      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }

  // 6. Subtle Interactive Ambient Glow on Pointer Move
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  // 7. Smooth Back-to-Top Scroll
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
  // 8. About Page Interactive Goal & Hobby Pills
  const goalData = {
    "goal-eng": {
      title: "Building Strong Engineering Foundations",
      desc: "Growing step by step in programming, logical thinking, and clean software design to create reliable, useful solutions."
    },
    "goal-web": {
      title: "Crafting Clean & Responsive Interfaces",
      desc: "Turning ideas into structured, accessible, and fast web experiences using clear HTML, CSS, and JavaScript."
    },
    "goal-apps": {
      title: "Practical Applications That Solve Real Needs",
      desc: "Focusing on usability, clarity, and thoughtful details so everyday web tools feel effortless to use."
    }
  };

  const hobbyData = {
    tech: {
      title: "Curiosity in Everyday Tech",
      desc: "Exploring new tools, concepts, and hands-on experiments keeps learning exciting and practical."
    },
    sketching: {
      title: "Observation & Visual Balance",
      desc: "Sketching sharpens attention to detail, proportion, and calm composition—skills that carry right into UI design."
    },
    gardening: {
      title: "Patience & Steady Growth",
      desc: "Caring for plants is a gentle reminder that meaningful growth takes consistency, care, and time."
    }
  };

  const goalPillsWrap = document.getElementById("goal-pills");
  const goalTitle = document.getElementById("goal-title");
  const goalDesc = document.getElementById("goal-desc");

  if (goalPillsWrap && goalTitle && goalDesc) {
    const goalButtons = goalPillsWrap.querySelectorAll(".interactive-pill");
    goalButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        goalButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const key = btn.getAttribute("data-note");
        if (goalData[key]) {
          goalTitle.textContent = goalData[key].title;
          goalDesc.textContent = goalData[key].desc;
        }
      });
    });
  }

  const hobbyPillsWrap = document.getElementById("hobby-pills");
  const hobbyTitle = document.getElementById("hobby-title");
  const hobbyDesc = document.getElementById("hobby-desc");

  if (hobbyPillsWrap && hobbyTitle && hobbyDesc) {
    const hobbyButtons = hobbyPillsWrap.querySelectorAll(".interactive-pill");
    hobbyButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        hobbyButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const key = btn.getAttribute("data-hobby");
        if (hobbyData[key]) {
          hobbyTitle.textContent = hobbyData[key].title;
          hobbyDesc.textContent = hobbyData[key].desc;
        }
      });
    });
  }
  // 9. Education Page Filter & Expandable Focus Areas
  const eduFilterWrap = document.getElementById("edu-filters");
  const eduItems = document.querySelectorAll(".timeline-item[data-edu-category]");

  if (eduFilterWrap && eduItems.length > 0) {
    const eduButtons = eduFilterWrap.querySelectorAll(".interactive-pill");
    eduButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        eduButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const filter = btn.getAttribute("data-edu-filter");
        eduItems.forEach((item) => {
          const category = item.getAttribute("data-edu-category");
          const shouldShow = filter === "all" || category === filter;
          item.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  document.querySelectorAll(".edu-details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const extra = btn.nextElementSibling;
      if (!extra) return;
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      extra.hidden = isExpanded;
      btn.textContent = isExpanded ? "View Key Focus Areas +" : "Hide Key Focus Areas −";
    });
  });
  // 10. Achievements Page Milestone Takeaway Toggle
  document.querySelectorAll(".achievement-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const note = btn.nextElementSibling;
      if (!note) return;
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      note.hidden = isExpanded;
      btn.textContent = isExpanded ? "Read Milestone Takeaway +" : "Hide Milestone Takeaway −";
    });
  });
  // 11. Certifications Page Filter & Key Takeaway Toggle
  const certFilterWrap = document.getElementById("cert-filters");
  const certCards = document.querySelectorAll(".cert-card[data-cert-category]");

  if (certFilterWrap && certCards.length > 0) {
    const certButtons = certFilterWrap.querySelectorAll(".interactive-pill");
    certButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        certButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const filter = btn.getAttribute("data-cert-filter");
        certCards.forEach((card) => {
          const category = card.getAttribute("data-cert-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  document.querySelectorAll(".cert-expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const detail = btn.nextElementSibling;
      if (!detail) return;
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      detail.hidden = isExpanded;
      btn.textContent = isExpanded ? "Key Takeaway +" : "Hide Takeaway −";
    });
  });
  // 12. Skills Page Filter & Interactive Skill Note
  const skillFilterWrap = document.getElementById("skill-filters");
  const skillCards = document.querySelectorAll(".skill-card[data-skill-category]");

  if (skillFilterWrap && skillCards.length > 0) {
    const skillButtons = skillFilterWrap.querySelectorAll(".interactive-pill");
    skillButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        skillButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const filter = btn.getAttribute("data-skill-filter");
        skillCards.forEach((card) => {
          const category = card.getAttribute("data-skill-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  const skillNotes = {
    c: {
      title: "C — Core Programming Fundamentals",
      desc: "Practising structured syntax, loops, conditions, and clear step-by-step logic building."
    },
    cpp: {
      title: "C++ — Problem Solving & Logic",
      desc: "Strengthening algorithmic thinking and writing clean, structured code for coding problems."
    },
    python: {
      title: "Python — Programming & DSA Practice",
      desc: "Exploring clean problem-solving, data structures, and readable scripting habits."
    },
    html: {
      title: "HTML — Semantic Web Structure",
      desc: "Organizing sections, headings, links, and accessible layouts across multi-page websites."
    },
    css: {
      title: "CSS — Styling, Layouts & Responsive Design",
      desc: "Working with color palettes, grids, cards, hover transitions, and mobile-friendly layouts."
    },
    js: {
      title: "JavaScript — Interactive Web Behavior",
      desc: "Adding smooth DOM interactions, menus, animations, and dynamic user experiences."
    }
  };

  const spotlightTitle = document.getElementById("skill-spotlight-title");
  const spotlightDesc = document.getElementById("skill-spotlight-desc");

  if (skillCards.length > 0 && spotlightTitle && spotlightDesc) {
    skillCards.forEach((card) => {
      card.addEventListener("click", () => {
        skillCards.forEach((c) => c.classList.remove("selected-skill"));
        card.classList.add("selected-skill");

        const key = card.getAttribute("data-skill-key");
        if (skillNotes[key]) {
          spotlightTitle.textContent = skillNotes[key].title;
          spotlightDesc.textContent = skillNotes[key].desc;
        }
      });
    });
  }
  // 13. Projects Page Filter & Summary Note Toggle
  const projectFilterWrap = document.getElementById("project-filters");
  const projectCards = document.querySelectorAll(".project-card[data-project-category]");

  if (projectFilterWrap && projectCards.length > 0) {
    const projectButtons = projectFilterWrap.querySelectorAll(".interactive-pill");
    projectButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        projectButtons.forEach((b) => b.classList.remove("active-pill"));
        btn.classList.add("active-pill");

        const filter = btn.getAttribute("data-project-filter");
        projectCards.forEach((card) => {
          const category = card.getAttribute("data-project-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  document.querySelectorAll(".project-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      const extra = card ? card.querySelector(".project-extra") : null;
      if (!extra) return;
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      extra.hidden = isExpanded;
    });
  });
  // 14. Contact Page Copy Email & Quick Message Composer
  const copyEmailBtn = document.querySelector(".copy-email-btn");
  const contactForm = document.getElementById("quick-contact-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const feedbackEl = document.getElementById("contact-feedback");

  const setFeedback = (msg) => {
    if (feedbackEl) {
      feedbackEl.textContent = msg;
    }
  };

  const copyTextToClipboard = async (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(helper);
    return copied;
  };

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "mahajanpalak904@gmail.com";
      try {
        await copyTextToClipboard(email);
        const oldLabel = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setFeedback(`Email copied to clipboard: ${email}`);
        setTimeout(() => {
          copyEmailBtn.textContent = oldLabel;
        }, 1800);
      } catch {
        setFeedback(`Email: ${email}`);
      }
    });
  }

  const buildDraftText = () => {
    const nameInput = document.getElementById("sender-name");
    const msgInput = document.getElementById("sender-message");
    const name = nameInput ? nameInput.value.trim() : "";
    const message = msgInput ? msgInput.value.trim() : "";
    return { name, message };
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, message } = buildDraftText();
      if (!name || !message) {
        setFeedback("Please enter both your name and message first.");
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Palak,\n\n${message}\n\nBest regards,\n${name}`);
      window.location.href = `mailto:mahajanpalak904@gmail.com?subject=${subject}&body=${body}`;
      setFeedback("Opening your mail app with the drafted message...");
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", async () => {
      const { name, message } = buildDraftText();
      if (!name && !message) {
        setFeedback("Type a name or message first to copy the draft.");
        return;
      }
      const formattedDraft = `To: mahajanpalak904@gmail.com\nFrom: ${name || "Visitor"}\n\n${message}`;
      try {
        await copyTextToClipboard(formattedDraft);
        setFeedback("Draft message copied to clipboard!");
      } catch {
        setFeedback("Could not copy draft automatically.");
      }
    });
  }
  // 15. Resume Page Print / Save as PDF Action
  const printResumeBtn = document.getElementById("print-resume-btn");
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
      window.print();
    });
  }

