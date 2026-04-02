/* ============================================================
 * Vai tomar no C — Home / Landing Page
 * 
 * Página inicial com hero section, grid de módulos,
 * estatísticas e call-to-action.
 * ============================================================ */

(() => {
    const moduleData = [
        {
            number: '01',
            icon: '💻',
            title: 'Fundamentos do C',
            description: 'Variáveis, tipos de dados, operadores, entrada e saída com printf/scanf.',
            files: 4,
            route: '#/module/1'
        },
        {
            number: '02',
            icon: '🔀',
            title: 'Controle de Fluxo',
            description: 'Condicionais if/else, switch/case, loops for, while e do-while.',
            files: 5,
            route: '#/module/2'
        },
        {
            number: '03',
            icon: '📦',
            title: 'Estruturas de Dados',
            description: 'Arrays, strings, structs, typedef e manipulação de dados.',
            files: 5,
            route: '#/module/3'
        },
        {
            number: '04',
            icon: '🎯',
            title: 'Ponteiros e Memória',
            description: 'Ponteiros, endereços, alocação dinâmica com malloc/free.',
            files: 5,
            route: '#/module/4'
        },
        {
            number: '05',
            icon: '🧩',
            title: 'Modularização',
            description: 'Funções, arquivos .h/.c, compilação multi-arquivo, Makefile.',
            files: 6,
            route: '#/module/5'
        },
        {
            number: '06',
            icon: '🛠️',
            title: 'Boas Práticas',
            description: 'Clean code, debugging com GDB, Valgrind, tratamento de erros.',
            files: 4,
            route: '#/module/6'
        },
        {
            number: '07',
            icon: '📊',
            title: 'Intermediário',
            description: 'Algoritmos de ordenação, busca, recursão, listas encadeadas.',
            files: 5,
            route: '#/module/7'
        },
        {
            number: '08',
            icon: '🏗️',
            title: 'Engenharia de SW',
            description: 'CRUD, conceito de APIs, arquitetura MVC, projeto final.',
            files: 4,
            route: '#/module/8'
        }
    ];

    function renderModuleCards() {
        return moduleData.map(mod => {
            const status = Progress.getModuleStatus(`module${parseInt(mod.number)}`);
            const progressWidth = status === 'complete' ? 100 : status === 'in-progress' ? 50 : 0;

            return `
                <a href="${mod.route}" class="module-card hover-lift" style="text-decoration: none;">
                    <div class="module-card__number">${mod.number}</div>
                    <div class="module-card__title">${mod.title}</div>
                    <div class="module-card__description">${mod.description}</div>
                    <div class="module-card__footer">
                        <span class="module-card__files">📄 ${mod.files} arquivos .c</span>
                        <div class="module-card__progress">
                            <div class="module-card__progress-fill" style="width: ${progressWidth}%"></div>
                        </div>
                    </div>
                </a>
            `;
        }).join('');
    }

    App.registerModule('home', {
        title: 'Início',
        render: () => `
            <!-- Hero Section -->
            <section class="hero animate-fade-in-up">
                <span class="hero__badge">⚡ Aprenda C do zero</span>
                <h1 class="hero__title">
                    Domine <span class="text-gradient">Programação em C</span><br>
                    do Iniciante ao Avançado
                </h1>
                <p class="hero__subtitle">
                    Um curso interativo e progressivo, com código real, playground integrado 
                    e projetos práticos. A fundação que todo programador precisa.
                </p>
                <div class="hero__actions">
                    <a href="#/module/1" class="btn btn--primary btn--lg">
                        🚀 Começar Agora
                    </a>
                    <a href="#/playground" class="btn btn--secondary btn--lg">
                        🎮 Abrir Playground
                    </a>
                </div>

                <div class="hero__stats">
                    <div class="hero__stat">
                        <div class="hero__stat-value text-gradient">8</div>
                        <div class="hero__stat-label">Módulos</div>
                    </div>
                    <div class="hero__stat">
                        <div class="hero__stat-value text-gradient">38+</div>
                        <div class="hero__stat-label">Arquivos .c</div>
                    </div>
                    <div class="hero__stat">
                        <div class="hero__stat-value text-gradient">40+</div>
                        <div class="hero__stat-label">Exercícios</div>
                    </div>
                    <div class="hero__stat">
                        <div class="hero__stat-value text-gradient">∞</div>
                        <div class="hero__stat-label">Prática</div>
                    </div>
                </div>
            </section>

            <!-- Módulos -->
            <section style="margin-top: var(--space-12);">
                <h2 class="module-section__title">Trilha de Aprendizado</h2>
                <p class="content-text">
                    Siga os módulos em ordem para uma experiência progressiva, ou navegue 
                    diretamente para o tópico que precisa. Cada módulo contém explicações 
                    teóricas, código C real e quizzes para testar seu conhecimento.
                </p>
                <div class="modules-grid stagger-children">
                    ${renderModuleCards()}
                </div>
            </section>

            <!-- Como Funciona -->
            <section style="margin-top: var(--space-16);">
                <h2 class="module-section__title">Como Funciona</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-6); margin-top: var(--space-6);">
                    <div class="card">
                        <div class="card__body" style="text-align: center;">
                            <div style="font-size: 2rem; margin-bottom: var(--space-3);">📖</div>
                            <h4>1. Leia</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                Cada módulo tem explicações claras e objetivas com exemplos visuais.
                            </p>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card__body" style="text-align: center;">
                            <div style="font-size: 2rem; margin-bottom: var(--space-3);">💻</div>
                            <h4>2. Code</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                Estude os arquivos .c reais e teste no playground interativo.
                            </p>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card__body" style="text-align: center;">
                            <div style="font-size: 2rem; margin-bottom: var(--space-3);">🧪</div>
                            <h4>3. Teste</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                Complete os quizzes para fixar o conteúdo e avançar nos módulos.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Bibliografia / Referências -->
            <section class="module-section animate-on-scroll" style="margin-top: var(--space-16);">
                <div class="bibliography">
                    <div class="bibliography__title">
                        <span>📚</span> Referências Acadêmicas
                    </div>
                    <p class="content-text" style="font-size: var(--text-sm);">
                        Todo o conteúdo técnico, exemplos e explicações desta plataforma 
                        foram desenvolvidos com base em referências bibliográficas do ensino superior:
                    </p>
                    <ul class="bibliography__list">
                        <li class="bibliography__item">
                            <strong>Deitel, H. M., & Deitel, P. J.</strong> (6ª Edição). 
                            <em>C: Como Programar</em>. Pearson Prentice Hall. (Referência principal para estruturas de dados, ponteiros e engenharia).
                        </li>
                        <li class="bibliography__item">
                            <strong>Lüders, Ricardo</strong>. 
                            <em>Curso básico de Linguagem C</em>. (Material didático base para fluxos de controle, arrays e sintaxe essencial).
                        </li>
                    </ul>
                </div>
            </section>

            <!-- CTA Final -->
            <section style="margin-top: var(--space-16); text-align: center; padding: var(--space-12) 0;">
                <h2 style="font-size: var(--text-3xl); margin-bottom: var(--space-4);">
                    Pronto para <span class="text-gradient">começar</span>?
                </h2>
                <p class="content-text" style="max-width: 480px; margin: 0 auto var(--space-6);">
                    Comece pelo Módulo 1 e construa uma base sólida em programação. 
                    Cada conceito é um tijolo para o próximo.
                </p>
                <a href="#/module/1" class="btn btn--primary btn--lg">
                    📘 Iniciar Módulo 1
                </a>
            </section>
        `,
        init: () => {
            // Nenhum binding especial na home
        }
    });
})();
