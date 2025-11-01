AOS.init({ duration: 700, once: true });

document.addEventListener('DOMContentLoaded', () => {

  // Typed.js intro animation
  new Typed('#typed', {
    strings: ['Frontend Developer', 'Web Animation Enthusiast', 'React Learner'],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 1800,
    loop: true
  });

  // Lottie profile animation
  lottie.loadAnimation({
    container: document.getElementById('lottie-profile'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'https://assets2.lottiefiles.com/packages/lf20_jcikwtux.json'
  });

  // GSAP scroll animations
  gsap.utils.toArray('[data-gsap]').forEach(el => {
    gsap.from(el, {
      y: 20,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%'
      }
    });
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Contact form message
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'Message sent successfully (simulated)!';
      form.reset();
      setTimeout(() => status.textContent = '', 4000);
    });
  }

});
