/*
 * ============================================================
 * Vai tomar no C — Módulo 5: Modularização
 * Arquivo: calculadora/utils.c
 * Descrição: Implementação das funções utilitárias
 * ============================================================
 */

#include <stdio.h>
#include "utils.h"

void exibir_cabecalho(void) {
    printf("╔═══════════════════════════╗\n");
    printf("║  CALCULADORA MODULAR v1   ║\n");
    printf("║  Vai tomar no C        ║\n");
    printf("╚═══════════════════════════╝\n\n");
}

int exibir_menu(void) {
    int opcao;
    printf("┌───────────────────┐\n");
    printf("│ [1] Somar         │\n");
    printf("│ [2] Subtrair      │\n");
    printf("│ [3] Multiplicar   │\n");
    printf("│ [4] Dividir       │\n");
    printf("│ [0] Sair          │\n");
    printf("└───────────────────┘\n");
    printf("Opção: ");
    scanf("%d", &opcao);
    return opcao;
}

void ler_numeros(float *a, float *b) {
    printf("Primeiro número: ");
    scanf("%f", a);
    printf("Segundo número:  ");
    scanf("%f", b);
}
