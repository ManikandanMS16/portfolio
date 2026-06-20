/* =====================================================
   Portfolio — Manikandan M S
   script.js — Interactions & Animations
===================================================== */

// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Scroll effect on navbar
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  animateOnScroll();
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active link highlighting based on scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        navLinkItems.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ===== TYPED TEXT ANIMATION =====
const typedTextEl = document.getElementById('typedText');
const roles = [
  'Full-Stack Developer',
  'Data Analyst',
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 120;

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typeDelay = 60;
  } else {
    typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typeDelay = 100;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    typeDelay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeDelay = 400;
  }

  setTimeout(typeEffect, typeDelay);
}

setTimeout(typeEffect, 1000);

// ===== PARTICLE SYSTEM =====
const particleContainer = document.getElementById('particles');
const PARTICLE_COUNT = 30;

function createParticle() {
  const particle = document.createElement('div');
  particle.classList.add('particle');

  const size = Math.random() * 4 + 2;
  const left = Math.random() * 100;
  const duration = Math.random() * 15 + 10;
  const delay = Math.random() * 10;
  const colors = ['#7C3AED', '#06B6D4', '#EC4899', '#10B981'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  particle.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${left}%;
    background: ${color};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    box-shadow: 0 0 ${size * 2}px ${color};
  `;

  particleContainer.appendChild(particle);
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  createParticle();
}

// ===== SCROLL REVEAL ANIMATION =====
function animateOnScroll() {
  // Timeline items
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      item.classList.add('visible');
      // Animate grade bars
      const fill = item.querySelector('.grade-fill');
      if (fill) {
        const targetWidth = fill.style.width;
        fill.style.width = targetWidth;
      }
    }
  });

  // Generic fade-in for cards
  const cards = document.querySelectorAll(
    '.skill-category, .project-card, .achievement-card, .cert-card, .exp-card, .stat-card'
  );
  cards.forEach((card, i) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 50);
    }
  });
}

// Initialize card opacity for animation
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll(
    '.skill-category, .project-card, .achievement-card, .cert-card'
  );
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease, box-shadow 0.3s ease';
  });

  // Initial check
  animateOnScroll();
});

// ===== SKILL TAG HOVER TOOLTIPS =====
// Already handled via CSS :hover ::after

// ===== COPY EMAIL =====
function copyEmail() {
  const email = 'manikandanms2006@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    const btn2 = document.getElementById('emailCopyBtn2');
    if (btn2) {
      const originalText = btn2.innerText;
      btn2.innerText = 'Copied!';
      setTimeout(() => {
        btn2.innerText = originalText;
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy email: ', err);
  });
}

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');
  const form = document.getElementById('contactForm');

  // Simulate sending
  btn.disabled = true;
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="animation: spin 1s linear infinite">
      <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor"/>
    </svg>
    Sending...
  `;

  setTimeout(() => {
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      Sent!
    `;
    successMsg.classList.add('show');
    form.reset();

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        Send Message
      `;
      successMsg.classList.remove('show');
    }, 4000);
  }, 1500);
}

// Spin keyframe for loader
const style = document.createElement('style');
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(style);

// ===== SMOOTH REVEAL ON LOAD =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CURSOR GLOW EFFECT =====
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px; height: 300px;
  pointer-events: none;
  z-index: 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.1s ease, top 0.1s ease;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});
