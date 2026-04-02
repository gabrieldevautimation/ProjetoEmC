/* ============================================================
 * Vai tomar no C — Módulo 7: Conceitos Intermediários
 * ============================================================ */

(() => {
    App.registerModule('module7', {
        title: 'Módulo 7 — Intermediário',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📒 Módulo 7</span>
                <h1 class="module-header__title">
                    Conceitos<br><span class="text-gradient">Intermediários</span>
                </h1>
                <p class="module-header__description">
                    Algoritmos são a alma da computação. Neste módulo, você aprende a ordenar dados, 
                    buscar eficientemente, pensar recursivamente e implementar sua primeira 
                    estrutura de dados avançada: a lista encadeada.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~90 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 5 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Intermediário</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Implementar Bubble Sort e Selection Sort',
                'Entender complexidade algorítmica (Big O)',
                'Implementar busca binária',
                'Resolver problemas com recursão',
                'Criar uma lista encadeada simples'
            ])}

            <!-- Complexidade -->
            <section class="module-section">
                <h2 class="module-section__title">Complexidade: Big O</h2>
                <div class="content-text">
                    <p>
                        A notação <strong>Big O</strong> descreve como o tempo de execução de um algoritmo 
                        cresce conforme o tamanho da entrada aumenta. É a linguagem universal para 
                        comparar eficiência de algoritmos.
                    </p>
                </div>

                <table>
                    <thead>
                        <tr><th>Notação</th><th>Nome</th><th>Exemplo</th><th>10 itens</th><th>1000 itens</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><code>O(1)</code></td><td>Constante</td><td>Acessar array[i]</td><td>1</td><td>1</td></tr>
                        <tr><td><code>O(log n)</code></td><td>Logarítmico</td><td>Busca binária</td><td>3</td><td>10</td></tr>
                        <tr><td><code>O(n)</code></td><td>Linear</td><td>Busca sequencial</td><td>10</td><td>1000</td></tr>
                        <tr><td><code>O(n log n)</code></td><td>Linearítmico</td><td>Merge Sort</td><td>33</td><td>10.000</td></tr>
                        <tr><td><code>O(n²)</code></td><td>Quadrático</td><td>Bubble Sort</td><td>100</td><td>1.000.000</td></tr>
                    </tbody>
                </table>
            </section>

            <!-- Bubble Sort -->
            <section class="module-section">
                <h2 class="module-section__title">Bubble Sort</h2>
                <div class="content-text">
                    <p>
                        O Bubble Sort compara pares adjacentes e "borbulha" o maior elemento 
                        para o final. Simples, mas <strong>O(n²)</strong> — útil para aprendizado.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

void bubble_sort(int arr[], int n) {
    int trocou;  /* Otimização: para se nenhuma troca acontecer */

    for (int i = 0; i < n - 1; i++) {
        trocou = 0;

        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                /* Troca: usa variável temporária */
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                trocou = 1;
            }
        }

        /* Se não houve troca, array já está ordenado */
        if (!trocou) break;
    }
}

void print_array(int arr[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Original:  ");
    print_array(arr, n);

    bubble_sort(arr, n);

    printf("Ordenado:  ");
    print_array(arr, n);

    return 0;
}`,
                    filename: 'bubble_sort.c',
                    output: 'Original:  64 34 25 12 22 11 90 \nOrdenado:  11 12 22 25 34 64 90'
                })}
            </section>

            <!-- Busca Binária -->
            <section class="module-section">
                <h2 class="module-section__title">Busca Binária</h2>
                <div class="content-text">
                    <p>
                        A busca binária é <strong>O(log n)</strong> — drasticamente mais rápida que 
                        a busca linear, mas exige que o array esteja <strong>ordenado</strong>. 
                        A cada passo, ela divide o espaço de busca pela metade.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

/**
 * Busca binária: encontra 'alvo' no array ordenado.
 * Retorna o índice ou -1 se não encontrado.
 */
int busca_binaria(int arr[], int tamanho, int alvo) {
    int esquerda = 0;
    int direita = tamanho - 1;

    while (esquerda <= direita) {
        int meio = esquerda + (direita - esquerda) / 2;

        if (arr[meio] == alvo) {
            return meio;            /* Encontrou! */
        } else if (arr[meio] < alvo) {
            esquerda = meio + 1;    /* Busca na metade direita */
        } else {
            direita = meio - 1;     /* Busca na metade esquerda */
        }
    }

    return -1;  /* Não encontrado */
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 67, 91};
    int n = sizeof(arr) / sizeof(arr[0]);

    int alvos[] = {23, 100, 2, 67};

    for (int i = 0; i < 4; i++) {
        int resultado = busca_binaria(arr, n, alvos[i]);
        if (resultado != -1) {
            printf("🔍 %d encontrado no índice %d\\n", alvos[i], resultado);
        } else {
            printf("❌ %d não encontrado\\n", alvos[i]);
        }
    }

    return 0;
}`,
                    filename: 'busca_binaria.c',
                    output: '🔍 23 encontrado no índice 5\n❌ 100 não encontrado\n🔍 2 encontrado no índice 0\n🔍 67 encontrado no índice 8'
                })}
            </section>

            <!-- Recursão -->
            <section class="module-section">
                <h2 class="module-section__title">Recursão</h2>
                <div class="content-text">
                    <p>
                        Recursão é quando uma função <strong>chama a si mesma</strong>. Toda recursão 
                        precisa de um <strong>caso base</strong> (condição de parada) e um 
                        <strong>caso recursivo</strong> (que reduz o problema).
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

