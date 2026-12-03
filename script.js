const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const heroScene = document.querySelector('.hero-art');

if (!reduceMotion) {
  document.body.classList.add('motion-ready');
  const revealTargets = document.querySelectorAll('.work-section, .about-grid, .capabilities .section-heading, .skill-group, .contact-inner, .project-row');
  let projectIndex = 0;
  revealTargets.forEach((item) => {
    item.classList.add('reveal-on-scroll');
    if (item.classList.contains('project-row')) {
      item.style.setProperty('--reveal-delay', `${projectIndex * 110}ms`);
      projectIndex += 1;
    }
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((item) => revealObserver.observe(item));
  } else {
    revealTargets.forEach((item) => item.classList.add('is-visible'));
  }
}

if (finePointer && !reduceMotion && heroScene) {
  const student = heroScene.querySelector('.student-scene');
  let frame = 0;
  heroScene.addEventListener('pointermove', (event) => {
    const bounds = heroScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      student.style.setProperty('--look-x', `${x * 5}deg`);
      student.style.setProperty('--look-y', `${y * -3}deg`);
    });
  });
  heroScene.addEventListener('pointerleave', () => {
    student.style.setProperty('--look-x', '0deg');
    student.style.setProperty('--look-y', '0deg');
  });
}
