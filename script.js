// Smooth scroll to section
function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Prevent default link + scroll
function nav(e, id) {
  e.preventDefault();
  goTo(id);
}

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// Scroll-reveal + skill bar animation
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('.skill-fill[data-width]').forEach(b => {
      b.style.width = b.dataset.width + '%';
    });
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .stagger').forEach(el => io.observe(el));
