/*
 * ============================================================
 * Vai tomar no C — Módulo 1: Fundamentos
 * Arquivo: variaveis.c
 * Descrição: Tipos de dados, declaração de variáveis e sizeof
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o variaveis variaveis.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    /* ─── Tipos inteiros ─── */
    char letra = 'A';              /* 1 byte  — caractere ou inteiro pequeno */
    short pequeno = 32000;         /* 2 bytes — inteiro curto */
    int numero = 42;               /* 4 bytes — inteiro padrão */
    long grande = 1234567890L;     /* 8 bytes — inteiro longo */

    /* ─── Tipos de ponto flutuante ─── */
    float decimal_simples = 3.14f;       /* 4 bytes — ~7 dígitos de precisão */
    double decimal_duplo = 3.14159265;   /* 8 bytes — ~15 dígitos de precisão */

    /* ─── Exibindo valores ─── */
    printf("═══ VALORES DAS VARIÁVEIS ═══\n\n");
    printf("char   letra   = '%c' (valor ASCII: %d)\n", letra, letra);
    printf("short  pequeno = %d\n", pequeno);
    printf("int    numero  = %d\n", numero);
    printf("long   grande  = %ld\n", grande);
    printf("float  pi      = %.2f\n", decimal_simples);
    printf("double pi      = %.8f\n", decimal_duplo);

    /* ─── sizeof: descobre o tamanho em bytes ─── */
    printf("\n═══ TAMANHO EM MEMÓRIA (bytes) ═══\n\n");
    printf("char:   %lu byte\n",  sizeof(char));
    printf("short:  %lu bytes\n", sizeof(short));
    printf("int:    %lu bytes\n", sizeof(int));
    printf("long:   %lu bytes\n", sizeof(long));
    printf("float:  %lu bytes\n", sizeof(float));
    printf("double: %lu bytes\n", sizeof(double));

    /* ─── Constantes ─── */
    const int MAX_ALUNOS = 50;  /* const = não pode ser alterado depois */
    printf("\nConstante MAX_ALUNOS = %d\n", MAX_ALUNOS);

    return 0;
}
