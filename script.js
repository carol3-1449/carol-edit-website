
const WHATSAPP_NUMBER = '256706038153';

const contactButton = document.getElementById('contactButton');

if (contactButton) {
  const message = encodeURIComponent(
    "Hi Carol, I'm interested in your video editing services. I'd like to discuss a project."
  );

  contactButton.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}


// Subtle cursor glow on devices with a mouse.
const orb = document.getElementById('orb');
if (orb && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    orb.style.left = `${event.clientX}px`;
    orb.style.top = `${event.clientY}px`;
  }, { passive: true });
} else if (orb) {
  orb.remove();
}

// Before/after concept slider. Keyboard arrows also work when focused.
const compareBox = document.getElementById('compareBox');
const beforeLayer = document.getElementById('beforeLayer');
const handle = document.getElementById('handle');
const range = document.getElementById('compareRange');
function setComparison(value) {
  const percentage = Math.max(5, Math.min(95, Number(value)));
  beforeLayer.style.width = `${percentage}%`;
  handle.style.left = `${percentage}%`;
  range.value = percentage;
}
if (range) {
  range.addEventListener('input', () => setComparison(range.value));
  compareBox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setComparison(Number(range.value) + (event.key === 'ArrowRight' ? 2 : -2));
    }
  });
  setComparison(50);
}

// Gentle card tilt on desktop only; disabled on touch devices.
if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// Small count-up on page load; values describe the portfolio's service focus, not client results.
document.querySelectorAll('.stat-num').forEach((element) => {
  const target = Number(element.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 20));
  const timer = window.setInterval(() => {
    current = Math.min(target, current + step);
    element.textContent = current;
    if (current >= target) window.clearInterval(timer);
  }, 45);
});

// Mobile navigation.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}

document.getElementById('year').textContent = new Date().getFullYear();

// // Contact form functionality
// const carolContactForm = document.getElementById("carolContactForm");
// const carolContactNote = document.getElementById("carolContactNote");

// if (carolContactForm) {
//   carolContactForm.addEventListener("submit", (event) => {
//     event.preventDefault();

//     if (!carolContactForm.reportValidity()) return;

//     const data = new FormData(carolContactForm);

//     const subject = encodeURIComponent(
//       "New video editing project inquiry"
//     );

//     const body = encodeURIComponent(
//       `Name: ${data.get("name")}\n` +
//       `Email: ${data.get("email")}\n` +
//       `Video type: ${data.get("videoType")}\n` +
//       `Number of videos: ${data.get("quantity")}\n` +
//       `Platform: ${data.get("platform")}\n\n` +
//       `Project details:\n${data.get("message")}`
//     );

//     window.location.href =
//       `mailto:carol@example.com?subject=${subject}&body=${body}`;

//     if (carolContactNote) {
//       carolContactNote.textContent =
//         "Your email app should open with your project details.";
//     }
//   });
// }


/* =========================================
   CAROL.EDIT — WHATSAPP CONTACT FORM
========================================= */

const carolContactForm = document.getElementById("carolContactForm");
const carolContactNote = document.getElementById("carolContactNote");

if (carolContactForm) {
  carolContactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!carolContactForm.reportValidity()) return;

    const data = new FormData(carolContactForm);

    const whatsappMessage =
      `Hello Carol! I would like to inquire about your video editing services.\n\n` +
      `CLIENT DETAILS\n` +
      `Name: ${data.get("name")}\n` +
      `Email: ${data.get("email")}\n\n` +
      `PROJECT DETAILS\n` +
      `Video type: ${data.get("videoType")}\n` +
      `Number of videos: ${data.get("quantity")}\n` +
      `Publishing platform: ${data.get("platform")}\n\n` +
      `PROJECT DESCRIPTION\n${data.get("message")}`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    if (carolContactNote) {
  carolContactNote.textContent =
    "Your enquiry is ready! Your project details have been prepared in WhatsApp. Please press Send in WhatsApp to deliver your enquiry to Carol. Carol aims to respond within 24 hours. Thank you for considering CAROL!";
}
  });
}



/* =========================================
   CAROL.EDIT — PAGE LOADER FUNCTION
========================================= */

window.addEventListener("load", function () {

    const pageLoader = document.getElementById("pageLoader");

    // Make sure the loader exists
    if (!pageLoader) return;

    // Wait briefly before hiding the loader
    setTimeout(function () {

        pageLoader.classList.add("loader-hidden");

        // Remove loader after its fade-out animation
        setTimeout(function () {
            pageLoader.remove();
        }, 850);

    }, 300);

});


/* =========================================
   CAROL.EDIT — ABOUT SCROLL REVEAL
========================================= */

