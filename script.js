// Personalise this number before publishing. Use country code, digits only (Uganda: 256...).
const WHATSAPP_NUMBER = '256756877517'; // Replace with your own WhatsApp number.
const contactButton = document.getElementById('contactButton');
if (contactButton) {
  const message = encodeURIComponent("Hi Carol, I'm interested in your video editing services. I'd like to discuss a project.");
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
    "Your enquiry is ready! Your project details have been prepared in WhatsApp. Please press Send in WhatsApp to deliver your enquiry to Carol. Carol aims to respond within 24 hours. Thank you for considering CAROL.EDIT!";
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


/* =========================================
   CAROL.EDIT — PORTFOLIO FILTERS
========================================= */

const portfolioFilterButtons = document.querySelectorAll(
  '.portfolio-filter'
);

const portfolioCards = document.querySelectorAll(
  '.portfolio-card'
);

portfolioFilterButtons.forEach((button) => {

  button.addEventListener('click', () => {

    const selectedCategory = button.dataset.filter;

    // Update the active filter button
    portfolioFilterButtons.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Show only matching projects
    portfolioCards.forEach((card) => {

      const cardCategory = card.dataset.category;

      const shouldShow =
        selectedCategory === 'all' ||
        selectedCategory === cardCategory;

      card.classList.toggle('is-hidden', !shouldShow);

    });

  });

});


/* =========================================
   CAROL.EDIT — PORTFOLIO SCROLL REVEAL
========================================= */

const portfolioRevealItems = document.querySelectorAll(
  '.portfolio-section .portfolio-reveal'
);

if ('IntersectionObserver' in window) {

  const portfolioObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('portfolio-visible');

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
    item.classList.add('portfolio-visible');
  });

}
