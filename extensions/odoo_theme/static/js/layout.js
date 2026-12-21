/* global _scrollToCenter */ // see utils.js
(function ($) {

    document.addEventListener('DOMContentLoaded', () => {
        _prepareImages();
        _openExternalLinksInNewTab();
        _flagToctrees();
        _prepareSearch();
        _prepareSections();
        _fitStickyColumns();
    });

    // In its own listener, as it fails without Bootstrap's script.
    document.addEventListener('DOMContentLoaded', () => _prepareDefinitions());

    /**
     * Style the images, and open them in a modal when clicked.
     */
    const _prepareImages = () => {
        const content = document.getElementById('o_content');
        const closeLabel = document.getElementById('wrap').dataset.closeLabel;

        let imageModalId = 0;
        content.querySelectorAll('img').forEach(image => {
            // Enforce the presence of the `img-fluid` class on all images.
            image.classList.add('img-fluid');
            // Card images use Bootstrap's card-img-top styling; img-thumbnail adds unwanted
            // border and padding that breaks the edge-to-edge card layout.
            if (!image.classList.contains('card-img-top')) {
                image.classList.add('img-thumbnail');
            }

            // Add a modal to each image that does not explicitly block it and has no target.
            if (!image.classList.contains('o-no-modal') && image.parentElement.tagName !== 'A') {
                const modalContainer = document.createElement('div');
                modalContainer.innerHTML = `<div id="modal-${imageModalId}" class="modal fade" tabindex="-1">
                       <div class="modal-dialog modal-dialog-centered">
                         <div class="modal-content">
                           <div class="modal-header">
                              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                           </div>
                           <div class="modal-body">
                              <img src="${image.src}" alt="${image.alt}" class="o-no-modal img-fluid img-thumbnail"/>
                           </div>
                         </div>
                       </div>
                     </div>
                `;
                modalContainer.querySelector('.btn-close').setAttribute('aria-label', closeLabel);
                image.parentNode.append(modalContainer);
                image.setAttribute('data-bs-toggle', 'modal');
                image.setAttribute('data-bs-target', `#modal-${imageModalId}`);

                // Put the framed images on a mat, which tells the screenshots from the live content.
                if (image.classList.contains('img-thumbnail') && image.parentElement.tagName !== 'P') {
                    const mat = document.createElement('span');
                    mat.classList.add('o_image');
                    if (image.classList.contains('align-center')) {
                        mat.classList.add('align-center');
                    }
                    image.before(mat);
                    mat.append(image);
                }
                imageModalId++;
            }
        });
    };

    /**
     * Make all external links open in a new tab by default.
     */
    const _openExternalLinksInNewTab = () => {
        const content = document.getElementById('o_content');
        content.querySelectorAll('a.external').forEach(externalLink => {
            externalLink.setAttribute('target', '_blank');
        });
    };

    /**
     * Add the classes that style the toctrees of the page according to their depth.
     */
    const _flagToctrees = () => {
        let canAccessAllL1Toctrees = true; // Whether all direct children have a ref.
        const toctreeWrapper = document.querySelector('.toctree-wrapper');
        toctreeWrapper?.querySelectorAll('.toctree-l1').forEach(l1Toctree => {
            // Flag L2 toctrees that have L3 children.
            if (l1Toctree.querySelector('.toctree-l3')) {
                l1Toctree.querySelectorAll('.toctree-l2').forEach (l2Toctree => {
                    l2Toctree.classList.add('o_toc_contains_l3');
                });
            }
            if (l1Toctree.querySelector('a').getAttribute('href') === '#') {
                canAccessAllL1Toctrees = false;
            }
        });
        if (canAccessAllL1Toctrees) {
            // Use the style of L2 toctrees on L1 toctrees.
            toctreeWrapper?.classList.add('o_toc_l1_to_l2');
        }
    };

    /**
     * Open and close the search field, folded into a button of the header below md.
     */
    const _prepareSearch = () => {
        const mainHeader = document.querySelector('.o_main_header');
        const searchToggle = mainHeader.querySelector('.o_search_toggle');
        const setSearchOpen = isOpen => {
            mainHeader.classList.toggle('o_search_open', isOpen);
            searchToggle.setAttribute('aria-expanded', isOpen);
            (isOpen ? mainHeader.querySelector('#q') : searchToggle).focus();
        };
        searchToggle.addEventListener('click', () => setSearchOpen(true));
        mainHeader.querySelector('.o_search_close').addEventListener('click', () => setSearchOpen(false));
        mainHeader.addEventListener('keydown', event => {
            if (event.key === 'Escape' && mainHeader.classList.contains('o_search_open')) {
                setSearchOpen(false);
            }
        });
    };

    /**
     * Scroll the current section tab into view when the tabs overflow, and fade out the edges under
     * which the others scroll.
     */
    const _prepareSections = () => {
        const sections = document.querySelector('.o_sections');
        const updateSectionsFade = () => {
            const scrollEnd = sections.scrollWidth - sections.clientWidth;
            sections.classList.toggle('o_scroll_start', sections.scrollLeft > 0);
            sections.classList.toggle('o_scroll_end', sections.scrollLeft < scrollEnd - 1);
        };
        // The tabs are measured in their final font.
        document.fonts.ready.then(() => {
            const activeSection = sections.querySelector('.nav-link.active');
            if (activeSection) {
                _scrollToCenter(sections, activeSection);
            }
            updateSectionsFade();
        });
        sections.addEventListener('scroll', updateSectionsFade, { passive: true });
        window.addEventListener('resize', updateSectionsFade);
    };

    /**
     * End the side navigation and "On this page" above the footer when it comes into view.
     *
     * They stick under the header, as tall as the window: the footer would push them under it.
     */
    const _fitStickyColumns = () => {
        const footer = document.querySelector('footer');
        const stickyColumns = document.querySelectorAll('.o_side_nav, aside.o_page_toc');
        let footerOverlap = 0;
        const updateFooterOverlap = () => {
            const overlap = Math.max(0, Math.ceil(window.innerHeight - footer.getBoundingClientRect().top));
            if (overlap !== footerOverlap) {
                footerOverlap = overlap;
                stickyColumns.forEach(column => column.style.setProperty('--o-footer-overlap', `${overlap}px`));
            }
        };
        document.addEventListener('scroll', updateFooterOverlap, { passive: true });
        window.addEventListener('resize', updateFooterOverlap);
        updateFooterOverlap();
    };

    /**
     * Show the definition of the terms and abbreviations in a popover on hover, click and keyboard
     * focus. Escape hides it.
     */
    const _prepareDefinitions = () => {
        const content = document.getElementById('o_content');
        const terms = content.querySelectorAll('abbr[data-bs-content], dfn[data-bs-content]');
        terms.forEach(term => {
            term.tabIndex = 0;
            new bootstrap.Popover(term, { placement: 'top', trigger: 'hover focus' });
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                terms.forEach(term => bootstrap.Popover.getInstance(term).hide());
            }
        });
    };

})();
