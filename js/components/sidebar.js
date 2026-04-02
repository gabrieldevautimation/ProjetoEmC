/* ============================================================
 * Vai tomar no C — Sidebar Component
 * 
 * Gera e gerencia a sidebar de navegação com:
 * - Logo e nome do projeto
 * - Barra de progresso geral
 * - Lista de módulos com ícones e status
 * - Footer com créditos
 * ============================================================ */

const Sidebar = (() => {
    // Definição dos módulos para o menu
    const menuItems = [
        { id: 'home',    icon: '🏠', label: 'Início',              route: '#/' },
        { type: 'divider', label: 'Módulos' },
        { id: 'module1', icon: '💻', label: 'Fundamentos do C',    route: '#/module/1' },
        { id: 'module2', icon: '🔀', label: 'Controle de Fluxo',   route: '#/module/2' },
        { id: 'module3', icon: '📦', label: 'Estruturas de Dados', route: '#/module/3' },
        { id: 'module4', icon: '🎯', label: 'Ponteiros e Memória', route: '#/module/4' },
        { id: 'module5', icon: '🧩', label: 'Modularização',       route: '#/module/5' },
        { id: 'module6', icon: '🛠️', label: 'Boas Práticas',       route: '#/module/6' },
        { id: 'module7', icon: '📊', label: 'Intermediário',       route: '#/module/7' },
        { id: 'module8', icon: '🏗️', label: 'Engenharia de SW',    route: '#/module/8' },
        { type: 'divider', label: 'Ferramentas' },
        { id: 'playground', icon: '🎮', label: 'Playground',       route: '#/playground' },
    ];

    /**
     * Renderiza um badge de status para o sidebar.
     * @param {string} status - 'complete', 'in-progress', ou 'locked'
     * @returns {string} HTML do badge
     */
    function renderBadge(status) {
        if (status === 'complete') {
            return '<span class="sidebar__nav-badge sidebar__nav-badge--complete">✓</span>';
        }
        if (status === 'in-progress') {
            return '<span class="sidebar__nav-badge sidebar__nav-badge--progress">●</span>';
        }
        return '';
    }

    /**
     * Gera o HTML completo da sidebar.
     * @returns {string}
     */
    function render() {
        const progress = Progress.getOverallProgress();

        let navHTML = '';
        menuItems.forEach(item => {
            if (item.type === 'divider') {
                navHTML += `<div class="sidebar__section-title">${item.label}</div>`;
                return;
            }

            const status = item.id.startsWith('module') 
                ? Progress.getModuleStatus(item.id) 
                : '';
            const badge = renderBadge(status);

            navHTML += `
                <a href="${item.route}" 
                   class="sidebar__nav-item" 
                   data-nav-id="${item.id}"
                   id="nav-${item.id}">
                    <span class="sidebar__nav-icon">${item.icon}</span>
                    <span class="sidebar__nav-text">${item.label}</span>
                    ${badge}
                </a>
            `;
        });

        return `
            <!-- Header -->
            <div class="sidebar__header">
                <a href="#/" class="sidebar__logo">
                    <div class="sidebar__logo-icon" style="background: transparent; box-shadow: none; padding: 0;">
                        <img src="assets/logo.avif" alt="Logo" style="width: 100%; height: 100%; object-fit: contain;">
                    </div>
                    <div class="sidebar__logo-text">
                        <span class="sidebar__logo-title">Vai tomar</span>
                        <span class="sidebar__logo-subtitle">no C</span>
                    </div>
                </a>
            </div>

            <!-- Progresso Geral -->
            <div class="sidebar__progress">
                <div class="sidebar__progress-label">
                    <span>Progresso</span>
                    <span>${progress}%</span>
                </div>
                <div class="sidebar__progress-bar">
                    <div class="sidebar__progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>

            <!-- Busca Rápida -->
            <button class="sidebar__search-btn" onclick="Search.open()" aria-label="Buscar">
                <span class="sidebar__search-icon">🔍</span>
                <span class="sidebar__search-text">Buscar...</span>
                <span class="sidebar__search-kbd">
                    <span class="kbd">Ctrl</span>
                    <span class="kbd">K</span>
                </span>
            </button>

            <!-- Navegação -->
            <nav class="sidebar__nav">
                ${navHTML}
            </nav>

            <!-- Footer -->
            <div class="sidebar__footer">
                <p class="sidebar__footer-text">
                    Feito com ❤️ por<br>
                    <strong>Gabriel Vieira</strong>
                </p>
            </div>
        `;
    }

    /**
     * Inicializa a sidebar no DOM.
     */
    function init() {
        const sidebarEl = document.getElementById('sidebar');
        if (sidebarEl) {
            sidebarEl.innerHTML = render();
        }
    }

    /**
     * Destaca o item de navegação ativo.
     * @param {string} activeId - ID do módulo ativo (ex: 'module1', 'home')
     */
    function setActive(activeId) {
        // Remove active de todos
        document.querySelectorAll('.sidebar__nav-item').forEach(item => {
            item.classList.remove('sidebar__nav-item--active');
        });

        // Adiciona active ao atual
        const activeItem = document.querySelector(`[data-nav-id="${activeId}"]`);
        if (activeItem) {
            activeItem.classList.add('sidebar__nav-item--active');
        }
    }

    /**
     * Atualiza a barra de progresso e os badges.
     */
    function updateProgress() {
        // Atualiza barra de progresso
        const progress = Progress.getOverallProgress();
        const fill = document.querySelector('.sidebar__progress-fill');
        const label = document.querySelector('.sidebar__progress-label span:last-child');
        
        if (fill) fill.style.width = `${progress}%`;
        if (label) label.textContent = `${progress}%`;

        // Atualiza badges dos módulos
        menuItems.forEach(item => {
            if (!item.id || !item.id.startsWith('module')) return;
            
            const navItem = document.querySelector(`[data-nav-id="${item.id}"]`);
            if (!navItem) return;

            const status = Progress.getModuleStatus(item.id);
            const existingBadge = navItem.querySelector('.sidebar__nav-badge');
            
            if (existingBadge) existingBadge.remove();

            const badgeHTML = renderBadge(status);
            if (badgeHTML) {
                navItem.insertAdjacentHTML('beforeend', badgeHTML);
            }
        });
    }

    return {
        init,
        setActive,
        updateProgress,
        render,
        menuItems
    };
})();
