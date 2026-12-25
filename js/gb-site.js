// Graphics Beyond: filter bar, load-more and the contact form preview.
(function () {
  var PAGE = Infinity; // all projects visible, no load more

  // ---- Our Work filter + load more --------------------------------------
  var grid = document.getElementById('gb-work-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.gb-project'));
    var state = { service: '', industry: '', shown: PAGE };
    var count = document.getElementById('gb-count');
    var more = document.getElementById('gb-load-more');

    function matches(card) {
      return (!state.service || card.getAttribute('data-service') === state.service) &&
             (!state.industry || card.getAttribute('data-industry') === state.industry);
    }

    function render() {
      var filtering = !!(state.service || state.industry);
      var matched = 0;
      cards.forEach(function (card) {
        var ok = matches(card);
        if (ok) matched++;
        var visible = ok && (filtering || matched <= state.shown);
        card.hidden = !visible;
      });
      if (count) count.textContent = matched;
      if (more) more.style.display = (!filtering && matched > state.shown) ? '' : 'none';
    }

    document.querySelectorAll('.gb-filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var type = btn.getAttribute('data-filter-type');
        var value = btn.getAttribute('data-value');
        state[type] = value;
        document.querySelectorAll('.gb-filter[data-filter-type="' + type + '"]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    });

    if (more) {
      more.addEventListener('click', function () {
        state.shown += PAGE;
        render();
      });
    }
    render();
  }

  // ---- Contact form (preview only) ---------------------------------------
  var form = document.getElementById('gb-contact-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var note = document.getElementById('gb-form-note');
      if (note) note.textContent = 'Preview only: the enquiry form is not connected yet, so nothing was sent.';
    });
  }
})();
