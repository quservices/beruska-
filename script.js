const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const header = document.getElementById('header');

if (burger && nav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });
}

document.querySelectorAll('.nav > li.has-drop > a').forEach(a => {
  a.addEventListener('click', (e) => {
    if (window.innerWidth <= 920) {
      e.preventDefault();
      a.parentElement.classList.toggle('open');
    }
  });
});

document.querySelectorAll('.nav a').forEach(a => {
  if (!a.parentElement.classList.contains('has-drop')) {
    a.addEventListener('click', () => {
      if (burger) burger.classList.remove('open');
      if (nav) nav.classList.remove('open');
    });
  }
});

if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 80);
  });
}

const hoursList = document.getElementById('hours-list');
if (hoursList) {
  const today = new Date().getDay();
  const todayLi = hoursList.querySelector(`li[data-day="${today}"]`);
  if (todayLi) todayLi.classList.add('today');
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
