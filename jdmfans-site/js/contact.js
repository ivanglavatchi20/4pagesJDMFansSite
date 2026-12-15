const form = document.getElementById('form');
const subject = document.getElementById('subject');
const carLabel = document.getElementById('carlabel');
const fields = ['name', 'email', 'subject', 'car', 'message'];

function getError(id, value) {
  if (id == 'name' && !/^[A-Za-z\u0400-\u04FF\u0102\u0103\u00C2\u00E2\u00CE\u00EE\u0218\u0219\u021A\u021B \-]{2,40}$/.test(value)) return 'Enter your name (2\u201340 letters)';
  if (id == 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid e-mail address';
  if (id == 'subject' && value == '') return 'Choose a subject';
  if (id == 'car' && subject.value == 'Suggest a car' && (value.length < 2 || value.length > 60)) return 'Enter the car name (2\u201360 characters)';
  if (id == 'message' && value.length < 10) return 'Write at least 10 characters';
  if (id == 'message' && value.length > 500) return 'Maximum 500 characters';
  return '';
}
function check(id) {
  const field = document.getElementById(id);
  const message = getError(id, field.value.trim());
  field.parentNode.querySelector('.error').textContent = message;
  field.classList.toggle('bad', message != '');
  field.classList.toggle('good', message == '' && field.value != '');
  return message == '';
}

subject.addEventListener('change', function () {
  carLabel.hidden = subject.value != 'Suggest a car';
});
fields.forEach(function (id) {
  document.getElementById(id).addEventListener('blur', function () { check(id); });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let allOk = true;
  fields.forEach(function (id) {
    if (!check(id) && allOk) { document.getElementById(id).focus(); allOk = false; }
  });
  if (!allOk) return;
  document.getElementById('who').textContent = document.getElementById('name').value.trim();
  document.getElementById('what').textContent = subject.value == 'Suggest a car'
    ? 'Your suggestion \u201c' + document.getElementById('car').value.trim() + '\u201d was received.'
    : 'Your message was received.';
  form.hidden = true;
  document.getElementById('thanks').hidden = false;
});
document.getElementById('again').addEventListener('click', function () {
  form.reset();
  fields.forEach(function (id) {
    const f = document.getElementById(id);
    f.classList.remove('bad', 'good');
    f.parentNode.querySelector('.error').textContent = '';
  });
  carLabel.hidden = true;
  form.hidden = false;
  document.getElementById('thanks').hidden = true;
});
