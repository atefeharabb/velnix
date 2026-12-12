/* ==========================================================================
   Velnix Digital Solution — portfolio.js
   Category filter for the "Our Work" grid
   ========================================================================== */
(function () {
  'use strict';

  var grid = document.querySelector('[data-work-grid]');
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll('[data-work-category]'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-work-filter]'));

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-work-filter');

      filters.forEach(function (other) {
        other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
      });

      items.forEach(function (item) {
        var categories = (item.getAttribute('data-work-category') || '').split(' ');
        var show = value === 'all' || categories.indexOf(value) !== -1;
        item.hidden = !show;
      });
    });
  });
})();
