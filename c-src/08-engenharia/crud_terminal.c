/*
 * ============================================================
 * Vai tomar no C — Módulo 8: Engenharia de Software
 * Arquivo: crud_terminal.c
 * Descrição: CRUD em memória com interface rica no terminal
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o crud_term crud_terminal.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>
#include <stdlib.h>

#define MAX_PRODUTOS 100
#define MAX_NOME 50

typedef struct {
    int id;
    char nome[MAX_NOME];
    float preco;
    int quantidade;
    int ativo;
} Produto;

static Produto estoque[MAX_PRODUTOS];
static int total = 0;
static int proximo_id = 1;

void cadastrar() {
    if (total >= MAX_PRODUTOS) {
        printf("  Estoque cheio!\n");
        return;
    }

    Produto *p = &estoque[total];
    p->id = proximo_id++;
    p->ativo = 1;

    printf("  Nome do produto: ");
    scanf("%s", p->nome);
    printf("  Preço (R$): ");
    scanf("%f", &p->preco);
    printf("  Quantidade: ");
    scanf("%d", &p->quantidade);

    total++;
    printf("  ✅ Produto #%d cadastrado!\n", p->id);
}

void listar() {
    printf("\n  ┌────┬──────────────────┬──────────┬──────┐\n");
    printf("  │ ID │ Nome             │ Preço    │ Qtd  │\n");
    printf("  ├────┼──────────────────┼──────────┼──────┤\n");

    int count = 0;
    float valor_total = 0;
    for (int i = 0; i < total; i++) {
        if (estoque[i].ativo) {
            printf("  │ %2d │ %-16s │ R$%6.2f │ %4d │\n",
                   estoque[i].id, estoque[i].nome,
                   estoque[i].preco, estoque[i].quantidade);
            valor_total += estoque[i].preco * estoque[i].quantidade;
            count++;
        }
    }

    printf("  └────┴──────────────────┴──────────┴──────┘\n");
    printf("  Total: %d produtos | Valor em estoque: R$%.2f\n",
           count, valor_total);
}

void buscar() {
    char termo[MAX_NOME];
    printf("  Buscar produto: ");
    scanf("%s", termo);

    printf("  Resultados:\n");
    for (int i = 0; i < total; i++) {
        if (estoque[i].ativo && strstr(estoque[i].nome, termo)) {
            printf("    #%d: %s — R$%.2f (qtd: %d)\n",
                   estoque[i].id, estoque[i].nome,
                   estoque[i].preco, estoque[i].quantidade);
        }
    }
}

void atualizar() {
    int id;
    printf("  ID do produto: ");
    scanf("%d", &id);

    for (int i = 0; i < total; i++) {
        if (estoque[i].id == id && estoque[i].ativo) {
            printf("  Produto: %s (R$%.2f, qtd: %d)\n",
                   estoque[i].nome, estoque[i].preco, estoque[i].quantidade);
            printf("  Novo preço: ");
            scanf("%f", &estoque[i].preco);
            printf("  Nova quantidade: ");
            scanf("%d", &estoque[i].quantidade);
            printf("  ✅ Atualizado!\n");
            return;
        }
    }
    printf("  ❌ Produto não encontrado.\n");
}

void remover() {
    int id;
    printf("  ID do produto: ");
    scanf("%d", &id);

    for (int i = 0; i < total; i++) {
        if (estoque[i].id == id && estoque[i].ativo) {
            estoque[i].ativo = 0;
            printf("  🗑️ '%s' removido.\n", estoque[i].nome);
            return;
        }
    }
    printf("  ❌ Produto não encontrado.\n");
}

int main() {
    int opcao;

    printf("╔══════════════════════════════╗\n");
    printf("║  CONTROLE DE ESTOQUE         ║\n");
    printf("╚══════════════════════════════╝\n");

    do {
        printf("\n  [1] Cadastrar  [2] Listar  [3] Buscar\n");
        printf("  [4] Atualizar  [5] Remover [0] Sair\n");
        printf("  Opção: ");
        scanf("%d", &opcao);

        switch (opcao) {
            case 1: cadastrar(); break;
            case 2: listar();    break;
            case 3: buscar();    break;
            case 4: atualizar(); break;
            case 5: remover();   break;
            case 0: printf("  Até logo!\n"); break;
            default: printf("  Opção inválida.\n");
        }
    } while (opcao != 0);

    return 0;
}
