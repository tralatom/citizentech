const revealNodes = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealNodes.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add('is-visible'));
}

const tiltNodes = document.querySelectorAll('.hover-tilt');

tiltNodes.forEach((node) => {
  node.addEventListener('mousemove', (event) => {
    const rect = node.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    const rotateY = (relX - 0.5) * 5;
    const rotateX = (0.5 - relY) * 4;
    node.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  node.addEventListener('mouseleave', () => {
    node.style.transform = '';
  });
});

const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelectorAll('.main-nav a');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120 && document.body.classList.contains('nav-open')) {
      document.body.classList.remove('nav-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
  });
}
