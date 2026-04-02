/*
 * ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados
 * Arquivo: exercicio_agenda.c
 * Descrição: Mini agenda com menu interativo (CRUD em array)
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o agenda exercicio_agenda.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>

#define MAX 20

typedef struct {
    char nome[50];
    char telefone[20];
    int ativo;
} Contato;

static Contato agenda[MAX];
static int total = 0;

void cadastrar() {
    if (total >= MAX) {
        printf("Agenda cheia!\n");
        return;
    }
    printf("\nNome: ");
    scanf("%s", agenda[total].nome);
    printf("Telefone: ");
    scanf("%s", agenda[total].telefone);
    agenda[total].ativo = 1;
    total++;
    printf("Contato adicionado!\n");
}

void listar() {
    printf("\n── Contatos ──\n");
    int encontrados = 0;
    for (int i = 0; i < total; i++) {
        if (agenda[i].ativo) {
            printf("  %d. %s — %s\n", i + 1, agenda[i].nome, agenda[i].telefone);
            encontrados++;
        }
    }
    if (encontrados == 0) printf("  (nenhum contato)\n");
}

void buscar() {
    char termo[50];
    printf("\nBuscar nome: ");
    scanf("%s", termo);

    for (int i = 0; i < total; i++) {
        if (agenda[i].ativo && strstr(agenda[i].nome, termo)) {
            printf("  Encontrado: %s — %s\n", agenda[i].nome, agenda[i].telefone);
            return;
        }
    }
    printf("  Não encontrado.\n");
}

void remover() {
    int idx;
    listar();
    printf("Número para remover: ");
    scanf("%d", &idx);
    idx--;  /* Ajusta para 0-based */

    if (idx >= 0 && idx < total && agenda[idx].ativo) {
        agenda[idx].ativo = 0;
        printf("Contato '%s' removido.\n", agenda[idx].nome);
    } else {
        printf("Índice inválido.\n");
    }
}

int main() {
    int opcao;

    printf("╔═════════════════════╗\n");
    printf("║   MINI AGENDA C     ║\n");
    printf("╚═════════════════════╝\n");

    do {
        printf("\n[1] Cadastrar  [2] Listar  [3] Buscar  [4] Remover  [0] Sair\n");
        printf("Opção: ");
        scanf("%d", &opcao);

        switch (opcao) {
            case 1: cadastrar(); break;
            case 2: listar();    break;
            case 3: buscar();    break;
            case 4: remover();   break;
            case 0: printf("Até logo!\n"); break;
            default: printf("Opção inválida.\n");
        }
    } while (opcao != 0);

    return 0;
}
