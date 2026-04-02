/*
 * ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * Arquivo: exercicio_calculadora.c
 * Descrição: Calculadora interativa usando switch e validação
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o calc exercicio_calculadora.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    float a, b, resultado;
    char operacao;
    char continuar;

    printf("╔═══════════════════════════╗\n");
    printf("║   CALCULADORA EM C        ║\n");
    printf("║   Operadores: + - * /     ║\n");
    printf("╚═══════════════════════════╝\n");

    do {
        /* Leitura dos dados */
        printf("\nPrimeiro número: ");
        scanf("%f", &a);

        printf("Operação (+, -, *, /): ");
        scanf(" %c", &operacao);  /* Espaço antes de %c ignora \n */

        printf("Segundo número: ");
        scanf("%f", &b);

        /* Processamento com switch */
        int erro = 0;
        switch (operacao) {
            case '+':
                resultado = a + b;
                break;
            case '-':
                resultado = a - b;
                break;
            case '*':
                resultado = a * b;
                break;
            case '/':
                if (b == 0) {
                    printf("\n  Erro: divisão por zero!\n");
                    erro = 1;
                } else {
                    resultado = a / b;
                }
                break;
            default:
                printf("\n  Erro: operação '%c' inválida!\n", operacao);
                erro = 1;
                break;
        }

        /* Exibe o resultado se não houve erro */
        if (!erro) {
            printf("\n  %.2f %c %.2f = %.2f\n", a, operacao, b, resultado);
        }

        /* Pergunta se quer continuar */
        printf("\nCalcular novamente? (s/n): ");
        scanf(" %c", &continuar);

    } while (continuar == 's' || continuar == 'S');

    printf("\nObrigado por usar a calculadora!\n");
    return 0;
}
