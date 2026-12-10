console.log('friends.js loaded');


const heading = document.querySelector('main h2');
const listViews = document.querySelectorAll('.search-bar-container, .friend-list-content');
const detailViews = document.querySelectorAll('.friend-details');
const rows = document.querySelectorAll('tbody tr[data-friend]');
const searchInput = document.querySelector('#searchBar');
const noResults = document.querySelector('.no-results-message');

// open a friend's records
function openFriend(row) {
    heading.textContent = row.cells[0].textContent;
    listViews.forEach(el => el.hidden = true);
    detailViews.forEach(view => {
        view.hidden = view.dataset.friend !== row.dataset.friend;
    });
}

rows.forEach(row => {
    row.addEventListener('click', () => openFriend(row));
    row.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openFriend(row);
        }
    });
});

// filter the table while typing
searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    rows.forEach(row => {
        const matches = row.cells[0].textContent.toLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visibleCount++;
    });

    noResults.style.display = visibleCount === 0 ? 'table-row' : '';
});