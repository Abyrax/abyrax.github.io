(function () {
  var trackingKeys = ['pt', 'ct', 'mt', 'at'];
  var incoming = new URLSearchParams(window.location.search);
  var tracking = new URLSearchParams();
  trackingKeys.forEach(function (key) {
    var value = incoming.get(key);
    if (value) tracking.set(key, value);
  });

  var query = tracking.toString();
  if (query) {
    document.querySelectorAll('[data-language]').forEach(function (link) {
      var url = new URL(link.getAttribute('href'), window.location.href);
      url.search = query;
      link.href = url.toString();
    });
  }

  var link = document.querySelector('[data-app-store]');
  if (!link) return;
  var destination = new URL(link.href);
  tracking.forEach(function (value, key) {
    destination.searchParams.set(key, value);
  });
  if ((tracking.has('pt') || tracking.has('ct')) && !destination.searchParams.has('mt')) {
    destination.searchParams.set('mt', '8');
  }
  link.href = destination.toString();

  var menu = document.querySelector('details.languages');
  if (menu) {
    document.addEventListener('click', function (event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        var summary = menu.querySelector('summary');
        if (summary) summary.focus();
      }
    });
  }
})();
