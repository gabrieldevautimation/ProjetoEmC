/*
 * ============================================================
 * Vai tomar no C — Módulo 5: Modularização
 * Arquivo: calculadora/operacoes.c
 * Descrição: Implementação das operações matemáticas
 * ============================================================
 */

#include "operacoes.h"

float somar(float a, float b) {
    return a + b;
}

float subtrair(float a, float b) {
    return a - b;
}

float multiplicar(float a, float b) {
    return a * b;
}

float dividir(float a, float b, int *erro) {
    if (b == 0.0f) {
        *erro = 1;
        return 0.0f;
    }
    *erro = 0;
    return a / b;
}
