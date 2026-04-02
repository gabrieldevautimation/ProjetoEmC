/*
 * ============================================================
 * Vai tomar no C — Módulo 6: Boas Práticas
 * Arquivo: debug_exemplo.c
 * Descrição: Código com bugs intencionais para praticar debugging
 *
 * Compilar com debug: gcc -g -Wall -o debug debug_exemplo.c
 * Debugar: gdb ./debug
 * ============================================================
 */

#include <stdio.h>

/* BUG 1: Divisão por zero quando media é chamada com n=0 */
float calcular_media(int valores[], int n) {
    int soma = 0;
    for (int i = 0; i < n; i++) {
        soma += valores[i];
    }
    /* Correção: verificar n > 0 antes de dividir */
    return (float)soma / n;
}

/* BUG 2: Off-by-one no loop */
void exibir_array(int arr[], int tamanho) {
    printf("Array: ");
    /* Bug: i <= tamanho acessa arr[tamanho] que está FORA */
    /* Correção: usar i < tamanho */
    for (int i = 0; i < tamanho; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int numeros[] = {10, 20, 30, 40, 50};
    int n = 5;

    printf("═══ EXEMPLO PARA DEBUG ═══\n\n");

    exibir_array(numeros, n);

    float media = calcular_media(numeros, n);
    printf("Média: %.1f\n", media);

    /* Teste com array vazio (causaria div by zero) */
    /* float media_vazia = calcular_media(numeros, 0); */

    return 0;
}
