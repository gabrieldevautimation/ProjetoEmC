/*
 * ============================================================
 * Vai tomar no C — Módulo 1: Fundamentos
 * Arquivo: hello_world.c
 * Descrição: Seu primeiro programa em C
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o hello_world hello_world.c
 * Executar: ./hello_world
 * ============================================================
 */

#include <stdio.h>  /* Biblioteca padrão de entrada/saída */

/*
 * Função principal — ponto de entrada do programa.
 * Todo programa C começa executando esta função.
 */
int main() {
    /* printf() exibe texto no terminal */
    printf("╔═══════════════════════════════════╗\n");
    printf("║   Olá, Mundo!                     ║\n");
    printf("║   Bem-vindo ao Vai tomar no C! ║\n");
    printf("╚═══════════════════════════════════╝\n");

    printf("\nEste é o seu primeiro programa em C.\n");
    printf("A partir daqui, a jornada começa!\n");

    /*
     * return 0 indica ao sistema operacional que o programa
     * terminou com sucesso (sem erros).
     */
    return 0;
}
