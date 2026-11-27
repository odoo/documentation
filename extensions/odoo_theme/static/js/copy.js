(function () {

    // The labels of the languages of code blocks, shown in their header.
    const LANGUAGE_NAMES = {
        bash: 'Bash', console: 'Console', css: 'CSS', csv: 'CSV', doscon: 'Console', html: 'HTML',
        http: 'HTTP', ini: 'INI', java: 'Java', javascript: 'JavaScript', js: 'JavaScript',
        json: 'JSON', nginx: 'Nginx', py: 'Python', pycon: 'Python', python: 'Python',
        python3: 'Python', rst: 'RST', scss: 'SCSS', sh: 'Shell', shell: 'Shell', sql: 'SQL',
        toml: 'TOML', ts: 'TypeScript', xml: 'XML', yaml: 'YAML',
    };

    document.addEventListener('DOMContentLoaded', () => {
        // Add a copy button to the code blocks, in a header with their caption (often a file name)
        // or language, if any. The code blocks of code tabs share the header of the tabs.
        document.querySelectorAll('div[class^="highlight-"]').forEach(codeBlock => {
            const pre = codeBlock.querySelector('pre');
            if (!pre || codeBlock.parentElement.matches('.sphinx-tabs-panel.code-tab')) {
                return;
            }
            const copyButton = _createCopyButton(() => _getCode(pre));
            let label = codeBlock.parentElement.querySelector(':scope > .code-block-caption');
            const languageName = LANGUAGE_NAMES[codeBlock.className.match(/highlight-(\S+)/)[1]];
            if (!label && languageName) {
                label = document.createElement('span');
                label.textContent = languageName;
            }
            if (label) {
                const header = document.createElement('div');
                header.classList.add('o_code_header');
                label.classList.add('o_code_language');
                header.append(label, copyButton);
                codeBlock.prepend(header);
            } else {
                codeBlock.prepend(copyButton);
            }
        });
        document.querySelectorAll('.sphinx-tabs').forEach(tabs => {
            const panels = [...tabs.children].filter(child => child.matches('.sphinx-tabs-panel'));
            if (panels.length && panels.every(panel => panel.matches('.code-tab'))) {
                tabs.classList.add('o_code_tabs');
                tabs.append(_createCopyButton(
                    () => _getCode(panels.find(panel => !panel.hidden).querySelector('pre'))
                ));
            }
        });
    });

    /**
     * Return the code of a code block, without its line numbers.
     *
     * The prompts are left out too, except the `#` ones, as most of them are comments.
     *
     * @param {HTMLElement} pre - The <pre> element of the code block.
     */
    const _getCode = pre => {
        const code = pre.cloneNode(true);
        code.querySelectorAll('.lineno, .linenos').forEach(lineNumber => lineNumber.remove());
        code.querySelectorAll('.gp').forEach(prompt => {
            if (prompt.textContent.trim() === '#') {
                return;
            }
            if (!prompt.textContent.endsWith(' ')) { // Pygments left the space out of the prompt
                prompt.nextSibling.textContent = prompt.nextSibling.textContent.replace(/^ /, '');
            }
            prompt.remove();
        });
        return code.textContent;
    };

    const _createCopyButton = getText => {
        const button = document.createElement('button');
        button.type = 'button';
        button.classList.add('o_copy_code');
        button.setAttribute('aria-label', document.getElementById('wrap').dataset.copyLabel);
        button.innerHTML = '<i class="o_icon" data-icon="content_copy" aria-hidden="true"></i>';
        button.addEventListener('click', () => _copyWithFeedback(button, getText));
        return button;
    };

    /**
     * Copy the text to the clipboard and show a check icon in the button for a moment.
     *
     * @param {HTMLElement} button - The button with the `content_copy` icon.
     * @param {Function} getText - Returns the text to copy.
     */
    const _copyWithFeedback = async (button, getText) => {
        try {
            await navigator.clipboard.writeText(getText());
        } catch {
            return;
        }
        const icon = button.querySelector('.o_icon');
        icon.dataset.icon = 'check';
        clearTimeout(button.copyTimeoutId);
        button.copyTimeoutId = setTimeout(() => icon.dataset.icon = 'content_copy', 1500);
    };

})();
