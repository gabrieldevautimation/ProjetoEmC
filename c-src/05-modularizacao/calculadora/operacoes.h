/*
 * ============================================================
 * Vai tomar no C — Módulo 5: Modularização
 * Arquivo: calculadora/operacoes.h
 * Descrição: Header com protótipos das operações matemáticas
 * ============================================================
 */

#ifndef OPERACOES_H
#define OPERACOES_H

/* Protótipos das funções de cálculo */
float somar(float a, float b);
float subtrair(float a, float b);
float multiplicar(float a, float b);
float dividir(float a, float b, int *erro);

#endif /* OPERACOES_H */
