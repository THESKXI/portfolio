/* ═══════════════════════════════════════════════════════
   FIREBASE INITIALIZATION
   ═══════════════════════════════════════════════════════ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCw3udBe2qkKF10Y0iSfaoMVgJhmpiG_3k",
  authDomain: "shifan-portfolio.firebaseapp.com",
  projectId: "shifan-portfolio",
  storageBucket: "shifan-portfolio.firebasestorage.app",
  messagingSenderId: "866673004746",
  appId: "1:866673004746:web:5c6fa7cefc1eae9a126433",
  measurementId: "G-HGDDFSR5TN"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ═══════════════════════════════════════════════════════
   PRELOADER
   ═══════════════════════════════════════════════════════ */

window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".preloader").classList.add("loaded");
  }, 2200);
});

/* ═══════════════════════════════════════════════════════
   NAVBAR SCROLL EFFECT
   ═══════════════════════════════════════════════════════ */

const navbar = document.querySelector(".navbar");
let lastScrollY = 0;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  if (scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  lastScrollY = scrollY;
});

/* ═══════════════════════════════════════════════════════
   ACTIVE NAV LINK HIGHLIGHT
   ═══════════════════════════════════════════════════════ */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");

function updateActiveLink() {
  const scrollPos = window.scrollY + 200;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

/* ═══════════════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════════════ */

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : "";
});

// Close mobile menu on link click
document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "";
  });
});

/* ═══════════════════════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
   ═══════════════════════════════════════════════════════ */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -60px 0px",
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ═══════════════════════════════════════════════════════
   SKILL BAR ANIMATIONS
   ═══════════════════════════════════════════════════════ */

const skillBars = document.querySelectorAll(".skill-bar");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute("data-width");
        bar.style.width = width + "%";
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

/* ═══════════════════════════════════════════════════════
   EDUCATION PROGRESS RINGS
   ═══════════════════════════════════════════════════════ */

const progressRings = document.querySelectorAll(".progress-ring-fill");

const ringObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const ring = entry.target;
        const percent = ring.getAttribute("data-percent");
        const circumference = 283;
        const offset = circumference - (percent / 100) * circumference;
        ring.style.strokeDashoffset = offset;
      }
    });
  },
  { threshold: 0.5 }
);

progressRings.forEach((ring) => ringObserver.observe(ring));

/* ═══════════════════════════════════════════════════════
   CURSOR GLOW EFFECT (Desktop)
   ═══════════════════════════════════════════════════════ */

const cursorGlow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
    cursorGlow.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

/* ═══════════════════════════════════════════════════════
   CONTACT FORM — FIREBASE SUBMISSION
   ═══════════════════════════════════════════════════════ */

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) return;

  // Show loading state
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;

  try {
    await addDoc(collection(db, "contacts"), {
      name: name,
      email: email,
      message: message,
      timestamp: serverTimestamp(),
    });

    // Show success
    contactForm.style.display = "none";
    formSuccess.classList.add("show");

    // Reset form after 5 seconds
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.display = "flex";
      formSuccess.classList.remove("show");
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }, 5000);
  } catch (error) {
    console.error("Error submitting form:", error);
    submitBtn.classList.remove("loading");
    submitBtn.disabled = false;

    // Show error feedback
    submitBtn.innerHTML = '<span class="btn-text">Something went wrong. Try again.</span>';
    setTimeout(() => {
      submitBtn.innerHTML =
        '<span class="btn-text">Send Message</span><span class="spinner"></span>';
    }, 3000);
  }
});

/* ═══════════════════════════════════════════════════════
   SMOOTH SCROLL FOR CTA BUTTONS
   ═══════════════════════════════════════════════════════ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ═══════════════════════════════════════════════════════
   COUNTER ANIMATION FOR STATS
   ═══════════════════════════════════════════════════════ */

function animateCounter(el) {
  const target = parseFloat(el.getAttribute("data-count"));
  const isDecimal = String(target).includes(".");
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 4);
    const current = target * easeOut;

    el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = isDecimal ? target.toFixed(2) : target;
    }
  }

  requestAnimationFrame(update);
}

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));
