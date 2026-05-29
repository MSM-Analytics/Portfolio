window.addEventListener('load', () => {

  window.toggleCat = function(btn) {
    btn.classList.toggle('open');

    const sub = btn.nextElementSibling;

    if (sub) {
      sub.classList.toggle('open');
    }
  };

  window.toggleSub = function(btn) {
    btn.classList.toggle('open');

    const items = btn.nextElementSibling;

    if (items) {
      items.classList.toggle('open');
    }
  };

  document.querySelectorAll('.filter-pill').forEach(p => {

    p.addEventListener('click', () => {

      document
        .querySelectorAll('.filter-pill')
        .forEach(x => x.classList.remove('active'));

      p.classList.add('active');

    });

  });

});