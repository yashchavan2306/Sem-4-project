// script.js - Landing Page JavaScript
// Handles: hamburger menu, smooth scroll, fade-in animations

document.addEventListener('DOMContentLoaded', function () {

  // ---- Hamburger Menu Toggle ----
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ---- Scroll-triggered Fade-in for cards ----
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Apply observer to cards
  var cards = document.querySelectorAll('.about-card, .team-card, .feature-item');
  cards.forEach(function (card, index) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease ' + (index * 0.08) + 's, transform 0.5s ease ' + (index * 0.08) + 's';
    observer.observe(card);
  });

  // ---- Navbar shadow on scroll ----
  var navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 4px 20px rgba(74,144,217,0.18)';
    } else {
      navbar.style.boxShadow = '0 2px 16px rgba(74,144,217,0.1)';
    }
  });

});