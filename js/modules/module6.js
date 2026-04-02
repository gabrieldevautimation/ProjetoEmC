/* ============================================================
 * Vai tomar no C — Módulo 6: Boas Práticas e Debugging
 * ============================================================ */

(() => {
    App.registerModule('module6', {
        title: 'Módulo 6 — Boas Práticas',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📔 Módulo 6</span>
                <h1 class="module-header__title">
                    Boas Práticas e<br><span class="text-gradient">Debugging</span>
                </h1>
                <p class="module-header__description">
                    Escrever código que funciona é o mínimo. Escrever código que <strong>outros 
                    entendem</strong>, que é <strong>fácil de manter</strong> e que não tem 
                    bugs escondidos — isso é programação profissional.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~45 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 4 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Intermediário</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Aplicar convenções de nomenclatura e estilo de código',
                'Escrever comentários úteis e documentação',
                'Identificar e corrigir erros comuns em C',
                'Usar ferramentas de debugging (<code>gdb</code>, <code>valgrind</code>)',
                'Refatorar código ruim em código limpo'
            ])}

            <!-- Antes e Depois -->
            <section class="module-section">
                <h2 class="module-section__title">Antes e Depois: Refatoração</h2>
                <div class="content-text">
                    <p>
                        Veja a diferença entre código "que funciona" e código <strong>profissional</strong>. 
                        Ambos fazem a mesma coisa, mas a legibilidade é radicalmente diferente.
                    </p>
                </div>

                <h3>❌ Código Ruim</h3>
                ${CodeBlock.render({
                    code: `#include<stdio.h>
#include<string.h>
int main(){
int x,i;float s=0;char n[100][50];float v[100];
printf("quantos? ");scanf("%d",&x);
for(i=0;i<x;i++){printf("nome: ");scanf("%s",n[i]);printf("nota: ");scanf("%f",&v[i]);s+=v[i];}
printf("media: %.1f\\n",s/x);
for(i=0;i<x;i++)if(v[i]>=s/x)printf("%s passou\\n",n[i]);
return 0;}`,
                    filename: 'codigo_ruim.c'
                })}

                <h3>✅ Código Bom (refatorado)</h3>
                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <string.h>

#define MAX_ALUNOS 100
#define MAX_NOME   50

typedef struct {
    char nome[MAX_NOME];
    float nota;
} Aluno;

/**
 * Calcula a média das notas de um array de alunos.
 * @param alunos  Array de alunos
 * @param total   Número de alunos
 * @return        Média aritmética das notas
 */
float calcular_media(const Aluno alunos[], int total) {
    float soma = 0.0f;

    for (int i = 0; i < total; i++) {
        soma += alunos[i].nota;
    }

    return soma / total;
}

/**
 * Exibe os alunos aprovados (nota >= média).
 */
void exibir_aprovados(const Aluno alunos[], int total, float media) {
    printf("\\n📋 Aprovados (nota >= %.1f):\\n", media);
    printf("─────────────────────────\\n");

    for (int i = 0; i < total; i++) {
        if (alunos[i].nota >= media) {
            printf("  ✅ %-15s %.1f\\n", alunos[i].nome, alunos[i].nota);
        }
    }
}

int main() {
    Aluno alunos[MAX_ALUNOS];
    int total_alunos;

    printf("Quantos alunos? ");
    scanf("%d", &total_alunos);

    /* Validação de entrada */
    if (total_alunos <= 0 || total_alunos > MAX_ALUNOS) {
        printf("Erro: número inválido de alunos.\\n");
        return 1;
    }

    /* Leitura dos dados */
    for (int i = 0; i < total_alunos; i++) {
        printf("\\nAluno %d:\\n", i + 1);
        printf("  Nome: ");
        scanf("%s", alunos[i].nome);
        printf("  Nota: ");
        scanf("%f", &alunos[i].nota);
    }

    /* Processamento e saída */
    float media = calcular_media(alunos, total_alunos);
    printf("\\n📊 Média da turma: %.1f\\n", media);
    exibir_aprovados(alunos, total_alunos, media);

    return 0;
}`,
                    filename: 'codigo_bom.c'
                })}

                ${CodeBlock.callout({
                    type: 'tip',
                    title: 'Checklist de Boas Práticas',
                    text: '✓ Nomes descritivos (não <code>x</code>, <code>s</code>, <code>v</code>)<br>✓ Funções curtas com responsabilidade única<br>✓ Constantes (#define) ao invés de magic numbers<br>✓ Structs para dados relacionados<br>✓ Validação de entrada<br>✓ Documentação com comentários JSDoc-style<br>✓ Formatação consistente (indentação, espaços)'
                })}
            </section>

            <!-- Erros comuns -->
            <section class="module-section">
                <h2 class="module-section__title">Erros Comuns em C</h2>
                <div class="content-text">
                    <p>Conheça os bugs mais frequentes para evitá-los:</p>
                </div>

                ${CodeBlock.render({
                    code: `/* 🐛 ERROS COMUNS EM C — SAIBA IDENTIFICAR */

/* 1. Off-by-one (acessar fora do limite) */
int arr[5] = {1, 2, 3, 4, 5};
// arr[5] = 10;  /* ❌ ERRO: indices vão de 0 a 4! */

/* 2. Esquecer & no scanf */
int x;
// scanf("%d", x);    /* ❌ ERRO: falta & (segfault!) */
scanf("%d", &x);      /* ✅ CORRETO */

/* 3. Usar = ao invés de == */
// if (x = 5) {...}   /* ❌ ATRIBUIÇÃO, não comparação */
if (x == 5) { }       /* ✅ CORRETO */

/* 4. Não inicializar variáveis */
int soma;              /* ❌ Pode conter lixo */
int soma2 = 0;         /* ✅ Inicializado */

/* 5. String sem espaço para \\0 */
char nome[5] = "Hello"; /* ❌ Precisa de 6 chars (5 + \\0) */
char nome2[6] = "Hello"; /* ✅ CORRETO */

/* 6. Memory leak (esquecer free) */
int *ptr = (int*)malloc(sizeof(int));
// return 0;  /* ❌ Esqueceu o free! */
free(ptr);    /* ✅ Sempre libere */`,
                    filename: 'erros_comuns.c',
                    language: 'c'
                })}
            </section>

            <!-- Debugging -->
            <section class="module-section">
                <h2 class="module-section__title">Ferramentas de Debugging</h2>

                <h3>GDB — GNU Debugger</h3>
                <div class="content-text">
                    <p>O <strong>GDB</strong> permite executar seu programa passo a passo, inspecionar variáveis e encontrar bugs.</p>
                </div>

                ${CodeBlock.render({
                    code: `# Compilar com informações de debug (-g)
gcc -g -o programa debug_exemplo.c

# Iniciar o GDB
gdb ./programa

# Comandos essenciais do GDB:
(gdb) break main         # Breakpoint na função main
(gdb) run                # Executa o programa
(gdb) next               # Próxima linha (não entra em funções)  
(gdb) step               # Próxima linha (entra em funções)
(gdb) print variavel     # Exibe o valor de uma variável
(gdb) backtrace          # Mostra a pilha de chamadas
(gdb) continue           # Continua até o próximo breakpoint
(gdb) quit               # Sai do GDB`,
                    filename: 'gdb_tutorial.sh',
                    language: 'c'
                })}

                <h3>Valgrind — Detector de Memory Leaks</h3>
                ${CodeBlock.render({
                    code: `# Compilar com -g (necessário para Valgrind)
gcc -g -o programa valgrind_demo.c

# Executar com Valgrind
valgrind --leak-check=full ./programa

# Saída típica (sem leaks):
# ==1234== All heap blocks were freed -- no leaks are possible
# ==1234== ERROR SUMMARY: 0 errors from 0 contexts

# Saída típica (COM leaks):
# ==1234== 40 bytes in 1 blocks are definitely lost
# ==1234== at malloc (vg_replace_malloc.c:xxx)
# ==1234== by main (valgrind_demo.c:10)`,
                    filename: 'valgrind_tutorial.sh',
                    language: 'c'
                })}

                ${CodeBlock.callout({
                    type: 'warning',
                    title: 'Compilação para debug',
                    text: 'Sempre compile com <code>-g</code> para debugging: <code>gcc -g -Wall -Wextra -o programa arquivo.c</code>. A flag <code>-g</code> inclui informações de debug no binário.'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '06-boas-praticas',
                files: [
                    { name: 'codigo_ruim.c', description: 'Exemplo de código ruim' },
                    { name: 'codigo_bom.c', description: 'Versão refatorada' },
                    { name: 'debug_exemplo.c', description: 'Código para debugar' },
                    { name: 'valgrind_demo.c', description: 'Demo memory leak' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module6',
                moduleId: 'module6',
                title: 'Quiz — Boas Práticas',
                questions: [
                    {
                        question: 'Qual desses é um erro comum em C?',
                        options: [
                            'Usar printf com %d para int',
                            'Usar = ao invés de == em condições',
                            'Declarar variáveis no início da função',
                            'Usar return 0 no final do main'
                        ],
                        correct: 1,
                        explanation: 'Usar <code>=</code> (atribuição) ao invés de <code>==</code> (comparação) em condições é um bug clássico em C. <code>if (x = 5)</code> atribui 5 a x e sempre é "verdadeiro".'
                    },
                    {
                        question: 'Para que serve a flag -g na compilação?',
                        options: [
                            'Otimização de performance',
                            'Incluir informações de debug no binário',
                            'Gerar documentação automática',
                            'Ativar modo gráfico'
                        ],
                        correct: 1,
                        explanation: 'A flag <code>-g</code> inclui informações de debug (nomes de variáveis, números de linha) no executável, permitindo uso do GDB e Valgrind.'
                    },
                    {
                        question: 'Qual ferramenta detecta memory leaks em C?',
                        options: ['GDB', 'GCC', 'Valgrind', 'Make'],
                        correct: 2,
                        explanation: '<code>Valgrind</code> monitora toda alocação/liberação de memória e reporta leaks. <code>GDB</code> é para debugging geral (breakpoints, step-by-step).'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 5, title: 'Modularização', route: '#/module/5' },
                next: { number: 7, title: 'Intermediário', route: '#/module/7' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
