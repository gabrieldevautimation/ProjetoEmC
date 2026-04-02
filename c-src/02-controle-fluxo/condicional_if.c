/*
 * ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * Arquivo: condicional_if.c
 * Descrição: if, else if, else e operador ternário
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o condicional_if condicional_if.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    int nota = 75;

    printf("═══ SISTEMA DE AVALIAÇÃO ═══\n\n");
    printf("Nota do aluno: %d\n\n", nota);

    /* Estrutura if / else if / else */
    if (nota >= 90) {
        printf("Conceito: A (Excelente!)\n");
    } else if (nota >= 70) {
        printf("Conceito: B (Bom!)\n");
    } else if (nota >= 50) {
        printf("Conceito: C (Regular)\n");
    } else {
        printf("Conceito: F (Reprovado)\n");
    }

    /* Operador ternário: versão compacta do if/else */
    const char *status = (nota >= 50) ? "Aprovado" : "Reprovado";
    printf("Status: %s\n", status);

    /* If aninhado */
    printf("\n═══ VERIFICAÇÃO DE IDADE ═══\n\n");
    int idade = 17;

    if (idade >= 18) {
        if (idade >= 65) {
            printf("Maior de idade (idoso)\n");
        } else {
            printf("Maior de idade (adulto)\n");
        }
    } else {
        printf("Menor de idade (%d anos)\n", idade);
    }

    return 0;
}
