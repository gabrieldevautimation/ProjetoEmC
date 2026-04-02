/*
 * ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados
 * Arquivo: array_structs.c
 * Descrição: Array de structs — mini banco de dados na memória
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o array_structs array_structs.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>

#define MAX_CONTATOS 10

typedef struct {
    char nome[30];
    char telefone[15];
    char email[40];
} Contato;

/* Exibe a lista de contatos formatada */
void listar_contatos(Contato agenda[], int total) {
    printf("\n╔════╦════════════════╦══════════════════╦═══════════════════════╗\n");
    printf("║ #  ║ Nome           ║ Telefone         ║ Email                 ║\n");
    printf("╠════╬════════════════╬══════════════════╬═══════════════════════╣\n");

    for (int i = 0; i < total; i++) {
        printf("║ %2d ║ %-14s ║ %-16s ║ %-21s ║\n",
               i + 1, agenda[i].nome, agenda[i].telefone, agenda[i].email);
    }

    printf("╚════╩════════════════╩══════════════════╩═══════════════════════╝\n");
    printf("Total: %d contato(s)\n", total);
}

/* Busca um contato por nome */
int buscar_contato(Contato agenda[], int total, const char *nome) {
    for (int i = 0; i < total; i++) {
        if (strcmp(agenda[i].nome, nome) == 0) {
            return i;
        }
    }
    return -1;  /* Não encontrado */
}

int main() {
    Contato agenda[MAX_CONTATOS] = {
        {"Gabriel",  "(11) 98765-4321", "gabriel@email.com"},
        {"Maria",    "(21) 91234-5678", "maria@email.com"},
        {"João",     "(31) 99876-5432", "joao@email.com"},
        {"Ana",      "(41) 92345-6789", "ana@email.com"}
    };
    int total = 4;

    printf("═══ AGENDA DE CONTATOS ═══\n");
    listar_contatos(agenda, total);

    /* Busca */
    printf("\n🔍 Buscando 'Maria'...\n");
    int idx = buscar_contato(agenda, total, "Maria");
    if (idx >= 0) {
        printf("   Encontrado! Tel: %s | Email: %s\n",
               agenda[idx].telefone, agenda[idx].email);
    } else {
        printf("   Não encontrado.\n");
    }

    /* Adicionar novo contato */
    if (total < MAX_CONTATOS) {
        strcpy(agenda[total].nome, "Carlos");
        strcpy(agenda[total].telefone, "(51) 93456-7890");
        strcpy(agenda[total].email, "carlos@email.com");
        total++;
        printf("\n✅ Contato 'Carlos' adicionado!\n");
    }

    listar_contatos(agenda, total);

    return 0;
}
