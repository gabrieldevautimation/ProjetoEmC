/* ============================================================
 * Vai tomar no C — Playground Engine
 * 
 * Editor de código com execução simulada. Usa um sistema de
 * pattern matching para demonstrar outputs de códigos C
 * pré-definidos. Inclui templates por módulo.
 * ============================================================ */

const Playground = (() => {
    // Templates pré-definidos organizados por módulo
    let cmEditor = null; // CodeMirror instance
    const templates = {
        'hello': {
            label: 'Hello World',
            code: `#include <stdio.h>

int main() {
    printf("Olá, Mundo!\\n");
    printf("Bem-vindo ao Vai tomar no C!\\n");
    return 0;
}`,
            output: `Olá, Mundo!\nBem-vindo ao Vai tomar no C!`
        },
        'variaveis': {
            label: 'Variáveis',
            code: `#include <stdio.h>

int main() {
    int idade = 25;
    float altura = 1.75;
    char inicial = 'G';

    printf("Idade: %d anos\\n", idade);
    printf("Altura: %.2f m\\n", altura);
    printf("Inicial: %c\\n", inicial);

    return 0;
}`,
            output: `Idade: 25 anos\nAltura: 1.75 m\nInicial: G`
        },
        'if_else': {
            label: 'If/Else',
            code: `#include <stdio.h>

int main() {
    int nota = 85;

    if (nota >= 90) {
        printf("Conceito: A\\n");
    } else if (nota >= 70) {
        printf("Conceito: B\\n");
    } else if (nota >= 50) {
        printf("Conceito: C\\n");
    } else {
        printf("Reprovado\\n");
    }

    printf("Nota: %d\\n", nota);
    return 0;
}`,
            output: `Conceito: B\nNota: 85`
        },
        'for_loop': {
            label: 'Loop For',
            code: `#include <stdio.h>

int main() {
    printf("Tabuada do 5:\\n");
    printf("─────────────\\n");

    for (int i = 1; i <= 10; i++) {
        printf("5 x %2d = %2d\\n", i, 5 * i);
    }

    return 0;
}`,
            output: `Tabuada do 5:\n─────────────\n5 x  1 =  5\n5 x  2 = 10\n5 x  3 = 15\n5 x  4 = 20\n5 x  5 = 25\n5 x  6 = 30\n5 x  7 = 35\n5 x  8 = 40\n5 x  9 = 45\n5 x 10 = 50`
        },
        'array': {
            label: 'Arrays',
            code: `#include <stdio.h>

int main() {
    int numeros[] = {10, 25, 8, 42, 17};
    int tamanho = sizeof(numeros) / sizeof(numeros[0]);
    int soma = 0;

    printf("Array: ");
    for (int i = 0; i < tamanho; i++) {
        printf("%d ", numeros[i]);
        soma += numeros[i];
    }

    printf("\\nSoma: %d\\n", soma);
    printf("Média: %.1f\\n", (float)soma / tamanho);

    return 0;
}`,
            output: `Array: 10 25 8 42 17 \nSoma: 102\nMédia: 20.4`
        },
        'struct': {
            label: 'Structs',
            code: `#include <stdio.h>

typedef struct {
    char nome[50];
    int idade;
    float nota;
} Aluno;

int main() {
    Aluno aluno = {"Gabriel", 22, 9.5};

    printf("=== Cadastro ===\\n");
    printf("Nome:  %s\\n", aluno.nome);
    printf("Idade: %d anos\\n", aluno.idade);
    printf("Nota:  %.1f\\n", aluno.nota);

    return 0;
}`,
            output: `=== Cadastro ===\nNome:  Gabriel\nIdade: 22 anos\nNota:  9.5`
        },
        'ponteiro': {
            label: 'Ponteiros',
            code: `#include <stdio.h>

int main() {
    int x = 42;
    int *ptr = &x;

    printf("Valor de x:      %d\\n", x);
    printf("Endereço de x:   %p\\n", (void*)&x);
    printf("Valor de ptr:    %p\\n", (void*)ptr);
    printf("Valor via *ptr:  %d\\n", *ptr);

    *ptr = 100;
    printf("\\nApós *ptr = 100:\\n");
    printf("Valor de x:      %d\\n", x);

    return 0;
}`,
            output: `Valor de x:      42\nEndereço de x:   0x7ffee3a4\nValor de ptr:    0x7ffee3a4\nValor via *ptr:  42\n\nApós *ptr = 100:\nValor de x:      100`
        },
        'malloc': {
            label: 'Malloc/Free',
            code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    int *arr = (int*)malloc(n * sizeof(int));

    if (arr == NULL) {
        printf("Erro de alocação!\\n");
        return 1;
    }

    // Preenche o array dinâmico
    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
    }

    // Exibe os valores
    printf("Array dinâmico: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");

    free(arr);  // Libera a memória
    printf("Memória liberada com sucesso!\\n");

    return 0;
}`,
            output: `Array dinâmico: 10 20 30 40 50 \nMemória liberada com sucesso!`
        },
        'bubble_sort': {
            label: 'Bubble Sort',
            code: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Array original:  ");
    printArray(arr, n);

    bubbleSort(arr, n);

    printf("Array ordenado:  ");
    printArray(arr, n);

    return 0;
}`,
            output: `Array original:  64 34 25 12 22 11 90 \nArray ordenado:  11 12 22 25 34 64 90 `
        }
    };

    /**
     * Renderiza o playground completo.
     * @param {string} [initialTemplate='hello'] - Template inicial
     * @returns {string} HTML
     */
    function render(initialTemplate = 'hello') {
        const template = templates[initialTemplate] || templates['hello'];

        const templateBtnsHTML = Object.entries(templates).map(([key, t]) => `
            <button class="playground__template-btn ${key === initialTemplate ? 'playground__template-btn--active' : ''}"
                    onclick="Playground.loadTemplate('${key}')"
                    data-template="${key}">
                ${t.label}
            </button>
        `).join('');

        return `
            <div class="playground" id="main-playground">
                <div class="playground__header">
                    <div class="playground__title">
                        <span>🎮</span> Playground C
                    </div>
                    <div class="playground__controls">
                        <button class="btn btn--success btn--sm" onclick="Playground.run()">
                            ▶ Executar
                        </button>
                        <button class="btn btn--ghost btn--sm" onclick="Playground.reset()">
                            ↺ Resetar
                        </button>
                        <button class="btn btn--ghost btn--sm" onclick="Playground.copy()">
                            📋 Copiar
                        </button>
                    </div>
                </div>
                <div class="playground__editor-wrapper">
                    <div id="playground-editor-cm"></div>
                    <textarea class="playground__textarea" 
                              id="playground-editor"
                              spellcheck="false"
                              style="display:none;"
                              placeholder="// Escreva seu código C aqui...">${template.code}</textarea>
                </div>
                <div class="playground__output" id="playground-output">
                    <div class="playground__output-label">
                        <span>💻</span> Terminal
                    </div>
                    <div class="playground__output-content" id="playground-output-text">
                        Clique em "Executar" para ver a saída do programa.
                    </div>
                </div>
                <div class="playground__templates">
                    ${templateBtnsHTML}
                </div>
            </div>
        `;
    }

    /**
     * Carrega um template no editor.
     * @param {string} templateKey
     */
    function loadTemplate(templateKey) {
        const template = templates[templateKey];
        if (!template) return;

        // Update CodeMirror or fallback textarea
        if (cmEditor) {
            cmEditor.setValue(template.code);
        } else {
            const editor = document.getElementById('playground-editor');
            if (editor) editor.value = template.code;
        }

        const output = document.getElementById('playground-output-text');
        if (output) {
            output.textContent = 'Clique em "Executar" para ver a saída do programa.';
            output.className = 'playground__output-content';
        }

        // Atualiza botão ativo
        document.querySelectorAll('.playground__template-btn').forEach(btn => {
            btn.classList.toggle(
                'playground__template-btn--active', 
                btn.dataset.template === templateKey
            );
        });
    }

    /**
     * "Executa" o código (simulado via pattern matching).
     */
    function run() {
        const outputEl = document.getElementById('playground-output-text');
        if (!outputEl) return;

        const code = cmEditor ? cmEditor.getValue().trim() 
            : (document.getElementById('playground-editor')?.value?.trim() || '');

        // Feedback visual de "compilando"
        outputEl.textContent = '⏳ Compilando...';
        outputEl.className = 'playground__output-content';

        setTimeout(() => {
            // Procura match nos templates
            const match = Object.values(templates).find(t => {
                // Normaliza: remove espaços extras e compara
                const normalize = s => s.replace(/\s+/g, ' ').trim();
                return normalize(t.code) === normalize(code);
            });

            if (match) {
                outputEl.textContent = match.output;
                outputEl.className = 'playground__output-content playground__output-content--success';
            } else {
                // Tenta análise básica do código
                const analysis = analyzeCode(code);
                outputEl.innerHTML = analysis;
                outputEl.className = 'playground__output-content';
            }
        }, 500);
    }

    /**
     * Análise básica de código C para feedback.
     * @param {string} code
     * @returns {string}
     */
    function analyzeCode(code) {
        const issues = [];
        
        if (!code.includes('#include')) {
            issues.push('⚠️ Falta #include &lt;stdio.h&gt;');
        }
        if (!code.includes('int main')) {
            issues.push('⚠️ Falta a função main()');
        }
        if (!code.includes('return')) {
            issues.push('💡 Considere adicionar return 0; no final');
        }
        if ((code.match(/\{/g) || []).length !== (code.match(/\}/g) || []).length) {
            issues.push('🚫 Chaves { } desbalanceadas');
        }

        if (issues.length > 0) {
            return `📋 Análise do código:\n${issues.join('\n')}\n\n💡 Para executar código C real, compile localmente:\n   gcc -o programa main.c && ./programa`;
        }

        return `✅ Código parece válido!\n\n💡 Para executar, compile localmente com:\n   gcc -o programa main.c && ./programa\n\n📝 Dica: Use um dos templates pré-definidos para\n   ver a execução simulada no playground.`;
    }

    /**
     * Reseta o editor para o template padrão.
     */
    function reset() {
        loadTemplate('hello');
    }

    /**
     * Copia o código do editor para o clipboard.
     */
    async function copy() {
        const code = cmEditor ? cmEditor.getValue() 
            : (document.getElementById('playground-editor')?.value || '');
        if (!code) return;

        try {
            await navigator.clipboard.writeText(code);
            // Feedback visual temporário
            const copyBtn = document.querySelector('.playground__controls .btn--ghost');
            if (copyBtn) {
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '✅ Copiado!';
                setTimeout(() => { copyBtn.innerHTML = original; }, 2000);
            }
        } catch (err) {
            console.warn('Falha ao copiar:', err);
        }
    }

    /**
     * Registra a rota do playground standalone.
     */
    function registerRoute() {
        if (typeof App !== 'undefined') {
            App.registerModule('playground', {
                title: 'Playground',
                render: () => `
                    <div class="module-header">
                        <span class="module-header__badge">🎮 Ferramenta</span>
                        <h1 class="module-header__title">Playground <span class="text-gradient">C</span></h1>
                        <p class="module-header__description">
                            Escreva, teste e experimente código C diretamente no navegador. 
                            Use os templates pré-definidos ou escreva seu próprio código.
                        </p>
                    </div>
                    ${CodeBlock.callout({
                        type: 'info',
                        title: 'Como funciona',
                        text: 'O playground simula a execução de códigos C pré-definidos. Para códigos personalizados, ele analisa a estrutura e sugere como compilar localmente com <code>gcc</code>.'
                    })}
                    ${render('hello')}
                `,
                init: () => {
                    // Init CodeMirror
                    initCodeMirror();
                }
            });
        }
    }

    // Registra a rota quando o arquivo é carregado
    registerRoute();

    /**
     * Inicializa o CodeMirror na div do editor.
     */
    function initCodeMirror() {
        const cmDiv = document.getElementById('playground-editor-cm');
        const textarea = document.getElementById('playground-editor');
        if (!cmDiv || typeof CodeMirror === 'undefined') {
            // Fallback: show textarea
            if (textarea) textarea.style.display = 'block';
            return;
        }

        cmEditor = CodeMirror(cmDiv, {
            value: textarea ? textarea.value : templates['hello'].code,
            mode: 'text/x-csrc',
            theme: 'material-darker',
            lineNumbers: true,
            indentUnit: 4,
            tabSize: 4,
            indentWithTabs: false,
            lineWrapping: false,
            matchBrackets: true,
            autoCloseBrackets: true,
            styleActiveLine: true,
            viewportMargin: Infinity
        });

        // Style the CodeMirror container
        cmEditor.setSize('100%', '300px');
    }

    return {
        render,
        loadTemplate,
        run,
        reset,
        copy,
        templates,
        initCodeMirror
    };
})();
