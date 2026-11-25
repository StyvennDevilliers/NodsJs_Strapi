'use strict';

const searchInput = document.getElementById('object-search');

if (searchInput) {
  const rows = Array.from(document.querySelectorAll('#object-list tr'));
  const noResults = document.getElementById('no-results');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleRows = 0;

    rows.forEach((row) => {
      const matches = row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !matches;
      visibleRows += matches ? 1 : 0;
    });

    noResults.hidden = visibleRows > 0;
  });
}
