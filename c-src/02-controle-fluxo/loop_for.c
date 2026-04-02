/*
 * ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * Arquivo: loop_for.c
 * Descrição: Loop for — contagem, pares, regressiva, padrões
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o loop_for loop_for.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    /* ─── FOR básico: contagem de 1 a 10 ─── */
    printf("═══ CONTAGEM 1 A 10 ═══\n");
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    printf("\n");

    /* ─── Números pares ─── */
    printf("\n═══ PARES DE 2 A 20 ═══\n");
    for (int i = 2; i <= 20; i += 2) {
        printf("%d ", i);
    }
    printf("\n");

    /* ─── Contagem regressiva ─── */
    printf("\n═══ CONTAGEM REGRESSIVA ═══\n");
    for (int i = 10; i >= 1; i--) {
        printf("%d... ", i);
    }
    printf("Lançar!\n");

    /* ─── Tabuada ─── */
    printf("\n═══ TABUADA DO 7 ═══\n");
    for (int i = 1; i <= 10; i++) {
        printf("7 x %2d = %2d\n", i, 7 * i);
    }

    /* ─── For aninhado: triângulo de asteriscos ─── */
    printf("\n═══ TRIÂNGULO ═══\n");
    int linhas = 5;
    for (int i = 1; i <= linhas; i++) {
        for (int j = 0; j < i; j++) {
            printf("* ");
        }
        printf("\n");
    }

    /* ─── Soma de 1 a 100 (Gauss) ─── */
    int soma = 0;
    for (int i = 1; i <= 100; i++) {
        soma += i;
    }
    printf("\nSoma de 1 a 100 = %d (Gauss: 100*101/2 = %d)\n",
           soma, 100 * 101 / 2);

    return 0;
}
