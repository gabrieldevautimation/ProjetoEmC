/*
 * ============================================================
 * Vai tomar no C — Módulo 6: Boas Práticas
 * Arquivo: codigo_ruim.c
 * Descrição: Exemplo de código ruim — NÃO faça isso!
 *
 * Compilar: gcc -o ruim codigo_ruim.c
 * ============================================================
 */

/* AVISO: Este código funciona, mas é um exemplo de MÁ prática.
 * Compare com codigo_bom.c para ver a versão refatorada. */

#include<stdio.h>
#include<string.h>
int main(){
int x,i;float s=0;char n[100][50];float v[100];
printf("quantos? ");scanf("%d",&x);
for(i=0;i<x;i++){printf("nome: ");scanf("%s",n[i]);printf("nota: ");scanf("%f",&v[i]);s+=v[i];}
printf("media: %.1f\n",s/x);
for(i=0;i<x;i++)if(v[i]>=s/x)printf("%s passou\n",n[i]);
return 0;}
