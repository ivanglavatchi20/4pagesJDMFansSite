const sorted = CARS.slice().sort(function (a, b) { return a.year - b.year; });
let html = '';
let lastDecade = 0;
sorted.forEach(function (c) {
  const decade = Math.floor(c.year / 10) * 10;
  if (decade != lastDecade) {
    html += '<h2 class="decade">' + decade + 's</h2>';
    lastDecade = decade;
  }
  html += '<a class="tl-item" href="car.html?id=' + c.id + '"><span class="year">' + c.year + '</span>' +
    '<h3>' + c.brand + ' ' + c.name + '</h3><p>' + c.note + '</p></a>';
});
document.getElementById('timeline').innerHTML = html;

const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { en.target.classList.add('show'); watcher.unobserve(en.target); }
  });
}, { threshold: .2 });
document.querySelectorAll('.tl-item').forEach(function (el) { watcher.observe(el); });
