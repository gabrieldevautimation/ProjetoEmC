/* ============================================================
 * Vai tomar no C — Router & App Core
 * 
 * SPA router baseado em hash (#). Gerencia navegação entre
 * módulos, renderização de conteúdo e inicialização.
 * 
 * Rotas:
 *   #/          → Home (landing page)
 *   #/module/1  → Módulo 1
 *   #/module/2  → Módulo 2
 *   ...
 *   #/playground → Playground standalone
 * ============================================================ */

const App = (() => {
    // Registro de módulos (cada módulo JS registra-se aqui)
    const modules = {};
    
    // Referências DOM
    let contentWrapper = null;
    let currentRoute = null;

    /**
     * Registra um módulo no router.
     * Chamado por cada arquivo js/modules/moduleX.js ao carregar.
     * 
     * @param {string} id - Identificador do módulo (ex: 'home', 'module1')
     * @param {Object} moduleObj - Objeto do módulo
     * @param {Function} moduleObj.render - Função que retorna o HTML do módulo
     * @param {Function} [moduleObj.init] - Função chamada após render (bind de eventos)
     * @param {string} moduleObj.title - Título para o <title> da página
     */
    function registerModule(id, moduleObj) {
        modules[id] = moduleObj;
    }

    /**
     * Navega para uma rota programaticamente.
     * @param {string} route - Ex: '/module/1', '/'
     */
    function navigate(route) {
        window.location.hash = route;
    }

    /**
     * Parseia o hash da URL e retorna a rota estruturada.
     * @returns {{ page: string, param: string | null }}
     */
    function parseRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const parts = hash.split('/').filter(Boolean);

        if (parts.length === 0) {
            return { page: 'home', param: null };
        }

        if (parts[0] === 'module' && parts[1]) {
            return { page: `module${parts[1]}`, param: parts[1] };
        }

        if (parts[0] === 'playground') {
            return { page: 'playground', param: parts[1] || null };
        }

        return { page: parts[0], param: null };
    }

    /**
     * Renderiza a página correspondente à rota atual.
     */
    function render() {
        const route = parseRoute();
        
        // Evita re-render da mesma rota
        if (currentRoute === route.page) return;
        currentRoute = route.page;

        const mod = modules[route.page];
        
        if (!mod) {
            contentWrapper.innerHTML = renderNotFound();
            return;
        }

        // Fade out → render → fade in
        contentWrapper.style.opacity = '0';
        contentWrapper.style.transform = 'translateY(10px)';

        setTimeout(() => {
            // Renderiza o conteúdo do módulo
            contentWrapper.innerHTML = mod.render(route.param);

            // Atualiza o título da página
            document.title = mod.title 
                ? `${mod.title} — Vai tomar no C` 
                : 'Vai tomar no C';

            // Marca como visitado no sistema de progresso
            if (route.page.startsWith('module')) {
                Progress.markVisited(route.page);
            }

            // Atualiza o sidebar (highlight ativo)
            if (typeof Sidebar !== 'undefined') {
                Sidebar.setActive(route.page);
                Sidebar.updateProgress();
            }

            // Syntax highlighting via Prism.js
            if (typeof Prism !== 'undefined') {
                Prism.highlightAll();
            }

            // Chama o init do módulo (bindings de eventos)
            if (mod.init) {
                mod.init(route.param);
            }

            // Inicializa efeitos visuais (partículas, scroll animations)
            if (typeof Effects !== 'undefined') {
                Effects.init();
            }

            // Fade in
            contentWrapper.style.opacity = '1';
            contentWrapper.style.transform = 'translateY(0)';

            // Scroll to top
            const mainContent = document.getElementById('main-content');
            if (mainContent) mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }, 200);
    }

    /**
     * Renderiza a página 404.
     * @returns {string} HTML
     */
    function renderNotFound() {
        return `
            <div class="hero" style="padding-top: var(--space-24);">
                <div style="font-size: 4rem; margin-bottom: var(--space-6);">🔍</div>
                <h1 class="hero__title">Página não encontrada</h1>
                <p class="hero__subtitle">
                    A página que você procura não existe ou foi movida.
                </p>
                <div class="hero__actions">
                    <a href="#/" class="btn btn--primary btn--lg">
                        ← Voltar ao início
                    </a>
                </div>
            </div>
        `;
    }

    /**
     * Inicializa o aplicativo.
     */
    function init() {
        contentWrapper = document.getElementById('content-wrapper');

        if (!contentWrapper) {
            console.error('Elemento #content-wrapper não encontrado.');
            return;
        }

        // Transição CSS para fade in/out
        contentWrapper.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

        // Inicializa o sidebar
        if (typeof Sidebar !== 'undefined') {
            Sidebar.init();
        }

        // Inicializa o hamburger (mobile)
        initHamburger();

        // Escuta mudanças no hash
        window.addEventListener('hashchange', () => {
            currentRoute = null; // Força re-render
            render();
        });

        // Inicializa a busca global (Ctrl+K)
        if (typeof Search !== 'undefined') {
            Search.init();
        }

        // Render inicial
        render();
    }

    /**
     * Configura o botão hamburger para mobile.
     */
    function initHamburger() {
        const hamburger = document.getElementById('hamburger-btn');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');

        if (!hamburger || !sidebar || !overlay) return;

        function toggleMenu() {
            const isOpen = sidebar.classList.toggle('sidebar--open');
            hamburger.classList.toggle('hamburger--open', isOpen);
            overlay.classList.toggle('sidebar-overlay--visible', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        }

        function closeMenu() {
            sidebar.classList.remove('sidebar--open');
            hamburger.classList.remove('hamburger--open');
            overlay.classList.remove('sidebar-overlay--visible');
            document.body.style.overflow = '';
        }

        hamburger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', closeMenu);

        // Fecha o menu ao navegar (mobile)
        window.addEventListener('hashchange', closeMenu);
    }

    // Inicializa quando o DOM estiver pronto E todos os scripts tiverem executado
    // O setTimeout(0) permite que scripts carregados depois de app.js registrem seus módulos
    function scheduleInit() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0));
        } else {
            // DOM pronto, mas defer para permitir scripts subsequentes rodarem
            setTimeout(init, 0);
        }
    }

    scheduleInit();

    // API pública
    return {
        registerModule,
        navigate,
        parseRoute,
        render: () => { currentRoute = null; render(); }
    };
})();
