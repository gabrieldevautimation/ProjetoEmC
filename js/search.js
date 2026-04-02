/* ============================================================
 * Vai tomar no C — Search Engine (Ctrl+K)
 * 
 * Busca global com atalho de teclado. Pesquisa em todos os
 * módulos, conceitos e funções C registrados.
 * ============================================================ */

const Search = (() => {
    // Index de busca — todos os conceitos pesquisáveis
    const searchIndex = [
        // Home
        { title: 'Início', desc: 'Página inicial do Vai tomar no C', icon: '🏠', route: '#/' },
        { title: 'Playground', desc: 'Editor de código C interativo', icon: '🎮', route: '#/playground' },

        // Módulo 1
        { title: 'Hello World', desc: 'Primeiro programa em C', icon: '📘', route: '#/module/1', tags: 'printf stdio main' },
        { title: 'Variáveis e Tipos', desc: 'int, float, double, char', icon: '📘', route: '#/module/1', tags: 'int float double char tipo variavel declarar' },
        { title: 'Operadores', desc: 'Aritméticos, relacionais e lógicos', icon: '📘', route: '#/module/1', tags: 'soma subtração multiplicação divisão modulo resto' },
        { title: 'printf e scanf', desc: 'Entrada e saída de dados', icon: '📘', route: '#/module/1', tags: 'printf scanf entrada saida formato %d %f %c %s' },

        // Módulo 2
        { title: 'Condicionais if/else', desc: 'Estruturas de decisão', icon: '📗', route: '#/module/2', tags: 'if else condição ternário' },
        { title: 'Switch/Case', desc: 'Seleção múltipla com switch', icon: '📗', route: '#/module/2', tags: 'switch case break default menu' },
        { title: 'Loop for', desc: 'Repetição com contador', icon: '📗', route: '#/module/2', tags: 'for loop repetição iteração contagem tabuada' },
        { title: 'Loop while', desc: 'Repetição com condição', icon: '📗', route: '#/module/2', tags: 'while do-while sentinela repetição' },

        // Módulo 3
        { title: 'Arrays', desc: 'Vetores e matrizes', icon: '📙', route: '#/module/3', tags: 'array vetor matriz bidimensional indice' },
        { title: 'Strings', desc: 'Manipulação de texto', icon: '📙', route: '#/module/3', tags: 'string char[] strlen strcpy strcmp strcat' },
        { title: 'Structs', desc: 'Estruturas personalizadas', icon: '📙', route: '#/module/3', tags: 'struct typedef registro campo membro' },

        // Módulo 4
        { title: 'Ponteiros', desc: 'Endereços de memória', icon: '📕', route: '#/module/4', tags: 'ponteiro pointer endereço asterisco ampersand &' },
        { title: 'Aritmética de Ponteiros', desc: 'Operações com endereços', icon: '📕', route: '#/module/4', tags: 'aritmetica ponteiro incremento array' },
        { title: 'malloc e free', desc: 'Alocação dinâmica de memória', icon: '📕', route: '#/module/4', tags: 'malloc calloc realloc free alocação dinâmico heap' },
        { title: 'Ponteiros e Funções', desc: 'Passagem por referência', icon: '📕', route: '#/module/4', tags: 'passagem referência valor swap troca' },

        // Módulo 5
        { title: 'Modularização', desc: 'Separação em .h e .c', icon: '📓', route: '#/module/5', tags: 'header include modulo arquivo separar organizar' },
        { title: 'Makefile', desc: 'Automação de compilação', icon: '📓', route: '#/module/5', tags: 'makefile make compilar gcc target clean' },
        { title: 'Header Guards', desc: '#ifndef #define #endif', icon: '📓', route: '#/module/5', tags: 'ifndef define endif guard pragma once' },

        // Módulo 6
        { title: 'Clean Code em C', desc: 'Boas práticas e refatoração', icon: '📔', route: '#/module/6', tags: 'limpo código bom ruim refatorar nome variável' },
        { title: 'Debugging com GDB', desc: 'Depuração de programas', icon: '📔', route: '#/module/6', tags: 'gdb debug depuração breakpoint backtrace' },
        { title: 'Valgrind', desc: 'Detecção de memory leaks', icon: '📔', route: '#/module/6', tags: 'valgrind leak memória vazamento tool' },

        // Módulo 7
        { title: 'Bubble Sort', desc: 'Algoritmo de ordenação', icon: '📒', route: '#/module/7', tags: 'bubble sort ordenar bolha comparar trocar' },
        { title: 'Selection Sort', desc: 'Ordenação por seleção', icon: '📒', route: '#/module/7', tags: 'selection sort seleção mínimo' },
        { title: 'Busca Binária', desc: 'Busca em array ordenado', icon: '📒', route: '#/module/7', tags: 'busca binária search dividir half log' },
        { title: 'Recursão', desc: 'Funções que chamam a si mesmas', icon: '📒', route: '#/module/7', tags: 'recursão recursivo fatorial fibonacci base caso' },
        { title: 'Lista Encadeada', desc: 'Estrutura de dados dinâmica', icon: '📒', route: '#/module/7', tags: 'lista encadeada node next linked list inserir' },

        // Módulo 8
        { title: 'CRUD com Arquivo', desc: 'Persistência em arquivo binário', icon: '📚', route: '#/module/8', tags: 'crud arquivo fopen fwrite fread fclose binário' },
        { title: 'Arquitetura MVC', desc: 'Model-View-Controller em C', icon: '📚', route: '#/module/8', tags: 'mvc model view controller arquitetura padrão' },
        { title: 'Projeto Final', desc: 'Sistema completo em C', icon: '📚', route: '#/module/8', tags: 'projeto final sistema completo integrar' }
    ];

    let modalEl = null;
    let inputEl = null;
    let resultsEl = null;
    let activeIndex = -1;

    function createModal() {
        if (document.getElementById('search-modal')) return;

        const modal = document.createElement('div');
        modal.id = 'search-modal';
        modal.className = 'search-modal';
        modal.innerHTML = `
            <div class="search-modal__box">
                <div class="search-modal__input-wrapper">
                    <span class="search-modal__icon">🔍</span>
                    <input type="text" 
                           class="search-modal__input" 
                           id="search-input"
                           placeholder="Buscar conceitos, funções, módulos..."
                           autocomplete="off">
                    <div class="search-modal__kbd">
                        <span class="kbd">Esc</span>
                    </div>
                </div>
                <div class="search-modal__results" id="search-results">
                    <div class="search-modal__empty">
                        Digite para buscar nos módulos...
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modalEl = modal;
        inputEl = document.getElementById('search-input');
        resultsEl = document.getElementById('search-results');

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });

        // Input handling
        inputEl.addEventListener('input', () => {
            search(inputEl.value);
            activeIndex = -1;
        });

        // Keyboard navigation
        inputEl.addEventListener('keydown', (e) => {
            const results = resultsEl.querySelectorAll('.search-modal__result');
            
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                activeIndex = Math.min(activeIndex + 1, results.length - 1);
                updateActive(results);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                activeIndex = Math.max(activeIndex - 1, 0);
                updateActive(results);
            } else if (e.key === 'Enter' && activeIndex >= 0) {
                e.preventDefault();
                const activeResult = results[activeIndex];
                if (activeResult) {
                    window.location.hash = activeResult.dataset.route;
                    close();
                }
            } else if (e.key === 'Escape') {
                close();
            }
        });
    }

    function updateActive(results) {
        results.forEach((r, i) => {
            r.classList.toggle('search-modal__result--active', i === activeIndex);
        });
        
        // Scroll into view
        if (results[activeIndex]) {
            results[activeIndex].scrollIntoView({ block: 'nearest' });
        }
    }

    function search(query) {
        if (!query || query.trim().length < 1) {
            resultsEl.innerHTML = `
                <div class="search-modal__empty">
                    Digite para buscar nos módulos...
                </div>`;
            return;
        }

        const q = query.toLowerCase().trim();
        const results = searchIndex.filter(item => {
            const searchable = `${item.title} ${item.desc} ${item.tags || ''}`.toLowerCase();
            return searchable.includes(q);
        });

        if (results.length === 0) {
            resultsEl.innerHTML = `
                <div class="search-modal__empty">
                    Nenhum resultado para "${query}"
                </div>`;
            return;
        }

        resultsEl.innerHTML = results.map((item, i) => `
            <a class="search-modal__result ${i === 0 ? 'search-modal__result--active' : ''}" 
               href="${item.route}" 
               data-route="${item.route}"
               onclick="Search.close()">
                <span class="search-modal__result-icon">${item.icon}</span>
                <div class="search-modal__result-text">
                    <div class="search-modal__result-title">${highlight(item.title, q)}</div>
                    <div class="search-modal__result-desc">${item.desc}</div>
                </div>
            </a>
        `).join('');

        activeIndex = 0;
    }

    function highlight(text, query) {
        const idx = text.toLowerCase().indexOf(query);
        if (idx === -1) return text;
        return text.slice(0, idx) + 
               `<mark style="background: var(--accent-primary-30); color: var(--text-primary); border-radius: 2px; padding: 0 2px;">${text.slice(idx, idx + query.length)}</mark>` + 
               text.slice(idx + query.length);
    }

    function open() {
        createModal();
        modalEl.classList.add('search-modal--open');
        inputEl.value = '';
        inputEl.focus();
        search('');
        activeIndex = -1;
    }

    function close() {
        if (modalEl) {
            modalEl.classList.remove('search-modal--open');
        }
    }

    function isOpen() {
        return modalEl && modalEl.classList.contains('search-modal--open');
    }

    // Global keyboard shortcut
    function init() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+K or Cmd+K
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                if (isOpen()) {
                    close();
                } else {
                    open();
                }
            }
            // Escape to close
            if (e.key === 'Escape' && isOpen()) {
                close();
            }
        });
    }

    return { init, open, close };
})();
