/*
 * ============================================================
 * Vai tomar no C — Módulo 1: Fundamentos
 * Arquivo: operadores.c
 * Descrição: Operadores aritméticos, relacionais e lógicos
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o operadores operadores.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    int a = 10, b = 3;

    /* ─── Operadores Aritméticos ─── */
    printf("═══ OPERADORES ARITMÉTICOS ═══\n");
    printf("a = %d, b = %d\n\n", a, b);
    printf("a + b  = %d   (soma)\n",          a + b);
    printf("a - b  = %d   (subtração)\n",     a - b);
    printf("a * b  = %d  (multiplicação)\n",  a * b);
    printf("a / b  = %d   (divisão inteira)\n", a / b);
    printf("a %% b = %d   (módulo/resto)\n",  a % b);

    /* Cuidado: divisão inteira vs float */
    printf("\nDivisão inteira: 10 / 3 = %d\n", 10 / 3);
    printf("Divisão float:   10.0 / 3 = %.4f\n", 10.0 / 3);

    /* ─── Incremento e Decremento ─── */
    printf("\n═══ INCREMENTO / DECREMENTO ═══\n");
    int x = 5;
    printf("x     = %d\n", x);
    printf("x++   = %d (usa e depois incrementa)\n", x++);
    printf("agora x = %d\n", x);
    printf("++x   = %d (incrementa e depois usa)\n", ++x);

    /* ─── Operadores Relacionais ─── */
    printf("\n═══ OPERADORES RELACIONAIS ═══\n");
    printf("(Retornam 1 = verdadeiro, 0 = falso)\n\n");
    printf("10 == 3  -> %d\n", 10 == 3);   /* Igual */
    printf("10 != 3  -> %d\n", 10 != 3);   /* Diferente */
    printf("10 >  3  -> %d\n", 10 > 3);    /* Maior que */
    printf("10 <  3  -> %d\n", 10 < 3);    /* Menor que */
    printf("10 >= 10 -> %d\n", 10 >= 10);  /* Maior ou igual */
    printf("10 <= 3  -> %d\n", 10 <= 3);   /* Menor ou igual */

    /* ─── Operadores Lógicos ─── */
    printf("\n═══ OPERADORES LÓGICOS ═══\n");
    printf("(1 && 1) = %d  (AND: ambos verdadeiros?)\n", 1 && 1);
    printf("(1 && 0) = %d  (AND: ambos verdadeiros?)\n", 1 && 0);
    printf("(1 || 0) = %d  (OR: algum verdadeiro?)\n",   1 || 0);
    printf("(0 || 0) = %d  (OR: algum verdadeiro?)\n",   0 || 0);
    printf("(!1)     = %d  (NOT: inverte)\n",             !1);
    printf("(!0)     = %d  (NOT: inverte)\n",             !0);

    return 0;
}
