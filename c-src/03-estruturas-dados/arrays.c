/*
 * ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados
 * Arquivo: arrays.c
 * Descrição: Arrays unidimensionais, multidimensionais e operações
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o arrays arrays.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    /* ─── Array unidimensional ─── */
    int notas[5] = {85, 92, 78, 95, 88};
    int tamanho = sizeof(notas) / sizeof(notas[0]);

    printf("═══ ARRAY UNIDIMENSIONAL ═══\n\n");
    printf("Primeira nota: %d (índice 0)\n", notas[0]);
    printf("Última nota:   %d (índice %d)\n", notas[4], tamanho - 1);

    /* Percorrendo e calculando */
    int soma = 0, maior = notas[0], menor = notas[0];
    printf("\nNotas: ");
    for (int i = 0; i < tamanho; i++) {
        printf("%d ", notas[i]);
        soma += notas[i];
        if (notas[i] > maior) maior = notas[i];
        if (notas[i] < menor) menor = notas[i];
    }
    printf("\nMédia:  %.1f\n", (float)soma / tamanho);
    printf("Maior:  %d\n", maior);
    printf("Menor:  %d\n", menor);

    /* ─── Array multidimensional (Matriz) ─── */
    printf("\n═══ MATRIZ 3x3 ═══\n\n");
    int matriz[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    for (int i = 0; i < 3; i++) {
        printf("  | ");
        for (int j = 0; j < 3; j++) {
            printf("%2d ", matriz[i][j]);
        }
        printf("|\n");
    }

    /* Soma da diagonal principal */
    int soma_diag = 0;
    for (int i = 0; i < 3; i++) {
        soma_diag += matriz[i][i];
    }
    printf("\nSoma da diagonal: %d\n", soma_diag);

    return 0;
}
