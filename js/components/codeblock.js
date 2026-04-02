/* ============================================================
 * Vai tomar no C — Code Block Component
 * 
 * Helper para gerar blocos de código estilizados com:
 * - Header tipo terminal (dots + filename)
 * - Botão de copiar
 * - Syntax highlighting via Prism.js
 * - Output opcional (saída do programa)
 * ============================================================ */

const CodeBlock = (() => {
    let blockCounter = 0;

    /**
     * Escapa HTML para exibição segura em <pre><code>.
     * @param {string} str 
     * @returns {string}
     */
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    /**
     * Gera o HTML de um bloco de código estilizado.
     * 
     * @param {Object} options
     * @param {string} options.code - Código-fonte a ser exibido
     * @param {string} [options.language='c'] - Linguagem (para Prism.js)
     * @param {string} [options.filename] - Nome do arquivo (ex: 'hello_world.c')
     * @param {string} [options.output] - Saída esperada do programa
     * @param {boolean} [options.showLineNumbers=false] - Exibir números de linha
     * @returns {string} HTML do bloco de código
     */
    function render({
        code,
        language = 'c',
        filename = '',
        output = '',
        showLineNumbers = false
    }) {
        blockCounter++;
        const id = `code-block-${blockCounter}`;
        const trimmedCode = code.trim();

        // Gera números de linha se solicitado
        let lineNumbersHTML = '';
        if (showLineNumbers) {
            const lineCount = trimmedCode.split('\n').length;
            const numbers = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');
            lineNumbersHTML = `<span class="code-block__line-numbers" aria-hidden="true">${numbers}</span>`;
        }

        // Seção de output (se fornecido)
        let outputHTML = '';
        if (output) {
            outputHTML = `
                <div class="code-block__output">
                    <div class="code-block__output-label">
                        <span>▶</span> Saída do programa
                    </div>
                    <div class="code-block__output-text">${escapeHtml(output)}</div>
                </div>
            `;
        }

        return `
            <div class="code-block" id="${id}">
                <div class="code-block__header">
                    <div class="code-block__dots">
                        <span class="code-block__dot code-block__dot--red"></span>
                        <span class="code-block__dot code-block__dot--yellow"></span>
                        <span class="code-block__dot code-block__dot--green"></span>
                    </div>
                    ${filename ? `
                        <span class="code-block__filename">
                            <span>📄</span> ${filename}
                        </span>
                    ` : '<span></span>'}
                    <div class="code-block__actions">
                        <button class="code-block__action-btn" 
                                onclick="CodeBlock.copyCode('${id}')"
                                title="Copiar código"
                                aria-label="Copiar código">
                            📋
                        </button>
                    </div>
                </div>
                <div class="code-block__body">
                    ${lineNumbersHTML}
                    <pre><code class="language-${language}">${escapeHtml(trimmedCode)}</code></pre>
                </div>
                ${outputHTML}
            </div>
        `;
    }

    /**
     * Copia o código de um bloco para o clipboard.
     * @param {string} blockId - ID do bloco de código
     */
    async function copyCode(blockId) {
        const block = document.getElementById(blockId);
        if (!block) return;

        const codeEl = block.querySelector('code');
        if (!codeEl) return;

        try {
            await navigator.clipboard.writeText(codeEl.textContent);
            
            // Feedback visual
            const btn = block.querySelector('.code-block__action-btn');
            if (btn) {
                const original = btn.textContent;
                btn.textContent = '✅';
                btn.classList.add('code-block__action-btn--copied');
                
                setTimeout(() => {
                    btn.textContent = original;
                    btn.classList.remove('code-block__action-btn--copied');
                }, 2000);
            }
        } catch (err) {
            console.warn('Falha ao copiar:', err);
        }
    }

    /**
     * Gera um callout/alerta informativo.
     * 
     * @param {Object} options
     * @param {string} options.type - 'info', 'tip', 'warning', 'danger'
     * @param {string} options.title - Título do callout
     * @param {string} options.text - Texto do callout (aceita HTML)
     * @returns {string} HTML do callout
     */
    function callout({ type = 'info', title, text }) {
        const icons = {
            info: '💡',
            tip: '✅',
            warning: '⚠️',
            danger: '🚫'
        };

        return `
            <div class="callout callout--${type}">
                <span class="callout__icon">${icons[type] || '💡'}</span>
                <div class="callout__content">
                    <div class="callout__title">${title}</div>
                    <p class="callout__text">${text}</p>
                </div>
            </div>
        `;
    }

    /**
     * Gera a seção de objetivos de aprendizado.
     * 
     * @param {string[]} objectives - Lista de objetivos
     * @returns {string} HTML
     */
    function learningObjectives(objectives) {
        const items = objectives.map(obj => 
            `<li class="objectives__item">${obj}</li>`
        ).join('');

        return `
            <div class="objectives">
                <h3 class="objectives__title">
                    🎯 O que você vai aprender
                </h3>
                <ul class="objectives__list">
                    ${items}
                </ul>
            </div>
        `;
    }

    /**
     * Gera a lista de arquivos C relacionados ao módulo.
     * 
     * @param {Object} options
     * @param {string} options.moduleDir - Diretório (ex: '01-fundamentos')
     * @param {Array} options.files - Array de { name, description }
     * @returns {string} HTML
     */
    function cFilesSection({ moduleDir, files }) {
        const items = files.map(f => `
            <div class="c-files__item" title="${f.description}">
                <span class="c-files__item-icon">📄</span>
                <div class="c-files__item-info">
                    <div class="c-files__item-name">${f.name}</div>
                    <div class="c-files__item-desc">${f.description}</div>
                </div>
            </div>
        `).join('');

        return `
            <div class="c-files">
                <h3 class="c-files__title">
                    📁 Arquivos C deste módulo
                    <span class="badge badge--default">c-src/${moduleDir}/</span>
                </h3>
                <div class="c-files__grid">
                    ${items}
                </div>
            </div>
        `;
    }

    /**
     * Gera a navegação Anterior/Próximo entre módulos.
     * 
     * @param {Object} options
     * @param {Object|null} options.prev - { number, title, route }
     * @param {Object|null} options.next - { number, title, route }
     * @returns {string} HTML
     */
    function moduleNav({ prev, next }) {
        let prevHTML = '';
        let nextHTML = '';

        if (prev) {
            prevHTML = `
                <a href="${prev.route}" class="module-nav__btn">
                    <span class="module-nav__btn-label">← Anterior</span>
                    <span class="module-nav__btn-title">${prev.title}</span>
                </a>
            `;
        }

        if (next) {
            nextHTML = `
                <a href="${next.route}" class="module-nav__btn module-nav__btn--next">
                    <span class="module-nav__btn-label">Próximo →</span>
                    <span class="module-nav__btn-title">${next.title}</span>
                </a>
            `;
        }

        return `
            <nav class="module-nav">
                ${prevHTML}
                ${nextHTML}
            </nav>
        `;
    }

    return {
        render,
        copyCode,
        callout,
        learningObjectives,
        cFilesSection,
        moduleNav,
        escapeHtml
    };
})();
