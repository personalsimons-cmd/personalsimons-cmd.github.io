// es werden keine echten daten gespeichert
function show(id) {
  const target = document.getElementById(id);
  target.hidden = false;
  target.focus();
}
for (const form of document.querySelectorAll('form[data-mock]')) {
  form.querySelector('[type=submit]').disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.hidden = true;
    show(form.dataset.mock);
  });
}
const confirmButton = document.getElementById('confirm');
if (confirmButton) confirmButton.addEventListener('click', () => {
  document.getElementById('step2').hidden = true;
  show('done');
});
