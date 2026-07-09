const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (form) {
  const inputs = Array.from(form.querySelectorAll('input, textarea'));

  const clearErrors = () => {
    feedback.textContent = '';
    feedback.className = 'form-feedback';
    inputs.forEach((input) => input.classList.remove('invalid'));
  };

  const showError = (input, message) => {
    input.classList.add('invalid');
    const errorText = document.createElement('p');
    errorText.textContent = message;
    feedback.appendChild(errorText);
    feedback.classList.add('error');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    let hasError = false;

    if (!name) {
      showError(form.elements.name, 'Le nom est requis.');
      hasError = true;
    }

    if (!email) {
      showError(form.elements.email, 'L’email est requis.');
      hasError = true;
    } else if (!emailPattern.test(email)) {
      showError(form.elements.email, 'Veuillez saisir une adresse email valide.');
      hasError = true;
    }

    if (!message) {
      showError(form.elements.message, 'Le message est requis.');
      hasError = true;
    }

    if (hasError) {
      feedback.setAttribute('tabindex', '-1');
      feedback.focus();
      return;
    }

    feedback.textContent = 'Merci ! Votre message a bien été envoyé.';
    feedback.classList.add('success');
    form.reset();
  });

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      input.classList.remove('invalid');
      if (feedback.classList.contains('error')) {
        feedback.textContent = '';
        feedback.className = 'form-feedback';
      }
    });
  });
}

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.site-nav a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isActive);
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => observer.observe(section));

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));
