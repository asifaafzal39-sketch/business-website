const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle the navigation on small screens.
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// Close the menu after choosing a section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  });
});

const form = document.querySelector('#contact-form');
const fields = {
  name: document.querySelector('#name'),
  email: document.querySelector('#email'),
  phone: document.querySelector('#phone'),
  message: document.querySelector('#message')
};
const success = document.querySelector('#form-success');

function showError(field, message) {
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Keep this demo entirely in the browser.
  success.textContent = '';

  const errors = {
    name: fields.name.value.trim().length >= 3 ? '' : 'Please enter at least 3 characters.',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim()) ? '' : 'Enter a valid email address.',
    phone: /^03\d{9}$/.test(fields.phone.value.trim()) ? '' : 'Enter an 11-digit number starting with 03.',
    message: fields.message.value.trim().length >= 10 ? '' : 'Please write at least 10 characters.'
  };

  Object.keys(fields).forEach((key) => showError(fields[key], errors[key]));
  const firstInvalid = Object.keys(errors).find((key) => errors[key]);
  if (firstInvalid) {
    fields[firstInvalid].focus();
    return;
  }

  success.textContent = 'Thanks! Your sample booking request is ready. No data was sent.';
  form.reset();
  Object.values(fields).forEach((field) => showError(field, ''));
});
