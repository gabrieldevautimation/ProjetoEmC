/*
 * ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * Arquivo: loop_while.c
 * Descrição: while, do-while e suas diferenças
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o loop_while loop_while.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    /* ─── WHILE: testa ANTES de executar ─── */
    printf("═══ WHILE ═══\n");
    int contador = 1;
    while (contador <= 5) {
        printf("Passo %d\n", contador);
        contador++;
    }

    /* ─── DO-WHILE: executa PELO MENOS UMA VEZ ─── */
    printf("\n═══ DO-WHILE ═══\n");
    int tentativa = 1;
    do {
        printf("Tentativa %d\n", tentativa);
        tentativa++;
    } while (tentativa <= 3);

    /* ─── Diferença crucial ─── */
    printf("\n═══ DIFERENÇA while vs do-while ═══\n\n");
    int x = 100;

    printf("x = %d (condição: x < 5)\n\n", x);

    /* while: NÃO executa pois 100 < 5 é falso */
    printf("while (x < 5):    ");
    while (x < 5) {
        printf("executou!");  /* Nunca imprime */
    }
    printf("(não executou)\n");

    /* do-while: executa 1 vez mesmo com condição falsa */
    printf("do-while (x < 5): ");
    do {
        printf("executou 1 vez!\n");
    } while (x < 5);

    /* ─── Exemplo prático: soma até zero ─── */
    printf("\n═══ SOMA ACUMULADA ═══\n");
    int numeros[] = {5, 10, 15, 20, 0};  /* 0 = sentinela */
    int i = 0;
    int soma = 0;

    while (numeros[i] != 0) {
        soma += numeros[i];
        printf("+ %d = %d\n", numeros[i], soma);
        i++;
    }
    printf("Total: %d\n", soma);

    return 0;
}
