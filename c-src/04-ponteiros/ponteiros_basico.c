/*
 * ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros
 * Arquivo: ponteiros_basico.c
 * Descrição: Conceitos fundamentais de ponteiros e endereços
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o ponteiros ponteiros_basico.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    int x = 42;
    int *ptr = &x;  /* ptr armazena o ENDEREÇO de x */

    printf("═══ PONTEIROS BÁSICOS ═══\n\n");

    printf("Variável x:\n");
    printf("  Valor:    %d\n", x);
    printf("  Endereço: %p\n", (void*)&x);

    printf("\nPonteiro ptr:\n");
    printf("  Guarda o endereço: %p\n", (void*)ptr);
    printf("  Valor apontado:    %d\n", *ptr);
    printf("  Próprio endereço:  %p\n", (void*)&ptr);

    /* Modificando x através do ponteiro */
    printf("\n═══ MODIFICANDO VIA PONTEIRO ═══\n\n");
    printf("Antes:  x = %d\n", x);
    *ptr = 100;  /* Modifica o valor NO ENDEREÇO que ptr guarda */
    printf("Após *ptr = 100: x = %d\n", x);

    /* Ponteiro NULL */
    printf("\n═══ PONTEIRO NULL ═══\n\n");
    int *ptr_nulo = NULL;
    printf("ptr_nulo = %p\n", (void*)ptr_nulo);
    if (ptr_nulo == NULL) {
        printf("Ponteiro é NULL — não aponta para nenhum lugar.\n");
        printf("Acessar *ptr_nulo causaria SEGFAULT!\n");
    }

    return 0;
}