const aboutRevealItems = document.querySelectorAll(
  '#about [data-about-reveal]'
);

if ('IntersectionObserver' in window) {

  const aboutObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('about-visible');

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );

  aboutRevealItems.forEach((item) => {
    aboutObserver.observe(item);
  });

} else {

  aboutRevealItems.forEach((item) => {
    item.classList.add('about-visible');
  });

}


// /* =========================================
//    CAROL.EDIT — PORTFOLIO FILTERS
// ========================================= */

// const portfolioFilterButtons = document.querySelectorAll(
//   '.portfolio-filter'
// );

// const portfolioCards = document.querySelectorAll(
//   '.portfolio-card'
// );

// portfolioFilterButtons.forEach((button) => {

//   button.addEventListener('click', () => {

//     const selectedCategory = button.dataset.filter;

//     // Update the active filter button
//     portfolioFilterButtons.forEach((item) => {
//       item.classList.remove('active');
//       item.setAttribute('aria-pressed', 'false');
//     });

//     button.classList.add('active');
//     button.setAttribute('aria-pressed', 'true');

//     // Show only matching projects
//     portfolioCards.forEach((card) => {

//       const cardCategory = card.dataset.category;

//       const shouldShow =
//         selectedCategory === 'all' ||
//         selectedCategory === cardCategory;

//       card.classList.toggle('is-hidden', !shouldShow);

//     });

//   });

// });


// /* =========================================
//    CAROL.EDIT — PORTFOLIO SCROLL REVEAL
// ========================================= */

// const portfolioRevealItems = document.querySelectorAll(
//   '.portfolio-section .portfolio-reveal'
// );

// if ('IntersectionObserver' in window) {

//   const portfolioObserver = new IntersectionObserver(
//     (entries, observer) => {

//       entries.forEach((entry) => {

//         if (entry.isIntersecting) {

//           entry.target.classList.add('portfolio-visible');

//           observer.unobserve(entry.target);

//         }

//       });

//     },
//     {
//       threshold: 0.12
//     }
//   );

//   portfolioRevealItems.forEach((item) => {
//     portfolioObserver.observe(item);
//   });

// } else {

//   portfolioRevealItems.forEach((item) => {
//     item.classList.add('portfolio-visible');
//   });

// }



/* ==========================================
   CAROL - PREMIUM SCROLL ANIMATIONS
========================================== */

function initCarolAnimations() {

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* HERO ENTRANCE */
  const heroElements = document.querySelectorAll(
    ".hero .badge, " +
    ".hero .hero-kicker, " +
    ".hero h1, " +
    ".hero-copy, " +
    ".hero-btns, " +
    ".hero-note, " +
    ".hero .stats-grid"
  );

  heroElements.forEach((element, index) => {
    element.classList.add("hero-reveal");

    element.style.setProperty(
      "--reveal-delay",
      `${index * 120}ms`
    );
  });

  /* ELEMENTS TO REVEAL */
  const selectors = [
    "section:not(.hero)",
    "section:not(.hero) .sec-head",
    "section:not(.hero) article",
    "section:not(.hero) .service-card",
    "section:not(.hero) .service-item",
    "section:not(.hero) .portfolio-card",
    "section:not(.hero) .portfolio-item",
    "section:not(.hero) .work-card",
    "section:not(.hero) .project-card",
    "section:not(.hero) .video-card",
    "section:not(.hero) .stat-box",
    "section:not(.hero) .compare-wrap",
    "section:not(.hero) .contact-panel",
    "section:not(.hero) .about-content",
    "section:not(.hero) .about-image"
  ];

  const targets = document.querySelectorAll(
    selectors.join(", ")
  );

  /* ADD REVEAL CLASSES AND STAGGER CARDS */
  const cardSelector = [
    ".service-card",
    ".service-item",
    ".portfolio-card",
    ".portfolio-item",
    ".work-card",
    ".project-card",
    ".video-card",
    ".stat-box"
  ].join(", ");

  targets.forEach(element => {

    element.classList.add("carol-reveal");

    if (element.matches(cardSelector)) {

      const siblings = Array.from(
        element.parentElement.children
      ).filter(item => item.matches(cardSelector));

      const index = siblings.indexOf(element);

      element.style.setProperty(
        "--carol-delay",
        `${(index % 4) * 100}ms`
      );
    }
  });

  /* SHOW EVERYTHING WHEN MOTION IS REDUCED */
  if (reduceMotion) {
    targets.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  /* SET UP SCROLL DIRECTION */
  let lastScrollY = window.scrollY;
  let ticking = false;

  document.body.dataset.scrollDirection = "down";

  function detectScrollDirection() {

    const currentScrollY = window.scrollY;

    if (Math.abs(currentScrollY - lastScrollY) > 2) {

      document.body.dataset.scrollDirection =
        currentScrollY < lastScrollY ? "up" : "down";

      lastScrollY = currentScrollY;
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {

    if (!ticking) {
      window.requestAnimationFrame(
        detectScrollDirection
      );

      ticking = true;
    }

  }, { passive: true });

  /* REVEAL IN BOTH SCROLL DIRECTIONS */
  if (!("IntersectionObserver" in window)) {

    targets.forEach(element => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

        } else {

          // Hide it again so it can animate on re-entry
          entry.target.classList.remove("is-visible");

        }

      });

    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -25px 0px"
    }
  );

  targets.forEach(element => {
    observer.observe(element);
  });

}

