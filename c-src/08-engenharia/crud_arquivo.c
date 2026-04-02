/*
 * ============================================================
 * Vai tomar no C — Módulo 8: Engenharia de Software
 * Arquivo: crud_arquivo.c
 * Descrição: Sistema CRUD completo com persistência em arquivo binário
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o crud crud_arquivo.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>
#include <stdlib.h>

#define ARQUIVO "alunos.dat"
#define MAX_NOME 50

typedef struct {
    int id;
    char nome[MAX_NOME];
    float nota;
    int ativo;  /* 1 = ativo, 0 = deletado (soft delete) */
} Aluno;

/* ─── CREATE ─── */
void criar_aluno() {
    FILE *fp = fopen(ARQUIVO, "ab");
    if (!fp) { printf("Erro ao abrir arquivo!\n"); return; }

    Aluno novo;
    novo.ativo = 1;

    /* Descobre o próximo ID */
    int proximo_id = 1;
    FILE *leitura = fopen(ARQUIVO, "rb");
    if (leitura) {
        Aluno temp;
        while (fread(&temp, sizeof(Aluno), 1, leitura)) {
            if (temp.id >= proximo_id) proximo_id = temp.id + 1;
        }
        fclose(leitura);
    }

    novo.id = proximo_id;
    printf("Nome: ");
    scanf("%s", novo.nome);
    printf("Nota: ");
    scanf("%f", &novo.nota);

    fwrite(&novo, sizeof(Aluno), 1, fp);
    fclose(fp);
    printf("✅ Aluno #%d '%s' cadastrado!\n", novo.id, novo.nome);
}

/* ─── READ ─── */
void listar_alunos() {
    FILE *fp = fopen(ARQUIVO, "rb");
    if (!fp) { printf("Nenhum aluno cadastrado.\n"); return; }

    Aluno aluno;
    int encontrados = 0;

    printf("\n╔════╦═══════════════════╦═══════╗\n");
    printf("║ ID ║ Nome              ║ Nota  ║\n");
    printf("╠════╬═══════════════════╬═══════╣\n");

    while (fread(&aluno, sizeof(Aluno), 1, fp)) {
        if (aluno.ativo) {
            printf("║ %2d ║ %-17s ║ %5.1f ║\n",
                   aluno.id, aluno.nome, aluno.nota);
            encontrados++;
        }
    }

    printf("╚════╩═══════════════════╩═══════╝\n");
    printf("Total: %d aluno(s)\n", encontrados);
    fclose(fp);
}

/* ─── UPDATE ─── */
void atualizar_aluno() {
    int id;
    printf("ID do aluno para atualizar: ");
    scanf("%d", &id);

    FILE *fp = fopen(ARQUIVO, "r+b");
    if (!fp) { printf("Arquivo não encontrado.\n"); return; }

    Aluno aluno;
    while (fread(&aluno, sizeof(Aluno), 1, fp)) {
        if (aluno.id == id && aluno.ativo) {
            printf("Aluno encontrado: %s (nota: %.1f)\n", aluno.nome, aluno.nota);
            printf("Nova nota: ");
            scanf("%f", &aluno.nota);

            fseek(fp, -(long)sizeof(Aluno), SEEK_CUR);
            fwrite(&aluno, sizeof(Aluno), 1, fp);
            fclose(fp);
            printf("✅ Nota atualizada!\n");
            return;
        }
    }

    printf("❌ Aluno #%d não encontrado.\n", id);
    fclose(fp);
}

/* ─── DELETE (soft) ─── */
void deletar_aluno() {
    int id;
    printf("ID do aluno para remover: ");
    scanf("%d", &id);

    FILE *fp = fopen(ARQUIVO, "r+b");
    if (!fp) { printf("Arquivo não encontrado.\n"); return; }

    Aluno aluno;
    while (fread(&aluno, sizeof(Aluno), 1, fp)) {
        if (aluno.id == id && aluno.ativo) {
            aluno.ativo = 0;
            fseek(fp, -(long)sizeof(Aluno), SEEK_CUR);
            fwrite(&aluno, sizeof(Aluno), 1, fp);
            fclose(fp);
            printf("🗑️ Aluno '%s' removido.\n", aluno.nome);
            return;
        }
    }

    printf("❌ Aluno #%d não encontrado.\n", id);
    fclose(fp);
}

int main() {
    int opcao;

    printf("╔══════════════════════════════╗\n");
    printf("║  SISTEMA CRUD DE ALUNOS      ║\n");
    printf("║  Vai tomar no C — Mod. 8  ║\n");
    printf("╚══════════════════════════════╝\n");

    do {
        printf("\n[1] Cadastrar  [2] Listar  [3] Atualizar  [4] Remover  [0] Sair\n");
        printf("Opção: ");
        scanf("%d", &opcao);

        switch (opcao) {
            case 1: criar_aluno();     break;
            case 2: listar_alunos();   break;
            case 3: atualizar_aluno(); break;
            case 4: deletar_aluno();   break;
            case 0: printf("Até logo!\n"); break;
            default: printf("Opção inválida.\n");
        }
    } while (opcao != 0);

    return 0;
}
