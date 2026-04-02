/*
 * ============================================================
 * Vai tomar no C — Módulo 8: Engenharia de Software
 * Arquivo: cliente_servidor.c
 * Descrição: Conceito de comunicação cliente-servidor (simulado)
 *
 * Este arquivo demonstra o CONCEITO de requisição/resposta
 * sem usar sockets reais (para simplificar em Windows).
 *
 * Compilar: gcc -Wall -Wextra -std=c11 -o cs cliente_servidor.c
 * ============================================================
 */

#include <stdio.h>
#include <string.h>
#include <stdlib.h>

/* Simula uma "requisição" HTTP */
typedef struct {
    char metodo[10];    /* GET, POST, PUT, DELETE */
    char rota[50];      /* /api/alunos, /api/alunos/1 */
    char corpo[200];    /* Dados enviados (JSON simulado) */
} Requisicao;

/* Simula uma "resposta" HTTP */
typedef struct {
    int status_code;    /* 200, 201, 404, etc. */
    char mensagem[200]; /* Corpo da resposta */
} Resposta;

/* Simulação de um "servidor" processando requisições */
Resposta processar_requisicao(Requisicao req) {
    Resposta resp;

    printf("  [SERVIDOR] Recebeu: %s %s\n", req.metodo, req.rota);

    if (strcmp(req.metodo, "GET") == 0 && strcmp(req.rota, "/api/alunos") == 0) {
        resp.status_code = 200;
        strcpy(resp.mensagem, "[{\"id\":1,\"nome\":\"Gabriel\"},{\"id\":2,\"nome\":\"Maria\"}]");

    } else if (strcmp(req.metodo, "POST") == 0 && strcmp(req.rota, "/api/alunos") == 0) {
        resp.status_code = 201;
        strcpy(resp.mensagem, "{\"id\":3,\"nome\":\"Novo Aluno\",\"status\":\"criado\"}");

    } else if (strcmp(req.metodo, "DELETE") == 0) {
        resp.status_code = 200;
        strcpy(resp.mensagem, "{\"status\":\"deletado\"}");

    } else {
        resp.status_code = 404;
        strcpy(resp.mensagem, "{\"erro\":\"Rota não encontrada\"}");
    }

    printf("  [SERVIDOR] Resposta: %d\n", resp.status_code);
    return resp;
}

/* Simulação de um "cliente" fazendo requisições */
void fazer_requisicao(const char *metodo, const char *rota, const char *corpo) {
    Requisicao req;
    strcpy(req.metodo, metodo);
    strcpy(req.rota, rota);
    strcpy(req.corpo, corpo ? corpo : "");

    printf("\n  [CLIENTE] Enviando: %s %s\n", metodo, rota);

    Resposta resp = processar_requisicao(req);

    const char *status_texto;
    switch (resp.status_code) {
        case 200: status_texto = "OK"; break;
        case 201: status_texto = "Created"; break;
        case 404: status_texto = "Not Found"; break;
        default:  status_texto = "Unknown";
    }

    printf("  [CLIENTE] Recebeu: %d %s\n", resp.status_code, status_texto);
    printf("  [CLIENTE] Dados: %s\n", resp.mensagem);
}

int main() {
    printf("═══ SIMULAÇÃO CLIENTE-SERVIDOR ═══\n");
    printf("(Conceito de API REST em C)\n");

    /* GET: buscar todos os alunos */
    fazer_requisicao("GET", "/api/alunos", NULL);

    /* POST: criar novo aluno */
    fazer_requisicao("POST", "/api/alunos", "{\"nome\":\"Carlos\"}");

    /* DELETE: deletar aluno */
    fazer_requisicao("DELETE", "/api/alunos/1", NULL);

    /* GET: rota inexistente */
    fazer_requisicao("GET", "/api/naoexiste", NULL);

    printf("\n─────────────────────────────\n");
    printf("Em um servidor real, usaríamos sockets (TCP)\n");
    printf("e um protocolo HTTP real. Mas o CONCEITO é o mesmo:\n");
    printf("  Cliente → Requisição → Servidor → Resposta → Cliente\n");

    return 0;
}
