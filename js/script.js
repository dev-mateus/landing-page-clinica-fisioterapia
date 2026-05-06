const mobileMenuButton = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');
const faqQuestions = document.querySelectorAll('.faq-question');
const observedSections = document.querySelectorAll('.section-observe');
const backToTopButton = document.querySelector('.back-to-top');
const currentYearElement = document.querySelector('#current-year');

if (currentYearElement) {
  currentYearElement.textContent = String(new Date().getFullYear());
}

if (mobileMenuButton && nav) {
  mobileMenuButton.addEventListener('click', () => {
    const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
    mobileMenuButton.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

faqQuestions.forEach((question) => {
  question.addEventListener('click', () => {
    const answer = question.closest('.faq-item')?.querySelector('.faq-answer');
    const isExpanded = question.getAttribute('aria-expanded') === 'true';

    faqQuestions.forEach((otherQuestion) => {
      const otherAnswer = otherQuestion.closest('.faq-item')?.querySelector('.faq-answer');
      otherQuestion.setAttribute('aria-expanded', 'false');
      if (otherAnswer) otherAnswer.hidden = true;
    });

    if (!isExpanded) {
      question.setAttribute('aria-expanded', 'true');
      if (answer) answer.hidden = false;
    }
  });
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  observedSections.forEach((section) => revealObserver.observe(section));
} else {
  observedSections.forEach((section) => section.classList.add('is-visible'));
}

if (backToTopButton) {
  const toggleBackToTop = () => {
    const shouldShow = window.scrollY > 450;
    backToTopButton.classList.toggle('is-visible', shouldShow);
  };

  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
