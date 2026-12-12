/* ==========================================================================
   Velnix Digital Solution — team.js
   Live search + category filter for the team grid
   ========================================================================== */
(function () {
  'use strict';

  var grid = document.querySelector('[data-team-grid]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-member]'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-team-filter]'));
  var searchInput = document.querySelector('[data-team-search]');
  var emptyState = document.querySelector('[data-team-empty]');
  var countLabel = document.querySelector('[data-team-count]');

  var state = { category: 'all', query: '' };

  function normalize(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[\u200c\u200f\u200e]/g, ' ')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function apply() {
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute('data-category') || '';
      var haystack = normalize(
        card.getAttribute('data-search') || card.textContent
      );
      var matchCategory = state.category === 'all' || category === state.category;
      var matchQuery = !state.query || haystack.indexOf(state.query) !== -1;
      var show = matchCategory && matchQuery;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle('is-visible', visible === 0);
    }

    if (countLabel) {
      countLabel.textContent = visible === cards.length ? 'همه اعضا' : visible + ' عضو';
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.category = chip.getAttribute('data-team-filter');
      chips.forEach(function (other) {
        other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
      });
      apply();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.query = normalize(searchInput.value);
      apply();
    });

    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        searchInput.value = '';
        state.query = '';
        apply();
      }
    });
  }

  apply();
})();
