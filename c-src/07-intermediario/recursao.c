/*
 * ============================================================
 * Vai tomar no C — Módulo 7: Intermediário
 * Arquivo: recursao.c
 * Descrição: Exemplos de recursão: fatorial, fibonacci e mais
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o recursao recursao.c
 * ============================================================
 */

#include <stdio.h>

/* Fatorial: n! = n * (n-1)! */
unsigned long fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

/* Fibonacci: F(n) = F(n-1) + F(n-2) */
int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

/* Potência: base^exp */
long potencia(int base, int exp) {
    if (exp == 0) return 1;
    return base * potencia(base, exp - 1);
}

/* Soma dos dígitos: 1234 → 1+2+3+4 = 10 */
int soma_digitos(int n) {
    if (n < 10) return n;
    return (n % 10) + soma_digitos(n / 10);
}

int main() {
    printf("═══ RECURSÃO ═══\n\n");

    /* Fatorial */
    printf("── Fatorial ──\n");
    for (int i = 0; i <= 12; i++) {
        printf("  %2d! = %lu\n", i, fatorial(i));
    }

    /* Fibonacci */
    printf("\n── Fibonacci (primeiros 15) ──\n  ");
    for (int i = 0; i < 15; i++) {
        printf("%d ", fibonacci(i));
    }
    printf("\n");

    /* Potência */
    printf("\n── Potência ──\n");
    printf("  2^10 = %ld\n", potencia(2, 10));
    printf("  3^5  = %ld\n", potencia(3, 5));

    /* Soma dos dígitos */
    printf("\n── Soma dos dígitos ──\n");
    printf("  soma_digitos(1234) = %d\n", soma_digitos(1234));
    printf("  soma_digitos(9999) = %d\n", soma_digitos(9999));

    return 0;
}
