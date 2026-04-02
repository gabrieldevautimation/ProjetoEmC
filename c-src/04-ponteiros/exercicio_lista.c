/*
 * ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros
 * Arquivo: exercicio_lista.c
 * Descrição: Lista dinâmica de inteiros usando alocação de memória
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o lista exercicio_lista.c
 * ============================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *dados;
    int tamanho;
    int capacidade;
} ListaDinamica;

/* Cria uma lista vazia */
ListaDinamica* criar_lista(int capacidade_inicial) {
    ListaDinamica *lista = (ListaDinamica*)malloc(sizeof(ListaDinamica));
    lista->dados = (int*)malloc(capacidade_inicial * sizeof(int));
    lista->tamanho = 0;
    lista->capacidade = capacidade_inicial;
    return lista;
}

/* Adiciona um elemento (cresce se necessário) */
void adicionar(ListaDinamica *lista, int valor) {
    if (lista->tamanho >= lista->capacidade) {
        lista->capacidade *= 2;
        lista->dados = (int*)realloc(lista->dados,
                                     lista->capacidade * sizeof(int));
        printf("  (lista expandida para %d)\n", lista->capacidade);
    }
    lista->dados[lista->tamanho++] = valor;
}

/* Exibe a lista */
void exibir(ListaDinamica *lista) {
    printf("[");
    for (int i = 0; i < lista->tamanho; i++) {
        printf("%d", lista->dados[i]);
        if (i < lista->tamanho - 1) printf(", ");
    }
    printf("] (tam=%d, cap=%d)\n", lista->tamanho, lista->capacidade);
}

/* Libera toda a memória */
void destruir_lista(ListaDinamica *lista) {
    free(lista->dados);
    free(lista);
}

int main() {
    printf("═══ LISTA DINÂMICA ═══\n\n");

    ListaDinamica *lista = criar_lista(4);

    for (int i = 1; i <= 10; i++) {
        adicionar(lista, i * 10);
        printf("Adicionou %d: ", i * 10);
        exibir(lista);
    }

    destruir_lista(lista);
    printf("\n✅ Lista destruída e memória liberada.\n");

    return 0;
}
