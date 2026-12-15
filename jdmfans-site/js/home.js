const featured = CARS.filter(function (c) { return c.featured; });
document.getElementById('featured').innerHTML = featured.map(cardHTML).join('');

function onFavChange() {
  const favs = getFavs();
  const list = CARS.filter(function (c) { return favs.indexOf(c.id) != -1; });
  document.getElementById('favs').hidden = list.length == 0;
  document.getElementById('favlist').innerHTML = list.map(function (c) {
    return '<li><a href="car.html?id=' + c.id + '"><b>' + c.brand + ' ' + c.name + '</b><span>' + c.year + '</span></a></li>';
  }).join('');
}
onFavChange();

const brands = {};
const decades = {};
CARS.forEach(function (c) { brands[c.brand] = 1; decades[Math.floor(c.year / 10)] = 1; });
const totals = { cars: CARS.length, brands: Object.keys(brands).length, decades: Object.keys(decades).length };
const noMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el) {
  const end = totals[el.dataset.count];
  if (noMotion) { el.textContent = end; return; }
  let n = 0;
  const timer = setInterval(function () {
    n++;
    el.textContent = n;
    if (n >= end) clearInterval(timer);
  }, 1500 / end);
}
const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { countUp(en.target); watcher.unobserve(en.target); }
  });
});
document.querySelectorAll('[data-count]').forEach(function (el) { watcher.observe(el); });
