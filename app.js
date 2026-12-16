const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';

// Catalog filtering
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });

  const filter = button.dataset.filter;
  products.forEach(card => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.hidden = !visible;
  });
}));

// Live cake estimate
const weight = document.querySelector('#weight');
const filling = document.querySelector('#filling');
const totalPrice = document.querySelector('#totalPrice');
const decorInputs = document.querySelectorAll('input[name="decor"]');

function calculatePrice() {
  const decor = Number(document.querySelector('input[name="decor"]:checked')?.value || 0);
  const total = Number(weight.value) + Number(filling.value) + decor;
  totalPrice.textContent = money(total);
}

[weight, filling, ...decorInputs].forEach(input => input.addEventListener('change', calculatePrice));

// Demo order modal
const modal = document.querySelector('#orderModal');
const modalProduct = document.querySelector('#modalProduct');
const orderForm = document.querySelector('#orderForm');
const successMessage = document.querySelector('#successMessage');
let lastFocusedElement = null;

function openModal(label) {
  lastFocusedElement = document.activeElement;
  modalProduct.textContent = label;
  successMessage.hidden = true;
  orderForm.hidden = false;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('input[name="name"]').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

document.querySelectorAll('[data-order]').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.product-card');
  openModal(`${card.dataset.name} · от ${money(Number(card.dataset.price))}. ${card.dataset.desc}`);
}));

document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  orderForm.hidden = true;
  successMessage.hidden = false;
});

document.querySelector('#builderForm').addEventListener('submit', event => {
  event.preventDefault();
  const selectedWeight = weight.selectedOptions[0].dataset.label;
  const fillingLabel = filling.selectedOptions[0].textContent;
  const decorLabel = document.querySelector('input[name="decor"]:checked').nextElementSibling.textContent;
  openModal(`Торт на заказ · ${selectedWeight} · ${fillingLabel} · ${decorLabel} · примерная стоимость ${totalPrice.textContent}`);
});

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open', !expanded);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}
