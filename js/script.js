// Sticky CTA
const stickyCta = document.getElementById('stickyCta');
const SCROLL_THRESHOLD = 400;
if (stickyCta) {
  window.addEventListener('scroll', () => {
    stickyCta.classList.toggle('is-visible', window.scrollY > SCROLL_THRESHOLD);
  }, { passive: true });
}

// Modal open / close
document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.openModal);
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const modal = el.closest('.modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal[aria-hidden="false"]').forEach(modal => {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }
});

// Form submit
const consultForm = document.getElementById('consultForm');
if (consultForm) {
  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = consultForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем...';

    // TODO: подключить webhook / Telegram-бот / CRM
    // const formData = new FormData(consultForm);
    // await fetch('/api/lead', { method: 'POST', body: formData });

    setTimeout(() => {
      consultForm.innerHTML = '<p class="modal__success">Спасибо! Мы свяжемся с вами в ближайшее время.</p>';
    }, 600);
  });
}

// Burger menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}
