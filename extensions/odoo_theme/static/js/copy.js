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

        document.querySelectorAll('.o_copy_page').forEach(button => {
            button.addEventListener('click', () => _copyWithFeedback(button, _getPageContent));
        });
    });

    /**
     * Return the content of the page, formatted for an email or a document and as plain text for
     * the fields that take no formatting, without the buttons, permalinks, line numbers, closed
     * tabs and image modals, with the spoilers open and absolute links.
     */
    const _getPageContent = () => {
        const main = document.querySelector('#o_content [role="main"]');
        const content = main.cloneNode(true);
        content.querySelectorAll(
            '.modal, .headerlink, .o_copy_code, .lineno, .linenos, [hidden], [aria-selected="false"]'
        ).forEach(element => element.remove());
        // Radio buttons with the same name would uncheck those of the page once inserted in it.
        content.querySelectorAll('input[name]').forEach(input => input.removeAttribute('name'));
        content.querySelectorAll('.collapse').forEach(element => element.classList.add('show'));
        content.querySelectorAll('a[href]').forEach(link => link.href = link.href);
        content.querySelectorAll('img[src]').forEach(image => image.src = image.src);
        const html = content.innerHTML;
        // innerText prints no list markers, and only follows the layout of a rendered element.
        content.querySelectorAll('li').forEach(item => {
            const list = item.parentElement;
            const marker = list.matches('ol')
                ? `${list.start + [...list.children].indexOf(item)}. `
                : '- ';
            item.firstElementChild?.prepend(marker);
        });
        content.classList.add('visually-hidden');
        main.after(content);
        const text = content.innerText;
        content.remove();
        return { 'text/plain': text, 'text/html': html };
    };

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
        const getContent = () => ({ 'text/plain': getText() });
        button.addEventListener('click', () => _copyWithFeedback(button, getContent));
        return button;
    };

    /**
     * Copy the content to the clipboard and show a check icon in the button for a moment, or an
     * error icon if the browser refuses.
     *
     * @param {HTMLElement} button - The button with the `content_copy` icon.
     * @param {Function} getContent - Returns the content to copy, by MIME type.
     */
    const _copyWithFeedback = async (button, getContent) => {
        const icon = button.querySelector('.o_icon');
        try {
            await navigator.clipboard.write([new ClipboardItem(Object.fromEntries(
                Object.entries(getContent()).map(([type, text]) => [type, new Blob([text], { type })])
            ))]);
            icon.dataset.icon = 'check';
        } catch {
            icon.dataset.icon = 'error';
        }
        clearTimeout(button.copyTimeoutId);
        button.copyTimeoutId = setTimeout(() => icon.dataset.icon = 'content_copy', 1500);
    };

})();
