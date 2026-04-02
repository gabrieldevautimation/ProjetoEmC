/* ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros e Memória
 * ============================================================ */

(() => {
    App.registerModule('module4', {
        title: 'Módulo 4 — Ponteiros e Memória',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📕 Módulo 4</span>
                <h1 class="module-header__title">
                    Ponteiros e<br><span class="text-gradient">Memória</span>
                </h1>
                <p class="module-header__description">
                    Este é o módulo que separa quem usa C de quem domina C. Ponteiros dão controle 
                    direto sobre a memória — poder imenso, mas que exige responsabilidade.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~75 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 5 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Intermediário</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Entender o que são ponteiros e endereços de memória',
                'Usar os operadores <code>&</code> (endereço) e <code>*</code> (desreferência)',
                'Realizar aritmética de ponteiros',
                'Alocar e liberar memória dinâmica com <code>malloc()</code>, <code>calloc()</code> e <code>free()</code>',
                'Identificar e evitar memory leaks'
            ])}

            <!-- O que são ponteiros -->
            <section class="module-section">
                <h2 class="module-section__title">O que são Ponteiros?</h2>
                <div class="content-text">
                    <p>
                        Um <strong>ponteiro</strong> é uma variável que armazena o <strong>endereço de memória</strong> 
                        de outra variável. Enquanto uma variável normal guarda um valor (42, 'A', 3.14), 
                        um ponteiro guarda o <strong>local</strong> onde esse valor está na memória.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    int x = 42;
    int *ptr = &x;  /* ptr armazena o ENDEREÇO de x */

    printf("=== Variável x ===\\n");
    printf("Valor:    %d\\n", x);
    printf("Endereço: %p\\n", (void*)&x);

    printf("\\n=== Ponteiro ptr ===\\n");
    printf("Valor (endereço guardado): %p\\n", (void*)ptr);
    printf("Valor apontado (*ptr):     %d\\n", *ptr);
    printf("Próprio endereço de ptr:   %p\\n", (void*)&ptr);

    /* Modificando x através do ponteiro */
    *ptr = 100;
    printf("\\n=== Após *ptr = 100 ===\\n");
    printf("x   = %d\\n", x);      /* x também mudou! */
    printf("*ptr = %d\\n", *ptr);

    return 0;
}`,
                    filename: 'ponteiros_basico.c',
                    output: '=== Variável x ===\nValor:    42\nEndereço: 0x7ffee3a4\n\n=== Ponteiro ptr ===\nValor (endereço guardado): 0x7ffee3a4\nValor apontado (*ptr):     42\nPróprio endereço de ptr:   0x7ffee398\n\n=== Após *ptr = 100 ===\nx   = 100\n*ptr = 100'
                })}

                ${CodeBlock.callout({
                    type: 'info',
                    title: 'Dois operadores, dois significados',
                    text: '<code>&x</code> → "endereço de x" (retorna onde x está na memória)<br><code>*ptr</code> → "valor apontado por ptr" (acessa o dado no endereço guardado)'
                })}
            </section>

            <!-- Aritmética de Ponteiros -->
            <section class="module-section">
                <h2 class="module-section__title">Aritmética de Ponteiros</h2>
                <div class="content-text">
                    <p>
                        Ponteiros podem ser incrementados e decrementados. O compilador sabe o tamanho 
                        do tipo e avança o endereço corretamente. <code>ptr + 1</code> avança 
                        <code>sizeof(*ptr)</code> bytes, não apenas 1.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;  /* ptr aponta para arr[0] */

    printf("=== Aritmética de Ponteiros ===\\n\\n");

    /* Acessando elementos via ponteiro */
    for (int i = 0; i < 5; i++) {
        printf("ptr + %d -> endereço: %p -> valor: %d\\n",
               i, (void*)(ptr + i), *(ptr + i));
    }

    /* ptr[i] é equivalente a *(ptr + i) */
    printf("\\n=== ptr[i] vs *(ptr+i) ===\\n");
    printf("ptr[2]     = %d\\n", ptr[2]);       /* 30 */
    printf("*(ptr + 2) = %d\\n", *(ptr + 2));   /* 30 */

    /* Incremento/Decremento */
    ptr++;              /* Avança para arr[1] */
    printf("\\nApós ptr++: *ptr = %d\\n", *ptr);
    ptr += 2;           /* Avança para arr[3] */
    printf("Após ptr += 2: *ptr = %d\\n", *ptr);

    return 0;
}`,
                    filename: 'aritmetica_ptr.c',
                    output: '=== Aritmética de Ponteiros ===\n\nptr + 0 -> endereço: 0x7ffee3a0 -> valor: 10\nptr + 1 -> endereço: 0x7ffee3a4 -> valor: 20\nptr + 2 -> endereço: 0x7ffee3a8 -> valor: 30\nptr + 3 -> endereço: 0x7ffee3ac -> valor: 40\nptr + 4 -> endereço: 0x7ffee3b0 -> valor: 50\n\n=== ptr[i] vs *(ptr+i) ===\nptr[2]     = 30\n*(ptr + 2) = 30\n\nApós ptr++: *ptr = 20\nApós ptr += 2: *ptr = 40'
                })}
            </section>

            <!-- Alocação Dinâmica -->
            <section class="module-section">
                <h2 class="module-section__title">Alocação Dinâmica de Memória</h2>
                <div class="content-text">
                    <p>
                        Até agora, toda memória foi alocada em tempo de compilação (stack). Com 
                        <strong>alocação dinâmica</strong> (heap), podemos reservar memória em tempo de 
                        execução — útil quando não sabemos o tamanho dos dados antecipadamente.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <stdlib.h>  /* malloc, calloc, realloc, free */

