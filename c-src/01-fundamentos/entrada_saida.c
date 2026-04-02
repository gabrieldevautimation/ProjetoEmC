/*
 * ============================================================
 * Vai tomar no C — Módulo 1: Fundamentos
 * Arquivo: entrada_saida.c
 * Descrição: printf (saída formatada) e scanf (entrada de dados)
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o entrada_saida entrada_saida.c
 * ============================================================
 */

#include <stdio.h>

int main() {
    /* ─── printf: Saída Formatada ─── */
    printf("═══ FORMATAÇÃO COM PRINTF ═══\n\n");

    int idade = 22;
    float peso = 75.5f;
    char grade = 'A';
    char nome[] = "Gabriel";

    /* Especificadores de formato */
    printf("String:  %s\n", nome);          /* %s = string */
    printf("Inteiro: %d\n", idade);         /* %d = int */
    printf("Float:   %f\n", peso);          /* %f = float (6 decimais padrão) */
    printf("Float:   %.1f\n", peso);        /* %.1f = 1 casa decimal */
    printf("Char:    %c\n", grade);         /* %c = caractere */
    printf("Endereço: %p\n", (void*)&idade); /* %p = ponteiro/endereço */

    /* Formatação avançada: largura e alinhamento */
    printf("\n═══ ALINHAMENTO ═══\n\n");
    printf("|%10s|  (alinhado à direita, 10 chars)\n", nome);
    printf("|%-10s|  (alinhado à esquerda, 10 chars)\n", nome);
    printf("|%05d|       (inteiro com zeros à esquerda)\n", idade);

    /* ─── scanf: Entrada de Dados ─── */
    printf("\n═══ LEITURA COM SCANF ═══\n\n");

    char nome_lido[50];
    int idade_lida;
    float peso_lido;

    printf("Simulando leitura de dados...\n");
    /* Em modo interativo, o scanf esperaria input do teclado.
     * Aqui mostramos a sintaxe e explicamos o & (endereço). */

    /*
     * scanf("%s", nome_lido);     -> %s lê string (SEM &, pois array já é endereço)
     * scanf("%d", &idade_lida);   -> %d lê int    (COM & para passar endereço)
     * scanf("%f", &peso_lido);    -> %f lê float  (COM & para passar endereço)
     */

    /* Exemplo com valores fixos para demonstração */
    sscanf("Gabriel", "%s", nome_lido);     /* sscanf lê de uma string */
    sscanf("22", "%d", &idade_lida);
    sscanf("75.5", "%f", &peso_lido);

    printf("\nDados lidos:\n");
    printf("  Nome:  %s\n", nome_lido);
    printf("  Idade: %d\n", idade_lida);
    printf("  Peso:  %.1f\n", peso_lido);

    /* ─── Caracteres especiais ─── */
    printf("\n═══ CARACTERES ESPECIAIS ═══\n\n");
    printf("Nova linha:    \\n  -> faz pular linha\n");
    printf("Tabulação:     \\t  ->\tassim\n");
    printf("Barra invertida: \\\\ -> assim: \\\n");
    printf("Aspas duplas:  \\\"  -> assim: \"\n");
    printf("Porcentagem:   %%%%  -> assim: %%\n");

    return 0;
}