/* INITIALIZE AFTER PAGE LOAD */
if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initCarolAnimations
  );

} else {

  initCarolAnimations();

}


/* =====================================
   CAROL - GLOWING GOLD PARTICLES
===================================== */

function initCarolParticles() {

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) return;

  const areas = document.querySelectorAll(
    "header, footer, .site-header, .site-footer"
  );

  areas.forEach(area => {

    if (area.querySelector(".carol-particles")) return;

    const canvas = document.createElement("canvas");

    canvas.className = "carol-particles";
    canvas.setAttribute("aria-hidden", "true");

    area.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame;
    let running = false;
    let inViewport = true;
    let lastFrame = 0;

    const colours = [
      [215, 182, 90],  // Signature CAROL gold
      [243, 235, 221], // Champagne
      [232, 207, 160]  // Soft gold
    ];

    function createParticle() {

      return {
        x: Math.random() * width,
        y: Math.random() * height,

        // Larger particles
        radius: Math.random() * 1.8 + 1.4,

        // Gentle floating movement
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: Math.random() * 0.25 + 0.10,

        phase: Math.random() * Math.PI * 2,

        colour: colours[
          Math.floor(Math.random() * colours.length)
        ]
      };
    }

    function resizeCanvas() {

      const rect = area.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const ratio = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);

      ctx.setTransform(
        ratio, 0, 0, ratio, 0, 0
      );

      // More particles and larger visible coverage
      const count = Math.max(
        16,
        Math.min(
          55,
          Math.round(width * height / 6000)
        )
      );

      particles = Array.from(
        { length: count },
        createParticle
      );
    }

    function animate(time) {

      if (!running) return;

      animationFrame = requestAnimationFrame(animate);

      if (time - lastFrame < 33) return;

      lastFrame = time;

      ctx.clearRect(0, 0, width, height);

      particles.forEach(particle => {

        particle.x += particle.speedX;
        particle.y -= particle.speedY;

        // Reposition particles when they leave the canvas
        if (particle.y < -5) {
          particle.y = height + 5;
          particle.x = Math.random() * width;
        }

        if (particle.x < -5) particle.x = width + 5;
        if (particle.x > width + 5) particle.x = -5;

        // Visible but gentle twinkle
        const glow =
          0.35 +
          (Math.sin(time * 0.0015 + particle.phase) + 1) * 0.22;

        const [r, g, b] = particle.colour;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        // Golden glow around each particle
        ctx.shadowColor =
          `rgba(${r}, ${g}, ${b}, 0.9)`;

        ctx.shadowBlur = 12;

        ctx.fillStyle =
          `rgba(${r}, ${g}, ${b}, ${glow})`;

        ctx.fill();

        ctx.shadowBlur = 0;

      });
    }

    function updateAnimation() {

      const shouldRun =
        inViewport && !document.hidden;

      if (shouldRun && !running) {

        running = true;
        lastFrame = 0;

        animationFrame = requestAnimationFrame(animate);
      }

      if (!shouldRun && running) {

        running = false;

        cancelAnimationFrame(animationFrame);
      }
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    if ("ResizeObserver" in window) {

      const resizeObserver = new ResizeObserver(
        resizeCanvas
      );

      resizeObserver.observe(area);
    }

    if ("IntersectionObserver" in window) {

      const visibilityObserver = new IntersectionObserver(
        entries => {

          inViewport = entries[0].isIntersecting;

          updateAnimation();

        }
      );

      visibilityObserver.observe(area);
    }

    document.addEventListener(
      "visibilitychange",
      updateAnimation
    );

    updateAnimation();

  });
}

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initCarolParticles
  );

} else {

  initCarolParticles();

}


// =========================================
// CAROL PORTFOLIO FILTERS
// =========================================

