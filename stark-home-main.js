const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { setMenu(false); menu.focus(); } });
matchMedia('(min-width: 541px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
const date = new Date();
const dateLabel = document.getElementById('current-date');
dateLabel.dateTime = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
dateLabel.textContent = `${date.getDate()} ${new Intl.DateTimeFormat('en', { month: 'short' }).format(date)}`;
