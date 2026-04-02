/*
 * ============================================================
 * Vai tomar no C — Módulo 3: Estruturas de Dados
 * Arquivo: structs.c
 * Descrição: Structs, typedef e structs aninhados
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o structs structs.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>

/* Definindo struct com typedef para sintaxe limpa */
typedef struct {
    int dia;
    int mes;
    int ano;
} Data;

typedef struct {
    char nome[50];
    int idade;
    float nota;
    char curso[30];
    Data nascimento;  /* Struct aninhado */
} Aluno;

/* Função que recebe struct por valor (cópia) */
void exibir_aluno(Aluno a) {
    printf("┌──────────────────────────────┐\n");
    printf("│ Nome:       %-16s │\n", a.nome);
    printf("│ Idade:      %-3d anos          │\n", a.idade);
    printf("│ Nota:       %-5.1f             │\n", a.nota);
    printf("│ Curso:      %-16s │\n", a.curso);
    printf("│ Nascimento: %02d/%02d/%04d       │\n",
           a.nascimento.dia, a.nascimento.mes, a.nascimento.ano);
    printf("└──────────────────────────────┘\n");
}

int main() {
    /* Inicialização inline */
    Aluno aluno1 = {
        "Gabriel", 22, 9.5, "Eng. Software",
        {15, 6, 2003}
    };

    /* Preenchendo campo a campo */
    Aluno aluno2;
    strcpy(aluno2.nome, "Maria");
    aluno2.idade = 20;
    aluno2.nota = 8.7;
    strcpy(aluno2.curso, "Ciência Comp.");
    aluno2.nascimento.dia = 22;
    aluno2.nascimento.mes = 3;
    aluno2.nascimento.ano = 2005;

    /* Exibindo */
    printf("═══ CADASTRO DE ALUNOS ═══\n\n");
    exibir_aluno(aluno1);
    printf("\n");
    exibir_aluno(aluno2);

    /* sizeof do struct */
    printf("\nTamanho do struct Aluno: %lu bytes\n", sizeof(Aluno));

    return 0;
}
