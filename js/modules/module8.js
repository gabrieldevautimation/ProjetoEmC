/* ============================================================
 * Vai tomar no C — Módulo 8: Transição para Engenharia de Software
 * ============================================================ */

(() => {
    App.registerModule('module8', {
        title: 'Módulo 8 — Engenharia de Software',
        render: () => `
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📚 Módulo 8</span>
                <h1 class="module-header__title">
                    Transição para<br><span class="text-gradient">Engenharia de Software</span>
                </h1>
                <p class="module-header__description">
                    Você dominou C. Agora é hora de pensar como engenheiro. Neste módulo final, 
                    construímos um sistema CRUD completo, entendemos conceitos de arquitetura 
                    e traçamos os próximos passos da sua carreira.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">⏱️</span> ~90 min</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">📄</span> 4 arquivos .c</span>
                    <span class="module-header__meta-item"><span class="module-header__meta-icon">🎯</span> Nível: Intermediário-Avançado</span>
                </div>
            </div>

            ${CodeBlock.learningObjectives([
                'Entender o conceito de CRUD (Create, Read, Update, Delete)',
                'Implementar persistência de dados com arquivos',
                'Conhecer o conceito de arquitetura de software (MVC)',
                'Construir um sistema completo e modular em C',
                'Planejar próximos passos na carreira de desenvolvimento'
            ])}

            <!-- O que é CRUD -->
            <section class="module-section">
                <h2 class="module-section__title">CRUD: As 4 Operações Fundamentais</h2>
                <div class="content-text">
                    <p>
                        <strong>CRUD</strong> é o acrônimo para as quatro operações básicas de qualquer 
                        sistema que gerencia dados. Absolutamente toda aplicação — de apps mobile a 
                        sistemas bancários — é construída sobre essas operações:
                    </p>
                </div>

                <table>
                    <thead>
                        <tr><th>Operação</th><th>Significado</th><th>Exemplo</th><th>SQL</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>C</strong>reate</td><td>Criar</td><td>Cadastrar novo aluno</td><td>INSERT</td></tr>
                        <tr><td><strong>R</strong>ead</td><td>Ler</td><td>Listar todos os alunos</td><td>SELECT</td></tr>
                        <tr><td><strong>U</strong>pdate</td><td>Atualizar</td><td>Alterar nota de um aluno</td><td>UPDATE</td></tr>
                        <tr><td><strong>D</strong>elete</td><td>Deletar</td><td>Remover um aluno</td><td>DELETE</td></tr>
                    </tbody>
                </table>
            </section>

            <!-- CRUD com Arquivo -->
            <section class="module-section">
                <h2 class="module-section__title">CRUD com Persistência em Arquivo</h2>
                <div class="content-text">
                    <p>
                        Em C, sem banco de dados, usamos <strong>arquivos</strong> para persistir dados. 
                        Quando o programa fecha, os dados sobrevivem no disco.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>
#include <string.h>

#define ARQUIVO "dados.dat"
#define MAX_NOME 50

typedef struct {
    int id;
    char nome[MAX_NOME];
    float nota;
    int ativo;  /* 1 = ativo, 0 = "deletado" */
} Aluno;

/* ═══ CREATE: Adiciona um novo aluno ═══ */
void criar_aluno() {
    FILE *fp = fopen(ARQUIVO, "ab");  /* append binário */
    if (!fp) { printf("Erro ao abrir arquivo!\\n"); return; }

    Aluno novo;
    static int proximo_id = 1;

    /* Descobre o próximo ID */
    FILE *leitura = fopen(ARQUIVO, "rb");
    if (leitura) {
        Aluno temp;
        while (fread(&temp, sizeof(Aluno), 1, leitura)) {
            if (temp.id >= proximo_id) proximo_id = temp.id + 1;
        }
        fclose(leitura);
    }

    novo.id = proximo_id++;
    novo.ativo = 1;

    printf("Nome: ");
    scanf("%s", novo.nome);
    printf("Nota: ");
    scanf("%f", &novo.nota);

    fwrite(&novo, sizeof(Aluno), 1, fp);
    fclose(fp);

    printf("✅ Aluno #%d cadastrado!\\n", novo.id);
}

/* ═══ READ: Lista todos os alunos ativos ═══ */
void listar_alunos() {
    FILE *fp = fopen(ARQUIVO, "rb");
    if (!fp) { printf("Nenhum aluno cadastrado.\\n"); return; }

    Aluno aluno;
    int encontrados = 0;

    printf("\\n╔════╦══════════════╦═══════╗\\n");
    printf("║ ID ║ Nome         ║ Nota  ║\\n");
    printf("╠════╬══════════════╬═══════╣\\n");

    while (fread(&aluno, sizeof(Aluno), 1, fp)) {
        if (aluno.ativo) {
            printf("║ %2d ║ %-12s ║ %5.1f ║\\n",
                   aluno.id, aluno.nome, aluno.nota);
            encontrados++;
        }
    }

    printf("╚════╩══════════════╩═══════╝\\n");
    printf("Total: %d alunos\\n", encontrados);

    fclose(fp);
}

/* ═══ DELETE: Remove (soft delete) ═══ */
void deletar_aluno(int id) {
    FILE *fp = fopen(ARQUIVO, "r+b");
    if (!fp) { printf("Arquivo não encontrado.\\n"); return; }

    Aluno aluno;
    while (fread(&aluno, sizeof(Aluno), 1, fp)) {
        if (aluno.id == id && aluno.ativo) {
            aluno.ativo = 0;
            fseek(fp, -(long)sizeof(Aluno), SEEK_CUR);
            fwrite(&aluno, sizeof(Aluno), 1, fp);
            printf("🗑️ Aluno #%d removido.\\n", id);
            fclose(fp);
            return;
        }
    }

    printf("❌ Aluno #%d não encontrado.\\n", id);
    fclose(fp);
}

int main() {
    printf("=== Sistema CRUD com Arquivo ===\\n");

    /* Simulando operações */
    criar_aluno();   /* Cadastra via input */
    listar_alunos();

    return 0;
}`,
                    filename: 'crud_arquivo.c'
                })}
            </section>

            <!-- Arquitetura -->
            <section class="module-section">
                <h2 class="module-section__title">Arquitetura: Pensando em Camadas</h2>
                <div class="content-text">
                    <p>
                        Projetos profissionais separam <strong>responsabilidades</strong> em camadas. 
                        O padrão <strong>MVC</strong> (Model-View-Controller) é um dos mais usados:
                    </p>
                    <ul>
                        <li><strong>Model</strong> — A lógica de dados (structs, persistência, validação)</li>
                        <li><strong>View</strong> — A interface com o usuário (menus, exibição)</li>
                        <li><strong>Controller</strong> — A lógica de negócio (orquestra Model e View)</li>
                    </ul>
                </div>

                ${CodeBlock.callout({
                    type: 'info',
                    title: 'Em C, MVC vira separação de arquivos',
                    text: '<code>database.h/c</code> → Model (dados e persistência)<br><code>menu.h/c</code> → View (interface no terminal)<br><code>main.c</code> → Controller (orquestra tudo)'
                })}

                <div class="content-text">
                    <p>O projeto final do curso segue exatamente essa estrutura:</p>
                </div>

                ${CodeBlock.render({
                    code: `/* ESTRUTURA DO PROJETO FINAL */
/*
 * projeto_final/
 * ├── main.c          Controller: loop principal, decisões
 * ├── database.h      Model: protótipos de dados
 * ├── database.c      Model: implementação CRUD + arquivo
 * ├── menu.h          View: protótipos de interface
 * ├── menu.c          View: menus e exibição formatada
 * └── Makefile        Build automation
 */

/* === main.c (resumo) === */
#include <stdio.h>
#include "database.h"
#include "menu.h"

int main() {
    int opcao;

    do {
        opcao = menu_principal();

        switch (opcao) {
            case 1: menu_cadastrar(); break;
            case 2: menu_listar();    break;
            case 3: menu_buscar();    break;
            case 4: menu_atualizar(); break;
            case 5: menu_deletar();   break;
            case 0: printf("Até logo!\\n"); break;
            default: printf("Opção inválida.\\n");
        }
    } while (opcao != 0);

    return 0;
}`,
                    filename: 'main.c (projeto final)',
                    language: 'c'
                })}
            </section>

            <!-- Próximos Passos -->
            <section class="module-section">
                <h2 class="module-section__title">Próximos Passos</h2>
                <div class="content-text">
                    <p>
                        Parabéns! Você concluiu a trilha de C. Agora, você tem uma base sólida 
                        para explorar qualquer caminho na programação:
                    </p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-8);">
                    <div class="card">
                        <div class="card__body">
                            <h4>🔷 C++ / Sistemas</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                OOP, RAII, STL, templates. Jogos, engines, sistemas operacionais.
                            </p>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card__body">
                            <h4>🐍 Python / Data Science</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                Machine learning, automação, web scraping, análise de dados.
                            </p>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card__body">
                            <h4>🌐 Web Development</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                JavaScript/TypeScript, Node.js, React, APIs REST, bancos de dados.
                            </p>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card__body">
                            <h4>🤖 Embarcados / IoT</h4>
                            <p style="font-size: var(--text-sm); margin-bottom: 0;">
                                Arduino, ESP32, RTOS, firmware. C puro é a linguagem principal.
                            </p>
                        </div>
                    </div>
                </div>

                ${CodeBlock.callout({
                    type: 'tip',
                    title: 'Dica final',
                    text: 'Independente do caminho, os conceitos que você aprendeu aqui — memória, ponteiros, algoritmos, modularização — são a <strong>base universal</strong> da ciência da computação. Eles te acompanham em qualquer linguagem ou tecnologia. 🚀'
                })}
            </section>

            ${CodeBlock.cFilesSection({
                moduleDir: '08-engenharia',
                files: [
                    { name: 'crud_arquivo.c', description: 'CRUD com arquivos' },
                    { name: 'crud_terminal.c', description: 'CRUD completo terminal' },
                    { name: 'cliente_servidor.c', description: 'Sockets básico' },
                    { name: 'projeto_final/', description: 'Projeto modular final' }
                ]
            })}

            ${Quiz.render({
                id: 'quiz-module8',
                moduleId: 'module8',
                title: 'Quiz — Engenharia de Software',
                questions: [
                    {
                        question: 'O que significa CRUD?',
                        options: [
                            'Code, Run, Update, Deploy',
                            'Create, Read, Update, Delete',
                            'Compile, Run, Use, Debug',
                            'Connect, Retrieve, Upload, Download'
                        ],
                        correct: 1,
                        explanation: '<strong>CRUD</strong> = Create (criar), Read (ler), Update (atualizar), Delete (deletar). São as 4 operações fundamentais de qualquer sistema de dados.'
                    },
                    {
                        question: 'Em C, como persistimos dados entre execuções do programa?',
                        options: [
                            'Usando variáveis globais',
                            'Usando malloc',
                            'Escrevendo/lendo em arquivos (fopen, fwrite, fread)',
                            'Usando arrays estáticos'
                        ],
                        correct: 2,
                        explanation: 'Variáveis (stack e heap) são perdidas quando o programa termina. Para persistência, usamos <strong>arquivos</strong> no disco com <code>fopen</code>, <code>fwrite</code>, <code>fread</code>.'
                    },
                    {
                        question: 'No padrão MVC, qual camada é responsável pela interface com o usuário?',
                        options: ['Model', 'View', 'Controller', 'Database'],
                        correct: 1,
                        explanation: '<strong>View</strong> = interface com o usuário (menus, exibição). <strong>Model</strong> = dados e lógica. <strong>Controller</strong> = orquestra Model e View.'
                    },
                    {
                        question: 'Qual modo do fopen permite adicionar dados ao final de um arquivo binário?',
                        options: ['"rb" (read binary)', '"wb" (write binary)', '"ab" (append binary)', '"r+b" (read-write binary)'],
                        correct: 2,
                        explanation: '<code>"ab"</code> = append binary. Abre o arquivo para escrita <strong>no final</strong>, sem apagar o conteúdo existente. Ideal para adicionar novos registros.'
                    }
                ]
            })}

            ${CodeBlock.moduleNav({
                prev: { number: 7, title: 'Intermediário', route: '#/module/7' },
                next: null
            })}

            <!-- Conclusão -->
            <section style="text-align: center; padding: var(--space-12) 0; margin-top: var(--space-8);">
                <div style="font-size: 4rem; margin-bottom: var(--space-4);">🎓</div>
                <h2 style="font-size: var(--text-3xl); margin-bottom: var(--space-4);">
                    <span class="text-gradient">Parabéns, programador!</span>
                </h2>
                <p class="content-text" style="max-width: 500px; margin: 0 auto var(--space-6);">
                    Você completou todos os 8 módulos do Vai tomar no C. 
                    A jornada não termina aqui — ela apenas começa!
                </p>
                <div style="display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap;">
                    <a href="#/" class="btn btn--primary btn--lg">🏠 Voltar ao Início</a>
                    <a href="#/playground" class="btn btn--secondary btn--lg">🎮 Playground</a>
                </div>
            </section>
        `,
        init: () => { if (typeof Prism !== 'undefined') Prism.highlightAll(); }
    });
})();
