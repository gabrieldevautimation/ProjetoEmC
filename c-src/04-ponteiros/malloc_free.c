/*
 * ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros
 * Arquivo: malloc_free.c
 * Descrição: Alocação dinâmica com malloc, calloc, realloc e free
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o malloc malloc_free.c
 * ============================================================
 */

#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;

    /* ─── malloc: aloca SEM inicializar ─── */
    printf("═══ MALLOC ═══\n");
    int *arr = (int*)malloc(n * sizeof(int));

    if (arr == NULL) {
        printf("Erro: falha na alocação!\n");
        return 1;
    }

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    printf("malloc(%d ints): ", n);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    /* ─── calloc: aloca E inicializa com zeros ─── */
    printf("\n═══ CALLOC ═══\n");
    int *zeros = (int*)calloc(n, sizeof(int));

    if (zeros == NULL) { free(arr); return 1; }

    printf("calloc(%d ints): ", n);
    for (int i = 0; i < n; i++) printf("%d ", zeros[i]);
    printf("(todos zeros!)\n");

    /* ─── realloc: redimensiona ─── */
    printf("\n═══ REALLOC ═══\n");
    int novo_n = 8;
    int *temp = (int*)realloc(arr, novo_n * sizeof(int));

    if (temp == NULL) {
        printf("Erro no realloc!\n");
        free(arr);
        free(zeros);
        return 1;
    }
    arr = temp;

    /* Preenche os novos espaços */
    for (int i = n; i < novo_n; i++) arr[i] = (i + 1) * 10;

    printf("realloc(%d -> %d): ", n, novo_n);
    for (int i = 0; i < novo_n; i++) printf("%d ", arr[i]);
    printf("\n");

    /* ─── free: libera memória ─── */
    free(arr);
    free(zeros);
    arr = NULL;     /* Boa prática: evita use-after-free */
    zeros = NULL;

    printf("\n✅ Memória liberada. Ponteiros setados para NULL.\n");

    return 0;
}
