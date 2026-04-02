/* ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados Básicas
 * ============================================================ */

(() => {
    App.registerModule('module3', {
        title: 'Módulo 3 — Estruturas de Dados',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📙 Módulo 3</span>
                <h1 class="module-header__title">
                    Estruturas de<br><span class="text-gradient">Dados Básicas</span>
                </h1>
                <p class="module-header__description">
                    Até agora, usamos variáveis individuais. Mas e quando precisamos trabalhar 
                    com conjuntos de dados? Arrays, strings e structs são as ferramentas fundamentais 
                    para organizar informações na memória.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~60 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 5 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Iniciante-Intermediário</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Criar e manipular arrays unidimensionais e multidimensionais',
                'Trabalhar com strings e suas funções (<code>strlen</code>, <code>strcpy</code>, <code>strcmp</code>)',
                'Definir tipos compostos com <code>struct</code> e <code>typedef</code>',
                'Criar arrays de structs para modelar dados reais',
                'Aplicar conceitos em um exercício prático (mini agenda)'
            ])}

            <!-- Arrays -->
            <section class="module-section">
                <h2 class="module-section__title">Arrays</h2>
                <div class="content-text">
                    <p>
                        Um <strong>array</strong> é uma coleção de elementos do mesmo tipo, armazenados 
                        em posições <strong>contíguas</strong> na memória. Cada elemento é acessado por um 
                        <strong>índice</strong> que começa em 0.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    /* Declaração e inicialização de array */
    int notas[5] = {85, 92, 78, 95, 88};
    int tamanho = sizeof(notas) / sizeof(notas[0]);

    /* Acessando elementos pelo índice */
    printf("Primeira nota: %d\\n", notas[0]);   /* Índice 0 */
    printf("Última nota:   %d\\n", notas[4]);   /* Índice 4 */

    /* Percorrendo o array com for */
    int soma = 0;
    printf("\\nTodas as notas: ");
    for (int i = 0; i < tamanho; i++) {
        printf("%d ", notas[i]);
        soma += notas[i];
    }

    float media = (float)soma / tamanho;
    printf("\\nMédia: %.1f\\n", media);

    /* Encontrando o maior valor */
    int maior = notas[0];
    for (int i = 1; i < tamanho; i++) {
        if (notas[i] > maior) {
            maior = notas[i];
        }
    }
    printf("Maior nota: %d\\n", maior);

    /* Matriz (array 2D) */
    printf("\\n=== Matriz 3x3 ===\\n");
    int matriz[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%2d ", matriz[i][j]);
        }
        printf("\\n");
    }

    return 0;
}`,
                    filename: 'arrays.c',
                    output: 'Primeira nota: 85\nÚltima nota:   88\n\nTodas as notas: 85 92 78 95 88 \nMédia: 87.6\nMaior nota: 95\n\n=== Matriz 3x3 ===\n 1  2  3 \n 4  5  6 \n 7  8  9'
                })}

                ${CodeBlock.callout({
                    type: 'danger',
                    title: 'Cuidado com índices!',
                    text: 'Acessar um índice fora dos limites (ex: <code>notas[5]</code> em um array de 5 elementos) causa <strong>comportamento indefinido</strong>. C <strong>não</strong> verifica limites automaticamente — essa responsabilidade é sua!'
                })}
            </section>

            <!-- Strings -->
            <section class="module-section">
                <h2 class="module-section__title">Strings</h2>
                <div class="content-text">
                    <p>
                        Em C, strings são simplesmente <strong>arrays de char</strong> terminados por um 
                        caractere nulo (<code>'\\0'</code>). A biblioteca <code>&lt;string.h&gt;</code> 
                        fornece funções úteis para manipulá-las.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <string.h>  /* Funções de string */

int main() {
    /* Duas formas de declarar strings */
    char saudacao[] = "Olá, Mundo!";       /* Tamanho automático */
    char nome[50] = "Vai tomar no C";   /* Tamanho fixo */

    printf("Saudação: %s\\n", saudacao);
    printf("Nome:     %s\\n", nome);

    /* Funções de string */
    printf("\\n=== Funções de string.h ===\\n");
    printf("strlen(nome):  %lu caracteres\\n", strlen(nome));

    /* Cópia de string */
    char copia[50];
    strcpy(copia, nome);
    printf("strcpy(copia): %s\\n", copia);

    /* Comparação (retorna 0 se iguais) */
    int resultado = strcmp(nome, copia);
    printf("strcmp:         %s\\n", resultado == 0 ? "Iguais" : "Diferentes");

    /* Concatenação */
    char completo[100] = "Bem-vindo ao ";
    strcat(completo, nome);
    strcat(completo, "!");
    printf("strcat:        %s\\n", completo);

    /* Busca de caractere */
    char *pos = strchr(nome, 'F');
    if (pos != NULL) {
        printf("strchr('F'):   encontrado na posição %ld\\n", pos - nome);
    }

    return 0;
}`,
                    filename: 'strings.c',
                    output: 'Saudação: Olá, Mundo!\nNome:     Vai tomar no C\n\n=== Funções de string.h ===\nstrlen(nome):  17 caracteres\nstrcpy(copia): Vai tomar no C\nstrcmp:         Iguais\nstrcat:        Bem-vindo ao Vai tomar no C!\nstrchr(\'F\'):   encontrado na posição 4'
                })}

                ${CodeBlock.callout({
                    type: 'warning',
                    title: 'Buffer overflow',
                    text: 'Sempre declare strings com tamanho suficiente! <code>strcpy</code> e <code>strcat</code> não verificam limites. Use <code>strncpy</code> e <code>strncat</code> como alternativas mais seguras.'
                })}
            </section>

            <!-- Structs -->
            <section class="module-section">
                <h2 class="module-section__title">Structs</h2>
                <div class="content-text">
                    <p>
                        Um <strong>struct</strong> permite agrupar variáveis de tipos diferentes em uma 
                        única entidade. É o equivalente em C ao conceito de "classe" (sem métodos) de 
                        linguagens orientadas a objetos.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <string.h>

