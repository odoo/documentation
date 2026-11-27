(function () {

    // The color mode is applied before the page is painted by a script in the <head>: this only
    // switches it, and follows the system preference unless the user chose the other mode.
    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('.o_color_mode_toggle');
        const systemDarkMode = matchMedia('(prefers-color-scheme: dark)');
        const _applyColorMode = colorMode => {
            document.documentElement.dataset.bsTheme = colorMode;
            toggle.setAttribute('aria-pressed', colorMode === 'dark');
        };
        _applyColorMode(document.documentElement.dataset.bsTheme);

        toggle.addEventListener('click', () => {
            const colorMode = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
            _applyColorMode(colorMode);
            try {
                if (systemDarkMode.matches === (colorMode === 'dark')) {
                    localStorage.removeItem('o_color_mode');
                } else {
                    localStorage.setItem('o_color_mode', colorMode);
                }
            } catch {
                // The choice only lasts for the page.
            }
        });

        systemDarkMode.addEventListener('change', event => {
            let storedColorMode = null;
            try {
                storedColorMode = localStorage.getItem('o_color_mode');
            } catch {
                // Follow the system preference.
            }
            if (!storedColorMode) {
                _applyColorMode(event.matches ? 'dark' : 'light');
            }
        });
    });

})();