const portfolioFilters = document.querySelectorAll(".portfolio-filter");
const portfolioCards = document.querySelectorAll(".portfolio-card");

portfolioFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedCategory = filterButton.dataset.filter;

    // Update active filter
    portfolioFilters.forEach((button) => {
      button.classList.remove("active");
    });

    filterButton.classList.add("active");

    // Show matching projects
    portfolioCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      if (
        selectedCategory === "all" ||
        cardCategory === selectedCategory
      ) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});


// =========================================
// CAROL PORTFOLIO VIDEO VIEWER
// =========================================

const portfolioModal = document.getElementById("portfolioModal");
const portfolioModalVideo = document.getElementById("portfolioModalVideo");
const portfolioModalTitle = document.getElementById("portfolioModalTitle");
const portfolioModalClose = document.querySelector(".portfolio-modal-close");
const portfolioPlayButtons = document.querySelectorAll(".portfolio-play");

function closePortfolioVideo() {
  if (!portfolioModal || !portfolioModalVideo) return;

  portfolioModalVideo.pause();
  portfolioModalVideo.removeAttribute("src");
  portfolioModalVideo.load();

  portfolioModal.classList.remove("is-open");
  portfolioModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

portfolioPlayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const videoPath = button.dataset.video;
    const videoTitle = button.dataset.title;

    if (!videoPath || !portfolioModal || !portfolioModalVideo) return;

    portfolioModalTitle.textContent = videoTitle || "Project video";
    portfolioModalVideo.src = videoPath;

    portfolioModal.classList.add("is-open");
    portfolioModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    portfolioModalVideo.play().catch(() => {
      // The video remains available through its normal play controls.
    });
  });
});

if (portfolioModalClose) {
  portfolioModalClose.addEventListener("click", closePortfolioVideo);
}

// Close when clicking outside the video
if (portfolioModal) {
  portfolioModal.addEventListener("click", (event) => {
    if (event.target === portfolioModal) {
      closePortfolioVideo();
    }
  });
}

// Close with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePortfolioVideo();
  }
});


// =========================================
// PORTFOLIO REVEAL ANIMATION
// =========================================

const portfolioRevealItems = document.querySelectorAll(".portfolio-reveal");

if ("IntersectionObserver" in window) {
  const portfolioObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("portfolio-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  portfolioRevealItems.forEach((item) => {
    portfolioObserver.observe(item);
  });
} else {
  portfolioRevealItems.forEach((item) => {
    item.classList.add("portfolio-visible");
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const portfolio = document.querySelector(".carol-work");

  if (!portfolio) return;

  // CATEGORY FILTERS
  const filterButtons = portfolio.querySelectorAll(".carol-work__filter");
  const projectCards = portfolio.querySelectorAll(".carol-work__card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.remove("is-active");
      });

      button.classList.add("is-active");

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow =
          selectedCategory === "all" || category === selectedCategory;

        card.classList.toggle("is-hidden", !shouldShow);

        // Stop a video if its card is filtered out
        if (!shouldShow) {
          const video = card.querySelector(".carol-work__video");

          if (video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
            card.querySelector(".carol-work__media")
              .classList.remove("is-playing");
          }
        }
      });
    });
  });

  // THUMBNAIL PLACEHOLDERS
  const thumbnails = portfolio.querySelectorAll(".carol-work__thumbnail");

  thumbnails.forEach((image) => {
    const media = image.closest(".carol-work__media");

    image.addEventListener("load", () => {
      if (image.naturalWidth > 0) {
        media.classList.add("has-thumbnail");
      }
    });

    image.addEventListener("error", () => {
      media.classList.remove("has-thumbnail");
    });

    // Handles images already loaded from cache
    if (image.complete && image.naturalWidth > 0) {
      media.classList.add("has-thumbnail");
    }
  });

  // VIDEO PLAY BUTTONS
  const playButtons = portfolio.querySelectorAll(".carol-work__play");

  playButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const media = button.closest(".carol-work__media");
      const video = media.querySelector(".carol-work__video");
      const videoPath = button.dataset.video;

      if (!video || !videoPath) return;

      // Stop any other portfolio video first
      portfolio.querySelectorAll(".carol-work__video").forEach((otherVideo) => {
        if (otherVideo !== video) {
          otherVideo.pause();
          otherVideo.removeAttribute("src");
          otherVideo.load();

          otherVideo.closest(".carol-work__media")
            .classList.remove("is-playing");
        }
      });

      video.src = videoPath;
      media.classList.add("is-playing");

      video.play().catch(() => {
        // The browser may require the user to press play again.
      });
    });
  });
});
