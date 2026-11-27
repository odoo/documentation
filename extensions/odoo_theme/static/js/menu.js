(function () {

    document.addEventListener('DOMContentLoaded', () => {
        const navigationMenu = document.getElementById('o_main_toctree');
        const sideNav = document.getElementById('o_menu');
        if (!sideNav) {  // The homepage has no side navigation
            return;
        }

        // The entries with a list below them, the groups included, get a chevron that expands and
        // collapses it. An entry without a page of its own toggles its list when clicked, an entry
        // with a page gets a button, placed after it so that hovering the entry can light up the
        // chevron. The path of the current page is expanded.
        navigationMenu.querySelectorAll('li > a + ul').forEach(list => {
            const item = list.parentElement;
            const entry = list.previousElementSibling;
            let toggle = entry;
            if (entry.getAttribute('href') === '#') {
                entry.setAttribute('role', 'button');
            } else {
                toggle = document.createElement('button');
                toggle.type = 'button';
                toggle.className = 'o_menu_toggle';
                toggle.setAttribute('aria-label', entry.textContent.trim());
                entry.after(toggle);
            }
            toggle.insertAdjacentHTML(
                'beforeend',
                '<i class="o_menu_chevron o_icon" data-icon="expand_more" aria-hidden="true"></i>'
            );
            item.classList.add('o_has_children');
            const setExpanded = isExpanded => {
                item.classList.toggle('o_expanded', isExpanded);
                toggle.setAttribute('aria-expanded', isExpanded);
            };
            setExpanded(item.classList.contains('current'));
            toggle.addEventListener('click', event => {
                event.preventDefault();
                setExpanded(!item.classList.contains('o_expanded'));
            });
        });

        // Scroll the side navigation (not the page) to the entry of the current page.
        const currentEntry = navigationMenu.querySelector('a.current');
        if (currentEntry) {
            const offset = currentEntry.getBoundingClientRect().top - sideNav.getBoundingClientRect().top;
            sideNav.scrollTop += offset - sideNav.clientHeight / 2;
        }
    });

})();
