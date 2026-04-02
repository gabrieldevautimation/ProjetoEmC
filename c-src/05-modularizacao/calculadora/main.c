/*
 * ============================================================
 * Vai tomar no C — Módulo 5: Modularização
 * Arquivo: calculadora/main.c
 * Descrição: Programa principal — orquestra os módulos
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o calc main.c operacoes.c utils.c
 * Ou:       make  (usando o Makefile incluído)
 * ============================================================
 */

#include <stdio.h>
#include "operacoes.h"
#include "utils.h"

int main() {
    float a, b, resultado;
    int opcao, erro;

    exibir_cabecalho();

    do {
        opcao = exibir_menu();

        if (opcao >= 1 && opcao <= 4) {
            ler_numeros(&a, &b);

            switch (opcao) {
                case 1:
                    resultado = somar(a, b);
                    printf("\n  %.2f + %.2f = %.2f\n\n", a, b, resultado);
                    break;
                case 2:
                    resultado = subtrair(a, b);
                    printf("\n  %.2f - %.2f = %.2f\n\n", a, b, resultado);
                    break;
                case 3:
                    resultado = multiplicar(a, b);
                    printf("\n  %.2f * %.2f = %.2f\n\n", a, b, resultado);
                    break;
                case 4:
                    resultado = dividir(a, b, &erro);
                    if (erro) {
                        printf("\n  Erro: divisão por zero!\n\n");
                    } else {
                        printf("\n  %.2f / %.2f = %.2f\n\n", a, b, resultado);
                    }
                    break;
            }
        } else if (opcao != 0) {
            printf("\n  Opção inválida!\n\n");
        }

    } while (opcao != 0);

    printf("Obrigado por usar a calculadora!\n");
    return 0;
}