/* Fatorial: n! = n * (n-1) * ... * 1 */
unsigned long fatorial(int n) {
    if (n <= 1) return 1;        /* Caso base */
    return n * fatorial(n - 1);  /* Caso recursivo */
}

/* Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21... */
int fibonacci(int n) {
    if (n <= 0) return 0;        /* Caso base 1 */
    if (n == 1) return 1;        /* Caso base 2 */
    return fibonacci(n - 1) + fibonacci(n - 2);  /* Recursivo */
}

int main() {
    /* Fatorial */
    printf("=== Fatorial ===\\n");
    for (int i = 0; i <= 10; i++) {
        printf("%2d! = %lu\\n", i, fatorial(i));
    }

    /* Fibonacci */
    printf("\\n=== Fibonacci (15 primeiros) ===\\n");
    for (int i = 0; i < 15; i++) {
        printf("%d ", fibonacci(i));
    }
    printf("\\n");

    return 0;
}`,
                    filename: 'recursao.c',
                    output: '=== Fatorial ===\n 0! = 1\n 1! = 1\n 2! = 2\n 3! = 6\n 4! = 24\n 5! = 120\n 6! = 720\n 7! = 5040\n 8! = 40320\n 9! = 362880\n10! = 3628800\n\n=== Fibonacci (15 primeiros) ===\n0 1 1 2 3 5 8 13 21 34 55 89 144 233 377'
                })}

                ${CodeBlock.callout({
                    type: 'warning',
                    title: 'Stack Overflow',
                    text: 'Sem caso base, a recursão nunca para e causa <strong>stack overflow</strong> (estouro de pilha). Sempre garanta que o problema diminui a cada chamada recursiva.'
                })}
            </section>

            <!-- Lista Encadeada -->
            <section class="module-section">
                <h2 class="module-section__title">Lista Encadeada</h2>
                <div class="content-text">
                    <p>
                        Uma <strong>lista encadeada</strong> é uma estrutura onde cada elemento (nó) aponta 
                        para o próximo. Diferente de arrays, ela permite inserção/remoção eficiente 
                        sem realocar memória.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <stdlib.h>

/* Estrutura do nó */
typedef struct No {
    int valor;
    struct No *proximo;  /* Ponteiro para o próximo nó */
} No;

/* Insere no início da lista */
No* inserir_inicio(No *cabeca, int valor) {
    No *novo = (No*)malloc(sizeof(No));
    novo->valor = valor;
    novo->proximo = cabeca;
    return novo;  /* Novo nó vira a cabeça */
}

/* Exibe a lista */
void exibir(No *cabeca) {
    No *atual = cabeca;
    while (atual != NULL) {
        printf("[%d] -> ", atual->valor);
        atual = atual->proximo;
    }
    printf("NULL\\n");
}

/* Libera toda a lista */
void liberar(No *cabeca) {
    No *atual = cabeca;
    while (atual != NULL) {
        No *temp = atual;
        atual = atual->proximo;
        free(temp);
    }
}

int main() {
    No *lista = NULL;

    lista = inserir_inicio(lista, 30);
    lista = inserir_inicio(lista, 20);
    lista = inserir_inicio(lista, 10);

    printf("Lista: ");
    exibir(lista);

    liberar(lista);
    printf("✅ Memória liberada\\n");

    return 0;
}`,
                    filename: 'lista_encadeada.c',
                    output: 'Lista: [10] -> [20] -> [30] -> NULL\n✅ Memória liberada'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '07-intermediario',
                files: [
                    { name: 'bubble_sort.c', description: 'Bubble Sort' },
                    { name: 'selection_sort.c', description: 'Selection Sort' },
                    { name: 'busca_binaria.c', description: 'Busca binária' },
                    { name: 'recursao.c', description: 'Recursão' },
                    { name: 'lista_encadeada.c', description: 'Lista encadeada' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module7',
                moduleId: 'module7',
                title: 'Quiz — Intermediário',
                questions: [
                    {
                        question: 'Qual a complexidade do Bubble Sort no pior caso?',
                        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                        correct: 2,
                        explanation: 'Bubble Sort é <code>O(n²)</code> — precisa comparar cada par de elementos, resultando em n*(n-1)/2 comparações no pior caso.'
                    },
                    {
                        question: 'Qual o requisito para usar busca binária?',
                        options: [
                            'O array deve ter tamanho par',
                            'O array deve estar ordenado',
                            'O array deve usar ponteiros',
                            'O array deve estar na heap'
                        ],
                        correct: 1,
                        explanation: 'Busca binária divide o espaço de busca pela metade a cada passo. Isso só funciona se o array estiver <strong>ordenado</strong>.'
                    },
                    {
                        question: 'O que acontece em uma recursão sem caso base?',
                        options: [
                            'O programa retorna 0',
                            'Stack overflow (estouro de pilha)',
                            'O compilador corrige automaticamente',
                            'A função retorna NULL'
                        ],
                        correct: 1,
                        explanation: 'Sem caso base, a função se chama infinitamente, consumindo a pilha de chamadas até causar stack overflow e crash.'
                    },
                    {
                        question: 'Qual a vantagem de uma lista encadeada sobre um array?',
                        options: [
                            'Acesso direto por índice O(1)',
                            'Menor uso de memória',
                            'Inserção/remoção eficiente sem realocação',
                            'Mais rápida para busca'
                        ],
                        correct: 2,
                        explanation: 'Listas encadeadas permitem inserir/remover elementos em O(1) no início, sem precisar mover outros elementos. Arrays precisam shift de todos os elementos.'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 6, title: 'Boas Práticas', route: '#/module/6' },
                next: { number: 8, title: 'Engenharia de Software', route: '#/module/8' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
