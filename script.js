// Navbar active link highlight on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 80)
      current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current)
      link.classList.add('active');
  });
});

// Form submit feedback
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary');
    btn.textContent = '✔ Request Sent!';
    btn.style.background = '#00ff9d';
    setTimeout(() => {
      btn.textContent = 'Send Request →';
      btn.style.background = '';
    }, 3000);
  });
}
