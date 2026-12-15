const id = new URLSearchParams(location.search).get('id');
let index = -1;
for (let i = 0; i < CARS.length; i++) {
  if (CARS[i].id == id) index = i;
}
const box = document.getElementById('car');

if (index == -1) {
  box.innerHTML = '<div><h1>Car not found</h1><p class="lead">Please choose a car in the <a href="gallery.html"><u>gallery</u></a>.</p></div>';
} else {
  const c = CARS[index];
  const isFav = getFavs().indexOf(c.id) != -1;
  document.title = c.brand + ' ' + c.name + ' \u2014 JDMFans.com';
  box.innerHTML =
    '<div class="photo"><span>' + c.name + '</span><img src="img/' + c.id + '.jpg" alt="' + c.brand + ' ' + c.name + '" onerror="this.remove()"></div>' +
    '<div><p class="tag">' + c.brand + '</p><h1>' + c.name + '</h1><p class="lead">' + c.note + '</p>' +
    '<dl><dt>Brand</dt><dd>' + c.brand + '</dd><dt>Year</dt><dd>' + c.year + '</dd><dt>Decade</dt><dd>' + Math.floor(c.year / 10) * 10 + 's</dd><dt>Drivetrain</dt><dd>' + c.drive + '</dd></dl>' +
    '<button class="btn fav-btn" data-id="' + c.id + '" aria-pressed="' + isFav + '">&#9829; Save to favourites</button></div>';

  const prev = CARS[(index + CARS.length - 1) % CARS.length];
  const next = CARS[(index + 1) % CARS.length];
  document.getElementById('prevnext').innerHTML =
    '<a class="btn" href="car.html?id=' + prev.id + '">&larr; ' + prev.name + '</a>' +
    '<a class="btn" href="car.html?id=' + next.id + '">' + next.name + ' &rarr;</a>';
  document.addEventListener('keydown', function (e) {
    if (e.key == 'ArrowLeft') location.href = 'car.html?id=' + prev.id;
    if (e.key == 'ArrowRight') location.href = 'car.html?id=' + next.id;
  });
}
