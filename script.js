const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
const year = document.querySelector('[data-year]');
const briefingForm = document.querySelector('#briefingForm');

if (year) year.textContent = new Date().getFullYear();

function updateHeader(){
  if(header) header.classList.toggle('is-scrolled', window.scrollY > 10);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

if(navToggle && nav){
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));
}

if (briefingForm) {
  briefingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(briefingForm);
    const recipient = briefingForm.dataset.recipient || 'operations@adrastiaanalytics.com';
    const cc = briefingForm.dataset.cc || 'reports@adrastiaanalytics.com';
    const subject = 'Adrastia Analytics government briefing request';
    const body = [
      'New briefing request from adrastiaanalytics.com',
      '',
      `Name: ${data.get('name') || ''}`,
      `Organization: ${data.get('organization') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Inquiry Type: ${data.get('inquiry') || ''}`,
      '',
      'Message:',
      `${data.get('message') || ''}`,
      '',
      'Sent from the Adrastia Analytics website contact form.'
    ].join('\n');

    window.location.href = `mailto:${encodeURIComponent(recipient)}?cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
