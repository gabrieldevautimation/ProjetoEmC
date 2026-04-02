/*
 * ============================================================
 * Vai tomar no C — Módulo 7: Intermediário
 * Arquivo: busca_binaria.c
 * Descrição: Busca binária em array ordenado
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o busca busca_binaria.c
 * Complexidade: O(log n)
 * ============================================================
 */

#include <stdio.h>

int busca_binaria(int arr[], int tamanho, int alvo) {
    int esquerda = 0;
    int direita = tamanho - 1;
    int passos = 0;

    while (esquerda <= direita) {
        passos++;
        int meio = esquerda + (direita - esquerda) / 2;

        printf("  Passo %d: [%d..%d] meio=%d, arr[%d]=%d",
               passos, esquerda, direita, meio, meio, arr[meio]);

        if (arr[meio] == alvo) {
            printf(" → Encontrou!\n");
            return meio;
        } else if (arr[meio] < alvo) {
            printf(" → busca à direita\n");
            esquerda = meio + 1;
        } else {
            printf(" → busca à esquerda\n");
            direita = meio - 1;
        }
    }

    printf("  (%d passos, não encontrado)\n", passos);
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 67, 91};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("═══ BUSCA BINÁRIA ═══\n\n");
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("(%d elementos)\n", n);

    int alvos[] = {23, 100, 2, 67};
    for (int i = 0; i < 4; i++) {
        printf("\n🔍 Buscando %d:\n", alvos[i]);
        int resultado = busca_binaria(arr, n, alvos[i]);
        if (resultado != -1) {
            printf("  ✅ Encontrado no índice %d\n", resultado);
        } else {
            printf("  ❌ Não encontrado\n");
        }
    }

    return 0;
}
