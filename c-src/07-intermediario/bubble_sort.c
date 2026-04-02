/*
 * ============================================================
 * Vai tomar no C — Módulo 7: Intermediário
 * Arquivo: bubble_sort.c
 * Descrição: Algoritmo Bubble Sort com otimização
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o bubble bubble_sort.c
 * Complexidade: O(n²) pior caso, O(n) melhor caso (com otimização)
 * ============================================================
 */

#include <stdio.h>

void bubble_sort(int arr[], int n) {
    int trocas_totais = 0;

    for (int i = 0; i < n - 1; i++) {
        int trocou = 0;

        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                trocou = 1;
                trocas_totais++;
            }
        }

        /* Otimização: se não houve troca, array já está ordenado */
        if (!trocou) {
            printf("  Parou na passada %d (já ordenado)\n", i + 1);
            break;
        }
    }

    printf("  Total de trocas: %d\n", trocas_totais);
}

void print_array(const char *label, int arr[], int n) {
    printf("%s: ", label);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("═══ BUBBLE SORT ═══\n\n");
    print_array("Original", arr, n);
    printf("\n");

    bubble_sort(arr, n);
    printf("\n");
    print_array("Ordenado", arr, n);

    /* Teste com array já ordenado (melhor caso) */
    printf("\n═══ MELHOR CASO (já ordenado) ═══\n\n");
    int sorted[] = {1, 2, 3, 4, 5};
    int m = 5;
    print_array("Input", sorted, m);
    bubble_sort(sorted, m);

    return 0;
}
