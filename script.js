const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.getElementById('navLinks');
const copyEmailBtn = document.getElementById('copyEmail');
const message = document.getElementById('message');

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('show');
  menuBtn.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('show');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});
