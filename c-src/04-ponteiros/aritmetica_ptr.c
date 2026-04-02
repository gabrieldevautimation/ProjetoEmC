/*
 * ============================================================
 * Vai tomar no C — Módulo 4: Ponteiros
 * Arquivo: aritmetica_ptr.c
 * Descrição: Aritmética de ponteiros e relação com arrays
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o arit aritmetica_ptr.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;  /* Array decai para ponteiro */
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("═══ ARITMÉTICA DE PONTEIROS ═══\n\n");

    /* ptr + i avança i * sizeof(int) bytes */
    for (int i = 0; i < n; i++) {
        printf("ptr + %d  ->  endereço: %p  ->  valor: %d\n",
               i, (void*)(ptr + i), *(ptr + i));
    }

    /* ptr[i] é açúcar sintático para *(ptr + i) */
    printf("\n═══ ptr[i] == *(ptr+i) ═══\n\n");
    printf("ptr[2]     = %d\n", ptr[2]);
    printf("*(ptr + 2) = %d\n", *(ptr + 2));
    printf("arr[2]     = %d\n", arr[2]);
    printf("Todos são equivalentes!\n");

    /* Diferença entre ponteiros */
    printf("\n═══ DIFERENÇA ENTRE PONTEIROS ═══\n\n");
    int *inicio = &arr[0];
    int *fim    = &arr[4];
    printf("fim - inicio = %ld elementos\n", fim - inicio);
    printf("(distância em bytes: %ld)\n",
           (char*)fim - (char*)inicio);

    return 0;
}
