const brandSel = document.getElementById('brand');
const decadeSel = document.getElementById('decade');
const searchBox = document.getElementById('search');
const onlyFav = document.getElementById('onlyfav');
const grid = document.getElementById('grid');

const brands = [];
const decades = [];
CARS.forEach(function (c) {
  const d = Math.floor(c.year / 10) * 10;
  if (brands.indexOf(c.brand) == -1) brands.push(c.brand);
  if (decades.indexOf(d) == -1) decades.push(d);
});
brands.sort();
decades.sort();
brands.forEach(function (b) { brandSel.innerHTML += '<option>' + b + '</option>'; });
decades.forEach(function (d) { decadeSel.innerHTML += '<option value="' + d + '">' + d + 's</option>'; });

function show() {
  const text = searchBox.value.trim().toLowerCase();
  const favs = getFavs();
  const result = CARS.filter(function (c) {
    if (brandSel.value && c.brand != brandSel.value) return false;
    if (decadeSel.value && Math.floor(c.year / 10) * 10 != decadeSel.value) return false;
    if (onlyFav.checked && favs.indexOf(c.id) == -1) return false;
    if (text && (c.brand + ' ' + c.name).toLowerCase().indexOf(text) == -1) return false;
    return true;
  });
  grid.innerHTML = result.map(cardHTML).join('');
  document.getElementById('count').textContent = 'Showing ' + result.length + ' of ' + CARS.length + ' cars';
  document.getElementById('empty').hidden = result.length > 0;
}
function resetFilters() {
  brandSel.value = '';
  decadeSel.value = '';
  searchBox.value = '';
  onlyFav.checked = false;
  show();
}

searchBox.addEventListener('input', show);
brandSel.addEventListener('change', show);
decadeSel.addEventListener('change', show);
onlyFav.addEventListener('change', show);
document.querySelectorAll('.reset').forEach(function (b) { b.addEventListener('click', resetFilters); });
const onFavChange = show;
show();
