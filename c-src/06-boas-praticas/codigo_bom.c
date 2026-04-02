/*
 * ============================================================
 * Vai tomar no C — Módulo 6: Boas Práticas
 * Arquivo: codigo_bom.c
 * Descrição: Versão refatorada do codigo_ruim.c
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o bom codigo_bom.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>

#define MAX_ALUNOS 100
#define MAX_NOME   50

typedef struct {
    char nome[MAX_NOME];
    float nota;
} Aluno;

/**
 * Calcula a média das notas de um array de alunos.
 */
float calcular_media(const Aluno alunos[], int total) {
    float soma = 0.0f;
    for (int i = 0; i < total; i++) {
        soma += alunos[i].nota;
    }
    return (total > 0) ? soma / total : 0.0f;
}

/**
 * Exibe os alunos aprovados (nota >= média).
 */
void exibir_aprovados(const Aluno alunos[], int total, float media) {
    printf("\n  Aprovados (nota >= %.1f):\n", media);
    printf("  ─────────────────────────\n");

    int aprovados = 0;
    for (int i = 0; i < total; i++) {
        if (alunos[i].nota >= media) {
            printf("    ✅ %-15s %.1f\n", alunos[i].nome, alunos[i].nota);
            aprovados++;
        }
    }

    printf("\n  %d de %d aprovados.\n", aprovados, total);
}

int main() {
    Aluno alunos[MAX_ALUNOS];
    int total_alunos;

    printf("═══ SISTEMA DE NOTAS ═══\n\n");
    printf("Quantos alunos? ");
    scanf("%d", &total_alunos);

    /* Validação de entrada */
    if (total_alunos <= 0 || total_alunos > MAX_ALUNOS) {
        printf("Erro: número inválido (1-%d).\n", MAX_ALUNOS);
        return 1;
    }

    /* Leitura dos dados */
    for (int i = 0; i < total_alunos; i++) {
        printf("\nAluno %d:\n", i + 1);
        printf("  Nome: ");
        scanf("%s", alunos[i].nome);
        printf("  Nota: ");
        scanf("%f", &alunos[i].nota);
    }

    /* Processamento e saída */
    float media = calcular_media(alunos, total_alunos);
    printf("\n  Média da turma: %.1f\n", media);
    exibir_aprovados(alunos, total_alunos, media);

    return 0;
}
