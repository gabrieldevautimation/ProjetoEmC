/* ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * ============================================================ */

(() => {
    App.registerModule('module2', {
        title: 'Módulo 2 — Controle de Fluxo',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📗 Módulo 2</span>
                <h1 class="module-header__title">
                    Controle de<br><span class="text-gradient">Fluxo</span>
                </h1>
                <p class="module-header__description">
                    Programas tomam decisões e repetem ações. Com estruturas de controle 
                    de fluxo, seu código ganha inteligência para reagir a diferentes situações.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~50 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 5 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Iniciante</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Usar condicionais <code>if</code>, <code>else if</code> e <code>else</code>',
                'Implementar <code>switch/case</code> para múltiplas escolhas',
                'Criar repetições com <code>for</code>, <code>while</code> e <code>do-while</code>',
                'Entender <code>break</code> e <code>continue</code>',
                'Combinar estruturas de controle para resolver problemas'
            ])}

            <!-- Condicionais -->
            <section class="module-section">
                <h2 class="module-section__title">Condicionais: if / else</h2>
                <div class="content-text">
                    <p>
                        O <code>if</code> é a estrutura mais fundamental de decisão. Ele verifica uma 
                        <strong>condição</strong> e executa um bloco de código apenas se ela for verdadeira.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    int nota = 75;

    printf("Nota do aluno: %d\\n\\n", nota);

    /* Estrutura if / else if / else */
    if (nota >= 90) {
        printf("Conceito: A (Excelente!)\\n");
    } else if (nota >= 70) {
        printf("Conceito: B (Bom!)\\n");
    } else if (nota >= 50) {
        printf("Conceito: C (Regular)\\n");
    } else {
        printf("Conceito: F (Reprovado)\\n");
    }

    /* Operador ternário: if/else em uma linha */
    const char *status = (nota >= 50) ? "Aprovado" : "Reprovado";
    printf("Status: %s\\n", status);

    return 0;
}`,
                    filename: 'condicional_if.c',
                    output: 'Nota do aluno: 75\n\nConceito: B (Bom!)\nStatus: Aprovado'
                })}

                ${CodeBlock.callout({
                    type: 'info',
                    title: 'Operador ternário',
                    text: '<code>condição ? valor_se_true : valor_se_false</code> — É um atalho para if/else simples em uma única linha. Use com moderação para manter a legibilidade.'
                })}
            </section>

            <!-- Switch/Case -->
            <section class="module-section">
                <h2 class="module-section__title">Switch / Case</h2>
                <div class="content-text">
                    <p>
                        Quando você precisa comparar uma variável contra <strong>múltiplos valores fixos</strong>, 
                        o <code>switch</code> é mais legível do que vários <code>if/else if</code>.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    int dia = 3;

    printf("Dia da semana: ");

    switch (dia) {
        case 1:
            printf("Segunda-feira\\n");
            break;
        case 2:
            printf("Terça-feira\\n");
            break;
        case 3:
            printf("Quarta-feira\\n");
            break;
        case 4:
            printf("Quinta-feira\\n");
            break;
        case 5:
            printf("Sexta-feira\\n");
            break;
        case 6:
        case 7:
            printf("Fim de semana!\\n");
            break;
        default:
            printf("Dia inválido\\n");
            break;
    }

    return 0;
}`,
                    filename: 'switch_case.c',
                    output: 'Dia da semana: Quarta-feira'
                })}

                ${CodeBlock.callout({
                    type: 'warning',
                    title: 'Nunca esqueça o break!',
                    text: 'Sem o <code>break</code>, a execução "cai" para o próximo case (fall-through). Isso é útil quando dois cases fazem a mesma coisa (como nos cases 6 e 7 acima), mas é um bug comum quando esquecido.'
                })}
            </section>

            <!-- Loops -->
            <section class="module-section">
                <h2 class="module-section__title">Loops: for, while, do-while</h2>
                <div class="content-text">
                    <p>
                        Loops permitem <strong>repetir</strong> um bloco de código. C oferece três tipos 
                        de loop, cada um ideal para situações diferentes:
                    </p>
                </div>

                <h3>Loop <code>for</code> — quando você sabe quantas vezes repetir</h3>
                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    /* Sintaxe: for (início; condição; incremento) */
    printf("Contagem de 1 a 5:\\n");
    for (int i = 1; i <= 5; i++) {
        printf("  %d", i);
    }

    printf("\\n\\nNúmeros pares de 2 a 10:\\n");
    for (int i = 2; i <= 10; i += 2) {
        printf("  %d", i);
    }

    printf("\\n\\nContagem regressiva:\\n");
    for (int i = 5; i >= 1; i--) {
        printf("  %d...", i);
    }
    printf(" Lançar! 🚀\\n");

    return 0;
}`,
                    filename: 'loop_for.c',
                    output: 'Contagem de 1 a 5:\n  1  2  3  4  5\n\nNúmeros pares de 2 a 10:\n  2  4  6  8  10\n\nContagem regressiva:\n  5...  4...  3...  2...  1... Lançar! 🚀'
                })}

                <h3>Loops <code>while</code> e <code>do-while</code></h3>
                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    /* WHILE: testa a condição ANTES de executar */
    printf("=== while ===\\n");
    int contador = 1;
    while (contador <= 5) {
        printf("Passo %d\\n", contador);
        contador++;
    }

    /* DO-WHILE: executa PELO MENOS UMA VEZ, testa depois */
    printf("\\n=== do-while ===\\n");
    int tentativa = 1;
    do {
        printf("Tentativa %d\\n", tentativa);
        tentativa++;
    } while (tentativa <= 3);

    /* Diferença crucial: */
    printf("\\n=== Diferença ===\\n");
    int x = 100;

    /* while: NÃO executa (100 < 5 é falso) */
    while (x < 5) {
        printf("while: isso nunca aparece\\n");
    }

    /* do-while: executa UMA VEZ mesmo com condição falsa */
    do {
        printf("do-while: executa pelo menos 1x!\\n");
    } while (x < 5);

    return 0;
}`,
                    filename: 'loop_while.c',
                    output: '=== while ===\nPasso 1\nPasso 2\nPasso 3\nPasso 4\nPasso 5\n\n=== do-while ===\nTentativa 1\nTentativa 2\nTentativa 3\n\n=== Diferença ===\ndo-while: executa pelo menos 1x!'
                })}
            </section>

            <!-- Break e Continue -->
            <section class="module-section">
                <h2 class="module-section__title">Break e Continue</h2>
                <div class="content-text">
                    <p>
                        <code>break</code> interrompe o loop completamente. 
                        <code>continue</code> pula para a próxima iteração.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    /* break: para o loop quando encontra o 5 */
    printf("Break ao encontrar 5: ");
    for (int i = 1; i <= 10; i++) {
        if (i == 5) break;
        printf("%d ", i);
    }

    /* continue: pula os números pares */
    printf("\\nSó ímpares (continue): ");
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;
        printf("%d ", i);
    }
    printf("\\n");

    return 0;
}`,
                    filename: 'controle_loops.c',
                    output: 'Break ao encontrar 5: 1 2 3 4 \nSó ímpares (continue): 1 3 5 7 9'
                })}
            </section>

            <!-- Exercício Prático -->
            <section class="module-section">
                <h2 class="module-section__title">Exercício: Calculadora Simples</h2>
                <div class="content-text">
                    <p>
                        Combinando tudo que aprendemos: uma calculadora que usa <code>switch</code> para 
                        a operação e <code>if</code> para validação:
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    float a, b, resultado;
    char operacao;

    printf("═══ CALCULADORA ═══\\n");
    printf("Operadores: + - * /\\n\\n");

    printf("Primeiro número: ");
    scanf("%f", &a);

    printf("Operação: ");
    scanf(" %c", &operacao);  /* espaço antes de %c ignora whitespace */

    printf("Segundo número: ");
    scanf("%f", &b);

    switch (operacao) {
        case '+':
            resultado = a + b;
            break;
        case '-':
            resultado = a - b;
            break;
        case '*':
            resultado = a * b;
            break;
        case '/':
            if (b == 0) {
                printf("\\n🚫 Erro: divisão por zero!\\n");
                return 1;
            }
            resultado = a / b;
            break;
        default:
            printf("\\n🚫 Operação inválida!\\n");
            return 1;
    }

    printf("\\n%.2f %c %.2f = %.2f\\n", a, operacao, b, resultado);
    return 0;
}`,
                    filename: 'exercicio_calculadora.c',
                    output: '═══ CALCULADORA ═══\nOperadores: + - * /\n\nPrimeiro número: 15\nOperação: *\nSegundo número: 3\n\n15.00 * 3.00 = 45.00'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '02-controle-fluxo',
                files: [
                    { name: 'condicional_if.c', description: 'if/else/else if' },
                    { name: 'switch_case.c', description: 'switch/case' },
                    { name: 'loop_for.c', description: 'Loops for' },
                    { name: 'loop_while.c', description: 'while e do-while' },
                    { name: 'exercicio_calculadora.c', description: 'Calculadora' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module2',
                moduleId: 'module2',
                title: 'Quiz — Controle de Fluxo',
                questions: [
                    {
                        question: 'Qual a diferença entre while e do-while?',
                        options: [
                            'Não há diferença, são iguais',
                            'do-while é mais rápido',
                            'do-while executa pelo menos 1 vez, while pode não executar',
                            'while aceita apenas int, do-while aceita float'
                        ],
                        correct: 2,
                        explanation: 'O <code>do-while</code> testa a condição <strong>depois</strong> de executar o bloco, garantindo pelo menos uma execução. O <code>while</code> testa <strong>antes</strong>.'
                    },
                    {
                        question: 'O que acontece se você esquecer o break em um case do switch?',
                        options: [
                            'Erro de compilação',
                            'Executa o case e para',
                            'Cai para o próximo case (fall-through)',
                            'O programa trava'
                        ],
                        correct: 2,
                        explanation: 'Sem <code>break</code>, o switch "cai" para o próximo case, executando todos os blocos subsequentes até encontrar um break ou o fim do switch.'
                    },
                    {
                        question: 'Qual instrução pula para a próxima iteração do loop?',
                        options: ['break', 'continue', 'return', 'skip'],
                        correct: 1,
                        explanation: '<code>continue</code> pula o resto do corpo do loop e volta para a condição/incremento. <code>break</code> <strong>sai</strong> do loop completamente.'
                    },
                    {
                        question: 'for (int i = 0; i < 5; i++) — quantas vezes o loop executa?',
                        options: ['4 vezes', '5 vezes', '6 vezes', 'Infinitas vezes'],
                        correct: 1,
                        explanation: 'i começa em 0, vai até 4 (condição i < 5). Itera 5 vezes: i=0, 1, 2, 3, 4.'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 1, title: 'Fundamentos do C', route: '#/module/1' },
                next: { number: 3, title: 'Estruturas de Dados', route: '#/module/3' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
