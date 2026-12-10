(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var form = document.getElementById('inquiry-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    var action = form.getAttribute('action') || '';
    if (action.indexOf('REPLACE_WITH_YOUR_FORM_ID') !== -1) {
      event.preventDefault();
      var box = document.getElementById('form-error');
      if (box) {
        box.textContent = 'Endpoint not configured yet. Replace the form action in inquiry.html, or use the email / messaging details on the Contact page.';
        box.hidden = false;
      }
    }
  });
})();
