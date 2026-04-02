/*
 * ============================================================
 * Vai tomar no C — Módulo 7: Intermediário
 * Arquivo: lista_encadeada.c
 * Descrição: Lista encadeada simples com inserção, exibição e busca
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o lista lista_encadeada.c
 * ============================================================
 */

#include <stdio.h>
#include <stdlib.h>

/* Estrutura do nó */
typedef struct No {
    int valor;
    struct No *proximo;
} No;

/* Insere no início: O(1) */
No* inserir_inicio(No *cabeca, int valor) {
    No *novo = (No*)malloc(sizeof(No));
    if (novo == NULL) {
        printf("Erro: falha ao alocar nó!\n");
        return cabeca;
    }
    novo->valor = valor;
    novo->proximo = cabeca;
    return novo;
}

/* Insere no final: O(n) */
No* inserir_final(No *cabeca, int valor) {
    No *novo = (No*)malloc(sizeof(No));
    if (novo == NULL) return cabeca;
    novo->valor = valor;
    novo->proximo = NULL;

    if (cabeca == NULL) return novo;

    No *atual = cabeca;
    while (atual->proximo != NULL) {
        atual = atual->proximo;
    }
    atual->proximo = novo;
    return cabeca;
}

/* Busca um valor */
No* buscar(No *cabeca, int valor) {
    No *atual = cabeca;
    while (atual != NULL) {
        if (atual->valor == valor) return atual;
        atual = atual->proximo;
    }
    return NULL;
}

/* Conta elementos */
int tamanho(No *cabeca) {
    int count = 0;
    No *atual = cabeca;
    while (atual != NULL) {
        count++;
        atual = atual->proximo;
    }
    return count;
}

/* Exibe a lista */
void exibir(No *cabeca) {
    No *atual = cabeca;
    printf("  ");
    while (atual != NULL) {
        printf("[%d]", atual->valor);
        if (atual->proximo) printf(" -> ");
        atual = atual->proximo;
    }
    printf(" -> NULL\n");
}

/* Libera toda a memória */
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

    printf("═══ LISTA ENCADEADA ═══\n\n");

    /* Insere no início */
    printf("Inserindo no início: 30, 20, 10\n");
    lista = inserir_inicio(lista, 30);
    lista = inserir_inicio(lista, 20);
    lista = inserir_inicio(lista, 10);
    exibir(lista);

    /* Insere no final */
    printf("\nInserindo no final: 40, 50\n");
    lista = inserir_final(lista, 40);
    lista = inserir_final(lista, 50);
    exibir(lista);

    printf("\nTamanho: %d elementos\n", tamanho(lista));

    /* Busca */
    printf("\n🔍 Buscando 30: %s\n",
           buscar(lista, 30) ? "encontrado!" : "não encontrado");
    printf("🔍 Buscando 99: %s\n",
           buscar(lista, 99) ? "encontrado!" : "não encontrado");

    /* Libera */
    liberar(lista);
    lista = NULL;
    printf("\n✅ Lista destruída. Memória liberada.\n");

    return 0;
}
