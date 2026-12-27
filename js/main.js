// 1) Mobile menu
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = document.getElementById('nav').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// 2) Dark mode, remembered in localStorage
const themeBtn = document.getElementById('themeBtn');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
}
setTheme(localStorage.getItem('theme') === 'dark');
themeBtn.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// 3) Menu filter + live search (menu page only)
const search = document.getElementById('search');
if (search) {
  let category = 'all';
  const buttons = document.querySelectorAll('[data-filter]');
  function update() {
    const word = search.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('.item').forEach(item => {
      const match = (category === 'all' || item.dataset.cat === category) &&
                    item.querySelector('h3').textContent.toLowerCase().includes(word);
      item.hidden = !match;
      if (match) shown++;
    });
    document.getElementById('empty').hidden = shown > 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    buttons.forEach(b => b.classList.toggle('on', b === button));
    update();
  }));
  search.addEventListener('input', update);
}

// 4) FAQ accordion
document.querySelectorAll('.faq button').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', !answer.hidden);
  });
});

// 5) Form validation
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault(); // stop the page from reloading
    let valid = true;
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const today = now.toISOString().slice(0, 10); // local date

    form.querySelectorAll('input').forEach(input => {
      const value = input.value.trim();
      let error = '';
      if (!value) error = 'This field is required.';
      else if (input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter an email like name@example.com.';
      else if (input.name === 'date' && value < today) error = 'Choose today or a later date.';
      else if (input.name === 'guests' && (!Number.isInteger(Number(value)) || value < 1 || value > 10)) error = 'Enter a whole number from 1 to 10.';
      input.parentElement.nextElementSibling.textContent = error;
      if (error) valid = false;
    });

    document.getElementById('success').textContent = valid ? 'Your table is reserved. See you soon!' : '';
    if (valid) form.reset();
  });
}
