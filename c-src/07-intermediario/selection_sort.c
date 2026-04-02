/*
 * ============================================================
 * Vai tomar no C — Módulo 7: Intermediário
 * Arquivo: selection_sort.c
 * Descrição: Algoritmo Selection Sort
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o selection selection_sort.c
 * Complexidade: O(n²) sempre
 * ============================================================
 */

#include <stdio.h>

void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;

        /* Encontra o menor elemento no subarray não-ordenado */
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }

        /* Troca o menor com o primeiro não-ordenado */
        if (min_idx != i) {
            int temp = arr[i];
            arr[i] = arr[min_idx];
            arr[min_idx] = temp;
        }

        /* Visualização do progresso */
        printf("  Passo %d: ", i + 1);
        for (int k = 0; k < n; k++) {
            if (k == i) printf("[");
            printf("%d", arr[k]);
            if (k == i) printf("]");
            printf(" ");
        }
        printf("(menor encontrado: %d)\n", arr[i]);
    }
}

int main() {
    int arr[] = {29, 10, 14, 37, 13};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("═══ SELECTION SORT ═══\n\n");
    printf("Original: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n\n");

    selection_sort(arr, n);

    printf("\nOrdenado: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    return 0;
}
