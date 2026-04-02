/*
 * ============================================================
 * Vai tomar no C — Módulo 6: Boas Práticas
 * Arquivo: valgrind_demo.c
 * Descrição: Demonstração de memory leak para detectar com Valgrind
 *
 * Compilar: gcc -g -Wall -o valgrind_demo valgrind_demo.c
 * Testar:   valgrind --leak-check=full ./valgrind_demo
 * ============================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Função que causa memory leak (SEM free) */
void funcao_com_leak() {
    int *dados = (int*)malloc(10 * sizeof(int));
    for (int i = 0; i < 10; i++) {
        dados[i] = i * 100;
    }
    printf("  Dados alocados: %d, %d, %d...\n", dados[0], dados[1], dados[2]);
    /* BUG: falta free(dados)! Valgrind detecta isso. */
}

/* Função correta (COM free) */
void funcao_sem_leak() {
    int *dados = (int*)malloc(10 * sizeof(int));
    for (int i = 0; i < 10; i++) {
        dados[i] = i * 100;
    }
    printf("  Dados alocados: %d, %d, %d...\n", dados[0], dados[1], dados[2]);
    free(dados);  /* Memória liberada corretamente */
}

int main() {
    printf("═══ DEMONSTRAÇÃO VALGRIND ═══\n\n");

    printf("Função COM memory leak:\n");
    funcao_com_leak();

    printf("\nFunção SEM memory leak:\n");
    funcao_sem_leak();

    printf("\nExecute com: valgrind --leak-check=full ./valgrind_demo\n");
    printf("Valgrind mostrará 40 bytes perdidos (10 ints * 4 bytes).\n");

    return 0;
}