int main() {
    int n;
    printf("Quantos números? ");
    n = 5;  /* Simulando input */
    printf("%d\\n", n);

    /* malloc: aloca memória NÃO inicializada */
    int *arr = (int*)malloc(n * sizeof(int));

    if (arr == NULL) {
        printf("Erro: falha ao alocar memória!\\n");
        return 1;
    }

    /* Preenchendo o array dinâmico */
    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
    }

    printf("malloc:  ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");

    /* calloc: aloca E inicializa com zeros */
    int *zeros = (int*)calloc(n, sizeof(int));
    printf("calloc:  ");
    for (int i = 0; i < n; i++) printf("%d ", zeros[i]);
    printf("\\n");

    /* realloc: redimensiona memória existente */
    int novo_n = 8;
    arr = (int*)realloc(arr, novo_n * sizeof(int));
    for (int i = n; i < novo_n; i++) {
        arr[i] = (i + 1) * 10;
    }

    printf("realloc: ");
    for (int i = 0; i < novo_n; i++) printf("%d ", arr[i]);
    printf("\\n");

    /* IMPORTANTE: sempre libere a memória alocada! */
    free(arr);
    free(zeros);
    printf("\\n✅ Memória liberada com sucesso!\\n");

    return 0;
}`,
                    filename: 'malloc_free.c',
                    output: 'Quantos números? 5\nmalloc:  10 20 30 40 50 \ncalloc:  0 0 0 0 0 \nrealloc: 10 20 30 40 50 60 70 80 \n\n✅ Memória liberada com sucesso!'
                })}

                ${CodeBlock.callout({
                    type: 'danger',
                    title: 'Memory Leak!',
                    text: 'Toda memória alocada com <code>malloc</code>/<code>calloc</code> <strong>deve</strong> ser liberada com <code>free</code>. Esquecer de liberar causa <strong>memory leak</strong> — o programa consome cada vez mais memória até travar o sistema.'
                })}

                <div class="content-text">
                    <p><strong>Resumo das funções de alocação:</strong></p>
                </div>
                <table>
                    <thead>
                        <tr><th>Função</th><th>Descrição</th><th>Inicializa?</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><code>malloc(size)</code></td><td>Aloca <code>size</code> bytes</td><td>❌ Não (lixo)</td></tr>
                        <tr><td><code>calloc(n, size)</code></td><td>Aloca <code>n * size</code> bytes</td><td>✅ Sim (zeros)</td></tr>
                        <tr><td><code>realloc(ptr, size)</code></td><td>Redimensiona bloco existente</td><td>Preserva dados</td></tr>
                        <tr><td><code>free(ptr)</code></td><td>Libera memória alocada</td><td>—</td></tr>
                    </tbody>
                </table>
            </section>

            <!-- Ponteiros em Funções -->
            <section class="module-section">
                <h2 class="module-section__title">Ponteiros em Funções</h2>
                <div class="content-text">
                    <p>
                        Em C, argumentos são passados <strong>por valor</strong> (cópia). Ponteiros 
                        permitem <strong>passagem por referência</strong>: a função modifica a variável original.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

/* Sem ponteiro: NÃO modifica os originais */
void trocar_errado(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
    /* a e b são CÓPIAS. Alterações morrem aqui. */
}

/* Com ponteiro: MODIFICA os originais */
void trocar_certo(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
    /* Modifica os valores nos endereços originais */
}

int main() {
    int x = 10, y = 20;

    printf("Antes:          x=%d, y=%d\\n", x, y);

    trocar_errado(x, y);
    printf("trocar_errado:  x=%d, y=%d (sem efeito!)\\n", x, y);

    trocar_certo(&x, &y);
    printf("trocar_certo:   x=%d, y=%d (trocou!)\\n", x, y);

    return 0;
}`,
                    filename: 'ponteiros_funcoes.c',
                    output: 'Antes:          x=10, y=20\ntrocar_errado:  x=10, y=20 (sem efeito!)\ntrocar_certo:   x=20, y=10 (trocou!)'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '04-ponteiros',
                files: [
                    { name: 'ponteiros_basico.c', description: 'Conceitos básicos' },
                    { name: 'aritmetica_ptr.c', description: 'Aritmética de ponteiros' },
                    { name: 'malloc_free.c', description: 'Alocação dinâmica' },
                    { name: 'ponteiros_funcoes.c', description: 'Ponteiros em funções' },
                    { name: 'exercicio_lista.c', description: 'Lista dinâmica' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module4',
                moduleId: 'module4',
                title: 'Quiz — Ponteiros e Memória',
                questions: [
                    {
                        question: 'O que o operador & retorna?',
                        options: [
                            'O valor da variável',
                            'O endereço de memória da variável',
                            'O tamanho da variável',
                            'Uma cópia da variável'
                        ],
                        correct: 1,
                        explanation: '<code>&x</code> retorna o endereço de memória onde <code>x</code> está armazenado. É o operador "endereço de".'
                    },
                    {
                        question: 'Qual a diferença entre malloc e calloc?',
                        options: [
                            'Nenhuma diferença',
                            'calloc é mais lento',
                            'calloc inicializa a memória com zeros, malloc não',
                            'malloc aloca mais memória'
                        ],
                        correct: 2,
                        explanation: '<code>calloc</code> aloca E inicializa com zeros. <code>malloc</code> aloca mas NÃO inicializa — a memória pode conter "lixo" de usos anteriores.'
                    },
                    {
                        question: 'O que acontece se você não liberar memória alocada com malloc?',
                        options: [
                            'Nada, o sistema limpa automaticamente',
                            'Erro de compilação',
                            'Memory leak — o programa consome cada vez mais RAM',
                            'O ponteiro é liberado automaticamente'
                        ],
                        correct: 2,
                        explanation: 'Memory leak: a memória permanece reservada mas inacessível. Em programas de longa duração, isso pode consumir toda a RAM disponível.'
                    },
                    {
                        question: 'int arr[] = {1,2,3}; int *p = arr; O que é *(p+1)?',
                        options: ['1', '2', '3', 'O endereço de arr[1]'],
                        correct: 1,
                        explanation: '<code>p</code> aponta para <code>arr[0]</code>. <code>p+1</code> avança um int (4 bytes) e aponta para <code>arr[1]</code>. <code>*(p+1)</code> desreferencia para obter o valor: <strong>2</strong>.'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 3, title: 'Estruturas de Dados', route: '#/module/3' },
                next: { number: 5, title: 'Modularização', route: '#/module/5' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
