const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = 'Please complete all fields before submitting.';
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your message has been received.`;
  form.reset();
});
