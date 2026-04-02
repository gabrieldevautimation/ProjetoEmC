/*
 * ============================================================
 * Vai tomar no C — Módulo 2: Controle de Fluxo
 * Arquivo: switch_case.c
 * Descrição: switch/case com break e fall-through
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o switch_case switch_case.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    int dia = 3;

    printf("═══ DIAS DA SEMANA ═══\n\n");
    printf("Dia número: %d -> ", dia);

    switch (dia) {
        case 1: printf("Segunda-feira\n"); break;
        case 2: printf("Terça-feira\n");   break;
        case 3: printf("Quarta-feira\n");  break;
        case 4: printf("Quinta-feira\n");  break;
        case 5: printf("Sexta-feira\n");   break;
        case 6:
        case 7:
            /* Fall-through intencional: 6 e 7 fazem a mesma coisa */
            printf("Fim de semana!\n");
            break;
        default:
            printf("Dia inválido!\n");
            break;
    }

    /* Switch com char */
    printf("\n═══ MENU DE OPÇÕES ═══\n\n");
    char opcao = 'B';
    printf("Opção selecionada: %c\n", opcao);

    switch (opcao) {
        case 'A':
        case 'a':
            printf("-> Novo cadastro\n");
            break;
        case 'B':
        case 'b':
            printf("-> Listar registros\n");
            break;
        case 'C':
        case 'c':
            printf("-> Sair do programa\n");
            break;
        default:
            printf("-> Opção desconhecida\n");
            break;
    }

    return 0;
}
