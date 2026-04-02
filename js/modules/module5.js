/* ============================================================
 * Vai tomar no C — Módulo 5: Modularização
 * ============================================================ */

(() => {
    App.registerModule('module5', {
        title: 'Módulo 5 — Modularização',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📓 Módulo 5</span>
                <h1 class="module-header__title">
                    Modularização e<br><span class="text-gradient">Funções</span>
                </h1>
                <p class="module-header__description">
                    Programas grandes precisam de organização. Neste módulo, você aprende a 
                    dividir código em funções reutilizáveis e separar em múltiplos arquivos 
                    — a base da programação profissional.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~60 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 6 arquivos</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Intermediário</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Criar funções com parâmetros, retorno e escopo',
                'Entender passagem por valor vs por referência',
                'Separar código em arquivos <code>.h</code> (header) e <code>.c</code> (implementação)',
                'Usar include guards para evitar inclusão duplicada',
                'Compilar projetos multi-arquivo com <code>gcc</code> e <code>Makefile</code>'
            ])}

            <!-- Funções -->
            <section class="module-section">
                <h2 class="module-section__title">Funções em C</h2>
                <div class="content-text">
                    <p>
                        Uma <strong>função</strong> é um bloco de código nomeado que realiza uma tarefa específica. 
                        Funções promovem <strong>reutilização</strong>, <strong>legibilidade</strong> e 
                        <strong>manutenibilidade</strong>.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

/* DECLARAÇÃO (protótipo): informa ao compilador que a função existe */
float calcular_media(int notas[], int tamanho);
void exibir_resultado(const char *nome, float media);
int classificar(float media);

/* FUNÇÃO PRINCIPAL */
int main() {
    int notas_gabriel[] = {85, 92, 78, 95, 88};
    int notas_maria[]   = {70, 65, 80, 72, 68};
    int tam = 5;

    float media_g = calcular_media(notas_gabriel, tam);
    float media_m = calcular_media(notas_maria, tam);

    exibir_resultado("Gabriel", media_g);
    exibir_resultado("Maria", media_m);

    return 0;
}

/* DEFINIÇÃO: implementação da função */
float calcular_media(int notas[], int tamanho) {
    int soma = 0;
    for (int i = 0; i < tamanho; i++) {
        soma += notas[i];
    }
    return (float)soma / tamanho;
}

void exibir_resultado(const char *nome, float media) {
    printf("%-10s | Média: %5.1f | ", nome, media);
    int conceito = classificar(media);
    switch (conceito) {
        case 0: printf("Reprovado ❌\\n"); break;
        case 1: printf("Regular ⚠️\\n");  break;
        case 2: printf("Aprovado ✅\\n");  break;
        case 3: printf("Excelente 🌟\\n"); break;
    }
}

int classificar(float media) {
    if (media >= 90) return 3;
    if (media >= 70) return 2;
    if (media >= 50) return 1;
    return 0;
}`,
                    filename: 'funcoes.c',
                    output: 'Gabriel    | Média:  87.6 | Aprovado ✅\nMaria      | Média:  71.0 | Aprovado ✅'
                })}
            </section>

            <!-- Separação em arquivos -->
            <section class="module-section">
                <h2 class="module-section__title">Separação em Arquivos .h e .c</h2>
                <div class="content-text">
                    <p>
                        Em projetos reais, o código é dividido em múltiplos arquivos. A convenção em C 
                        é usar <strong>headers (.h)</strong> para declarações e <strong>sources (.c)</strong> 
                        para implementações.
                    </p>
                </div>

                ${CodeBlock.callout({
                    type: 'info',
                    title: 'Regra de ouro',
                    text: '<code>.h</code> → <strong>O que</strong> (declarações, protótipos, typedefs)<br><code>.c</code> → <strong>Como</strong> (implementação das funções)'
                })}

                <h3>Header: operacoes.h</h3>
                ${CodeBlock.render({
                    code: `/*
 * operacoes.h — Declarações das operações matemáticas
 * 
 * Include guards evitam inclusão múltipla do mesmo header.
 */
#ifndef OPERACOES_H    /* Se OPERACOES_H não está definido... */
#define OPERACOES_H    /* ...define ele */

/* Protótipos das funções */
float somar(float a, float b);
float subtrair(float a, float b);
float multiplicar(float a, float b);
float dividir(float a, float b, int *erro);

#endif /* OPERACOES_H */`,
                    filename: 'operacoes.h',
                    language: 'c'
                })}

                <h3>Implementação: operacoes.c</h3>
                ${CodeBlock.render({
                    code: `/*
 * operacoes.c — Implementação das operações matemáticas
 */
#include "operacoes.h"

float somar(float a, float b) {
    return a + b;
}

float subtrair(float a, float b) {
    return a - b;
}

float multiplicar(float a, float b) {
    return a * b;
}

float dividir(float a, float b, int *erro) {
    if (b == 0) {
        *erro = 1;
        return 0;
    }
    *erro = 0;
    return a / b;
}`,
                    filename: 'operacoes.c',
                    language: 'c'
                })}

                <h3>Programa principal: main.c</h3>
                ${CodeBlock.render({
                    code: `/*
 * main.c — Programa principal que usa o módulo operacoes
 */
#include <stdio.h>
#include "operacoes.h"  /* Inclui NOSSO header (aspas, não <>) */

int main() {
    float a = 15.0, b = 4.0;
    int erro;

    printf("a = %.1f, b = %.1f\\n\\n", a, b);
    printf("Soma:          %.1f\\n", somar(a, b));
    printf("Subtração:     %.1f\\n", subtrair(a, b));
    printf("Multiplicação: %.1f\\n", multiplicar(a, b));

    float resultado = dividir(a, b, &erro);
    if (erro) {
        printf("Divisão:       ERRO (divisão por zero)\\n");
    } else {
        printf("Divisão:       %.2f\\n", resultado);
    }

    return 0;
}`,
                    filename: 'main.c',
                    output: 'a = 15.0, b = 4.0\n\nSoma:          19.0\nSubtração:     11.0\nMultiplicação: 60.0\nDivisão:       3.75'
                })}
            </section>

            <!-- Makefile -->
            <section class="module-section">
                <h2 class="module-section__title">Compilação com Makefile</h2>
                <div class="content-text">
                    <p>
                        Para compilar projetos multi-arquivo, usamos um <strong>Makefile</strong> que 
                        automatiza o processo de compilação.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `# Makefile para o projeto calculadora
CC = gcc
CFLAGS = -Wall -Wextra -std=c11

# Regra principal: compila o executável
calculadora: main.o operacoes.o
\t$(CC) $(CFLAGS) -o calculadora main.o operacoes.o

# Compila cada .c em .o (objeto)
main.o: main.c operacoes.h
\t$(CC) $(CFLAGS) -c main.c

operacoes.o: operacoes.c operacoes.h
\t$(CC) $(CFLAGS) -c operacoes.c

# Limpa arquivos compilados
clean:
\trm -f *.o calculadora

# Compilação manual equivalente:
# gcc -Wall -Wextra -std=c11 -o calculadora main.c operacoes.c`,
                    filename: 'Makefile',
                    language: 'c'
                })}

                ${CodeBlock.callout({
                    type: 'tip',
                    title: 'Atalho rápido',
                    text: 'Para projetos simples, compile tudo de uma vez: <code>gcc -o calc main.c operacoes.c</code>. O Makefile é vantajoso em projetos maiores — só recompila o que mudou.'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '05-modularizacao',
                files: [
                    { name: 'calculadora/main.c', description: 'Programa principal' },
                    { name: 'calculadora/operacoes.h', description: 'Header de operações' },
                    { name: 'calculadora/operacoes.c', description: 'Implementação' },
                    { name: 'calculadora/utils.h', description: 'Header de utilitários' },
                    { name: 'calculadora/utils.c', description: 'Funções auxiliares' },
                    { name: 'calculadora/Makefile', description: 'Build script' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module5',
                moduleId: 'module5',
                title: 'Quiz — Modularização',
                questions: [
                    {
                        question: 'Qual a diferença entre #include <stdio.h> e #include "meuheader.h"?',
                        options: [
                            'Não há diferença',
                            '<> busca nas pastas do sistema, "" busca no diretório do projeto primeiro',
                            '<> é para C, "" é para C++',
                            '<> é obrigatório, "" é opcional'
                        ],
                        correct: 1,
                        explanation: '<code>&lt;&gt;</code> busca nos diretórios de include do sistema. <code>""</code> busca primeiro no diretório atual do arquivo, depois nos diretórios do sistema.'
                    },
                    {
                        question: 'Para que servem os include guards (#ifndef/#define/#endif)?',
                        options: [
                            'Para acelerar a compilação',
                            'Para evitar que o header seja incluído mais de uma vez',
                            'Para proteger o código de hackers',
                            'Para definir constantes globais'
                        ],
                        correct: 1,
                        explanation: 'Include guards evitam inclusão duplicada. Se um header é incluído duas vezes, sem guards haveria erro de "redefinição de tipo/função".'
                    },
                    {
                        question: 'O que vai no arquivo .h (header)?',
                        options: [
                            'A implementação completa das funções',
                            'Apenas a função main()',
                            'Protótipos de funções, typedefs e definições de structs',
                            'Apenas comentários e documentação'
                        ],
                        correct: 2,
                        explanation: 'Headers contêm <strong>declarações</strong>: protótipos, typedefs, structs, macros. A <strong>implementação</strong> das funções vai no <code>.c</code>.'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 4, title: 'Ponteiros e Memória', route: '#/module/4' },
                next: { number: 6, title: 'Boas Práticas', route: '#/module/6' }
            })}
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
