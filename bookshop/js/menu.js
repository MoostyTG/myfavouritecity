const btn = document.getElementById('menu-btn');
const menu = document.getElementById('nav-menu');

btn.addEventListener('click', function() {
  if (menu.classList.contains('show')) {
    menu.classList.remove('show');
  } else {
    menu.classList.add('show');
  }
});
