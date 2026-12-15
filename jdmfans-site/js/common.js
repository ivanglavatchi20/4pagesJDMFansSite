const pages = [['index.html', 'Home'], ['gallery.html', 'Gallery'], ['timeline.html', 'Timeline'], ['about.html', 'About'], ['contact.html', 'Contact']];
let current = location.pathname.split('/').pop() || 'index.html';
if (current == 'car.html') current = 'gallery.html';

let links = '';
for (let i = 0; i < pages.length; i++) {
  const mark = pages[i][0] == current ? ' aria-current="page"' : '';
  links += '<a href="' + pages[i][0] + '"' + mark + '>' + pages[i][1] + '</a>';
}
document.body.insertAdjacentHTML('afterbegin',
  '<header class="header"><div class="wrap bar"><a class="logo" href="index.html">JDM<b>Fans</b></a>' +
  '<button class="burger" aria-label="Open menu" aria-expanded="false">&#9776;</button>' +
  '<nav id="menu" aria-label="Main">' + links + '</nav></div></header>');
document.body.insertAdjacentHTML('beforeend',
  '<footer class="footer"><div class="wrap bar"><a class="logo" href="index.html">JDM<b>Fans</b>.com</a><nav aria-label="Footer">' + links + '</nav></div></footer>');

const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = open ? '&#10005;' : '&#9776;';
}
burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
document.addEventListener('keydown', function (e) { if (e.key == 'Escape') setMenu(false); });

function getFavs() {
  try { return JSON.parse(localStorage.getItem('jdm-favs')) || []; } catch (e) { return []; }
}
function toggleFav(id) {
  const favs = getFavs();
  const pos = favs.indexOf(id);
  if (pos == -1) favs.push(id); else favs.splice(pos, 1);
  try { localStorage.setItem('jdm-favs', JSON.stringify(favs)); } catch (e) {}
  return pos == -1;
}
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.heart, .fav-btn');
  if (!btn) return;
  btn.setAttribute('aria-pressed', toggleFav(btn.dataset.id));
  if (typeof onFavChange == 'function') onFavChange();
});

function cardHTML(c) {
  const isFav = getFavs().indexOf(c.id) != -1;
  return '<article class="card">' +
    '<a class="photo" href="car.html?id=' + c.id + '" aria-label="' + c.brand + ' ' + c.name + '"><span>' + c.name + '</span>' +
    '<img src="img/' + c.id + '.jpg" alt="' + c.brand + ' ' + c.name + '" loading="lazy" onerror="this.remove()"></a>' +
    '<button class="heart" data-id="' + c.id + '" aria-pressed="' + isFav + '" aria-label="Save ' + c.name + ' to favourites">&#9829;</button>' +
    '<div class="info"><h3>' + c.brand + ' ' + c.name + '</h3><p>' + c.year + ', ' + c.drive + '</p><p>' + c.note + '</p></div></article>';
}
