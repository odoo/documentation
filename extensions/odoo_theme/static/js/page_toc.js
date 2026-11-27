(function () {

    // Customize the page TOC
    document.addEventListener('DOMContentLoaded', () => {
        // Loop on all tree of content of the page. There may be from 0 to 2 depending on the page.
        document.querySelectorAll('.o_page_toc_nav').forEach(pageToc => {
            const headingRefs = pageToc.querySelectorAll('a'); // The references to all headings.

            // If the page TOC has less than 2 headings, in addition to the title, keep it hidden.
            if (headingRefs.length <= 2) {
                return;
            }
            pageToc.removeAttribute('hidden');
            _flagActiveTocEntry(pageToc, headingRefs);
        });
    });

    /**
     * Add the class `o_active_toc_entry` on the TOC entry of the section in view.
     *
     * The page TOC shows two levels of headings, and the deeper ones of the section in view and its
     * parents, which get the class `o_open` (see style.scss). Where a level stays hidden, as in the
     * TOC of the side menu, the section in view is flagged through the closest of its shown
     * ancestors.
     *
     * @param {HTMLElement} pageToc - The tree of content of the page.
     * @param {NodeList} headingRefs - The references to all headings.
     */
    const _flagActiveTocEntry = (pageToc, headingRefs) => {
        const header = document.querySelector('header.o_headers');
        const sectionRefs = [...headingRefs].filter(headingRef => {
            // The DOM is searched with querySelector rather than getElementById because
            // auto-documented modules generate ids containing a '.' which would make the search
            // fail.
            const href = headingRef.getAttribute('href');
            headingRef.section = href !== '#' && document.querySelector(
                `section[id="${href.replace('#', '')}"]`
            );
            return headingRef.section;
        });

        const _findActiveHeadingRef = () => {
            // The last section that starts right below the header or above (or the last one, at
            // the bottom of the page, where the last sections can't reach the header).
            if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 1) {
                return sectionRefs[sectionRefs.length - 1];
            }
            const threshold = header.getBoundingClientRect().bottom + 32;
            return sectionRefs.findLast(
                headingRef => headingRef.section.getBoundingClientRect().top <= threshold
            ) || sectionRefs[0];
        };

        const _findShownTocEntry = headingRef => {
            let entry = headingRef;
            while (entry && !entry.checkVisibility()) {
                entry = entry.parentElement.parentElement.closest('li')?.querySelector(':scope > a');
            }
            return entry;
        };

        const _openBranch = headingRef => {
            pageToc.querySelectorAll('li.o_open').forEach(entry => entry.classList.remove('o_open'));
            for (let entry = headingRef?.closest('li'); entry; entry = entry.parentElement.closest('li')) {
                entry.classList.add('o_open');
            }
        };

        let clickedHeadingRef = undefined;
        let activeHeadingRef = undefined;
        let activeTocEntry = undefined;
        const _updateFlags = () => {
            const headingRef = clickedHeadingRef || _findActiveHeadingRef();
            if (headingRef !== activeHeadingRef) {
                _openBranch(headingRef);
                activeHeadingRef = headingRef;
            }
            const tocEntry = _findShownTocEntry(headingRef);
            if (tocEntry !== activeTocEntry) {
                activeTocEntry?.classList.remove('o_active_toc_entry');
                tocEntry?.classList.add('o_active_toc_entry');
                activeTocEntry = tocEntry;
            }
            if (tocEntry) {
                _scrollToEntry(tocEntry);
            }
        };

        // On long pages, the page TOC scrolls: when the entry in view leaves it, it is brought
        // back to the middle, like the current page in the menu. Only the TOC scrolls.
        const _scrollToEntry = tocEntry => {
            const tocRect = pageToc.getBoundingClientRect();
            const entryRect = tocEntry.getBoundingClientRect();
            if (entryRect.top < tocRect.top || entryRect.bottom > tocRect.bottom) {
                pageToc.scrollTop += entryRect.top - tocRect.top - (tocRect.height - entryRect.height) / 2;
            }
        };

        pageToc.addEventListener('click', ev => {
            clickedHeadingRef = ev.target.closest('a[href^="#"]'); // Highlight the clicked ref
            _updateFlags();
        });
        let timeoutId = undefined;
        document.addEventListener('scroll', () => {
            clearTimeout(timeoutId); // For each scroll event, cancel the previous timeout callback
            timeoutId = setTimeout(() => {
                clickedHeadingRef = undefined; // Go back to highlighting the heading ref in view
                _updateFlags();
            }, 100);
            _updateFlags();
        });
        _updateFlags(); // Flag the initially active section before the first scroll event
    };

})();