/* Definindo um struct com typedef */
typedef struct {
    char nome[50];
    int idade;
    float nota;
    char curso[30];
} Aluno;

/* Função que recebe um struct */
void exibir_aluno(Aluno a) {
    printf("┌─────────────────────────┐\\n");
    printf("│ Nome:  %-16s  │\\n", a.nome);
    printf("│ Idade: %-3d anos          │\\n", a.idade);
    printf("│ Nota:  %-5.1f             │\\n", a.nota);
    printf("│ Curso: %-16s  │\\n", a.curso);
    printf("└─────────────────────────┘\\n");
}

int main() {
    /* Criando e inicializando */
    Aluno aluno1 = {"Gabriel", 22, 9.5, "Eng. Software"};

    /* Criando e preenchendo campo a campo */
    Aluno aluno2;
    strcpy(aluno2.nome, "Maria");
    aluno2.idade = 20;
    aluno2.nota = 8.7;
    strcpy(aluno2.curso, "Ciência Comp.");

    /* Exibindo */
    printf("=== Cadastro de Alunos ===\\n\\n");
    exibir_aluno(aluno1);
    printf("\\n");
    exibir_aluno(aluno2);

    return 0;
}`,
                    filename: 'structs.c',
                    output: '=== Cadastro de Alunos ===\n\n┌─────────────────────────┐\n│ Nome:  Gabriel           │\n│ Idade: 22  anos          │\n│ Nota:  9.5               │\n│ Curso: Eng. Software     │\n└─────────────────────────┘\n\n┌─────────────────────────┐\n│ Nome:  Maria             │\n│ Idade: 20  anos          │\n│ Nota:  8.7               │\n│ Curso: Ciência Comp.     │\n└─────────────────────────┘'
                })}
            </section>

            <!-- Array de Structs -->
            <section class="module-section">
                <h2 class="module-section__title">Arrays de Structs</h2>
                <div class="content-text">
                    <p>
                        Combinando arrays com structs, podemos criar coleções de dados estruturados — 
                        como um mini banco de dados na memória.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nome[30];
    char telefone[15];
} Contato;

int main() {
    Contato agenda[3] = {
        {"Gabriel",  "(11) 98765-4321"},
        {"Maria",    "(21) 91234-5678"},
        {"João",     "(31) 99876-5432"}
    };
    int total = 3;

    /* Listando todos os contatos */
    printf("📒 AGENDA DE CONTATOS\\n");
    printf("══════════════════════════════\\n");
    for (int i = 0; i < total; i++) {
        printf("  %d. %-12s %s\\n",
               i + 1, agenda[i].nome, agenda[i].telefone);
    }

    /* Buscando um contato */
    printf("\\n🔍 Buscando 'Maria'...\\n");
    for (int i = 0; i < total; i++) {
        if (strcmp(agenda[i].nome, "Maria") == 0) {
            printf("   Encontrado: %s\\n", agenda[i].telefone);
        }
    }

    return 0;
}`,
                    filename: 'array_structs.c',
                    output: '📒 AGENDA DE CONTATOS\n══════════════════════════════\n  1. Gabriel      (11) 98765-4321\n  2. Maria        (21) 91234-5678\n  3. João         (31) 99876-5432\n\n🔍 Buscando \'Maria\'...\n   Encontrado: (21) 91234-5678'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '03-estruturas-dados',
                files: [
                    { name: 'arrays.c', description: 'Arrays e matrizes' },
                    { name: 'strings.c', description: 'Strings e string.h' },
                    { name: 'structs.c', description: 'Structs e typedef' },
                    { name: 'array_structs.c', description: 'Arrays de structs' },
                    { name: 'exercicio_agenda.c', description: 'Mini agenda' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module3',
                moduleId: 'module3',
                title: 'Quiz — Estruturas de Dados',
                questions: [
                    {
                        question: 'Em C, qual é o índice do primeiro elemento de um array?',
                        options: ['1', '0', '-1', 'Depende do compilador'],
                        correct: 1,
                        explanation: 'Arrays em C começam no índice <strong>0</strong>. Um array de 5 elementos tem índices de 0 a 4.'
                    },
                    {
                        question: 'Uma string em C é terminada por qual caractere?',
                        options: ['\\n (newline)', '\\0 (null)', 'EOF', 'Nenhum, ela sabe o tamanho'],
                        correct: 1,
                        explanation: 'Strings em C são arrays de char terminados pelo caractere nulo <code>\\0</code>. É assim que funções como <code>strlen</code> sabem onde a string termina.'
                    },
                    {
                        question: 'O que o typedef faz quando usado com struct?',
                        options: [
                            'Cria uma cópia do struct',
                            'Cria um alias (apelido) para o tipo',
                            'Torna o struct imutável',
                            'Define valores padrão'
                        ],
                        correct: 1,
                        explanation: '<code>typedef</code> cria um alias (nome alternativo) para um tipo. Com struct, permite usar <code>Aluno</code> ao invés de <code>struct Aluno</code>.'
                    },
                    {
                        question: 'Qual função compara duas strings em C?',
                        options: ['strcompare()', 'strcmp()', 'str_equal()', '== (operador)'],
                        correct: 1,
                        explanation: '<code>strcmp()</code> compara duas strings. Retorna 0 se forem iguais. Em C, <strong>não</strong> se pode comparar strings com <code>==</code> (isso compara endereços, não conteúdo).'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 2, title: 'Controle de Fluxo', route: '#/module/2' },
                next: { number: 4, title: 'Ponteiros e Memória', route: '#/module/4' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
