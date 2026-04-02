/*
 * ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros
 * Arquivo: ponteiros_funcoes.c
 * Descrição: Passagem por valor vs referência (ponteiros em funções)
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o ptrf ponteiros_funcoes.c
 * ============================================================
 */

#include <stdio.h>

/* Passagem por VALOR: recebe cópia, NÃO modifica o original */
void trocar_errado(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
    printf("  Dentro (errado): a=%d, b=%d\n", a, b);
}

/* Passagem por REFERÊNCIA: recebe endereço, MODIFICA o original */
void trocar_certo(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
    printf("  Dentro (certo):  *a=%d, *b=%d\n", *a, *b);
}

/* Retornando múltiplos valores via ponteiros */
void dividir(int dividendo, int divisor, int *quociente, int *resto) {
    *quociente = dividendo / divisor;
    *resto = dividendo % divisor;
}

int main() {
    int x = 10, y = 20;

    printf("═══ PASSAGEM POR VALOR vs REFERÊNCIA ═══\n\n");
    printf("Valores originais: x=%d, y=%d\n\n", x, y);

    printf("trocar_errado(x, y):\n");
    trocar_errado(x, y);
    printf("  Após chamar:     x=%d, y=%d (NÃO mudou!)\n\n", x, y);

    printf("trocar_certo(&x, &y):\n");
    trocar_certo(&x, &y);
    printf("  Após chamar:     x=%d, y=%d (MUDOU!)\n", x, y);

    /* Múltiplos retornos */
    printf("\n═══ MÚLTIPLOS RETORNOS ═══\n\n");
    int q, r;
    dividir(17, 5, &q, &r);
    printf("17 / 5 = %d, resto %d\n", q, r);

    return 0;
}
