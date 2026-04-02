/*
 * ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados
 * Arquivo: strings.c
 * Descrição: Manipulação de strings e funções de string.h
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o strings strings.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>

int main() {
    char saudacao[] = "Olá, Mundo!";
    char nome[50] = "Vai tomar no C";

    printf("═══ STRINGS EM C ═══\n\n");
    printf("Saudação: %s\n", saudacao);
    printf("Nome:     %s\n", nome);

    /* ─── Funções de string.h ─── */
    printf("\n═══ FUNÇÕES DE STRING.H ═══\n\n");

    /* strlen: comprimento */
    printf("strlen(\"%s\") = %lu\n", nome, strlen(nome));

    /* strcpy: cópia */
    char copia[50];
    strcpy(copia, nome);
    printf("strcpy -> copia = \"%s\"\n", copia);

    /* strcmp: comparação (0 = iguais) */
    printf("strcmp(\"%s\", \"%s\") = %d (0 = iguais)\n",
           nome, copia, strcmp(nome, copia));
    printf("strcmp(\"abc\", \"xyz\") = %d (negativo = abc < xyz)\n",
           strcmp("abc", "xyz"));

    /* strcat: concatenação */
    char completo[100] = "Bem-vindo ao ";
    strcat(completo, nome);
    strcat(completo, "!");
    printf("strcat -> \"%s\"\n", completo);

    /* strchr: busca de caractere */
    char *pos = strchr(nome, 'F');
    if (pos != NULL) {
        printf("strchr('F') -> posição %ld\n", pos - nome);
    }

    /* strstr: busca de substring */
    char *sub = strstr(nome, "Forge");
    if (sub != NULL) {
        printf("strstr(\"Forge\") -> \"%s\"\n", sub);
    }

    /* ─── String como array de char ─── */
    printf("\n═══ STRING É ARRAY DE CHAR ═══\n\n");
    char palavra[] = "HELLO";
    printf("Caracteres: ");
    for (int i = 0; i < (int)strlen(palavra); i++) {
        printf("'%c' ", palavra[i]);
    }
    printf("'\\0'\n");  /* O terminador nulo */
    printf("O último char é '\\0' (ASCII %d)\n", palavra[strlen(palavra)]);

    return 0;
}
