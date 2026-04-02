# ============================================================
# Vai tomar no C — Makefile Mestre
#
# Compila todos os exemplos C do projeto.
#
# Uso:
#   make all        → Compila tudo
#   make modulo1    → Compila apenas o módulo 1
#   make clean      → Remove executáveis
# ============================================================

CC = gcc
CFLAGS = -Wall -Wextra -std=c11

# ─── Módulo 1: Fundamentos ───
modulo1:
	$(CC) $(CFLAGS) -o 01-fundamentos/hello_world   01-fundamentos/hello_world.c
	$(CC) $(CFLAGS) -o 01-fundamentos/variaveis      01-fundamentos/variaveis.c
	$(CC) $(CFLAGS) -o 01-fundamentos/operadores     01-fundamentos/operadores.c
	$(CC) $(CFLAGS) -o 01-fundamentos/entrada_saida  01-fundamentos/entrada_saida.c
	@echo "✅ Módulo 1 compilado!"

# ─── Módulo 2: Controle de Fluxo ───
modulo2:
	$(CC) $(CFLAGS) -o 02-controle-fluxo/condicional_if        02-controle-fluxo/condicional_if.c
	$(CC) $(CFLAGS) -o 02-controle-fluxo/switch_case           02-controle-fluxo/switch_case.c
	$(CC) $(CFLAGS) -o 02-controle-fluxo/loop_for              02-controle-fluxo/loop_for.c
	$(CC) $(CFLAGS) -o 02-controle-fluxo/loop_while            02-controle-fluxo/loop_while.c
	$(CC) $(CFLAGS) -o 02-controle-fluxo/exercicio_calculadora 02-controle-fluxo/exercicio_calculadora.c
	@echo "✅ Módulo 2 compilado!"

# ─── Módulo 3: Estruturas de Dados ───
modulo3:
	$(CC) $(CFLAGS) -o 03-estruturas-dados/arrays          03-estruturas-dados/arrays.c
	$(CC) $(CFLAGS) -o 03-estruturas-dados/strings         03-estruturas-dados/strings.c
	$(CC) $(CFLAGS) -o 03-estruturas-dados/structs         03-estruturas-dados/structs.c
	$(CC) $(CFLAGS) -o 03-estruturas-dados/array_structs   03-estruturas-dados/array_structs.c
	$(CC) $(CFLAGS) -o 03-estruturas-dados/exercicio_agenda 03-estruturas-dados/exercicio_agenda.c
	@echo "✅ Módulo 3 compilado!"

# ─── Módulo 4: Ponteiros ───
modulo4:
	$(CC) $(CFLAGS) -o 04-ponteiros/ponteiros_basico   04-ponteiros/ponteiros_basico.c
	$(CC) $(CFLAGS) -o 04-ponteiros/aritmetica_ptr     04-ponteiros/aritmetica_ptr.c
	$(CC) $(CFLAGS) -o 04-ponteiros/malloc_free        04-ponteiros/malloc_free.c
	$(CC) $(CFLAGS) -o 04-ponteiros/ponteiros_funcoes  04-ponteiros/ponteiros_funcoes.c
	$(CC) $(CFLAGS) -o 04-ponteiros/exercicio_lista    04-ponteiros/exercicio_lista.c
	@echo "✅ Módulo 4 compilado!"

# ─── Módulo 5: Modularização ───
modulo5:
	cd 05-modularizacao/calculadora && $(CC) $(CFLAGS) -o calculadora main.c operacoes.c utils.c
	@echo "✅ Módulo 5 compilado!"

# ─── Módulo 6: Boas Práticas ───
modulo6:
	$(CC) -o 06-boas-praticas/codigo_ruim     06-boas-praticas/codigo_ruim.c
	$(CC) $(CFLAGS) -o 06-boas-praticas/codigo_bom     06-boas-praticas/codigo_bom.c
	$(CC) $(CFLAGS) -g -o 06-boas-praticas/debug_exemplo 06-boas-praticas/debug_exemplo.c
	$(CC) $(CFLAGS) -g -o 06-boas-praticas/valgrind_demo 06-boas-praticas/valgrind_demo.c
	@echo "✅ Módulo 6 compilado!"

# ─── Módulo 7: Intermediário ───
modulo7:
	$(CC) $(CFLAGS) -o 07-intermediario/bubble_sort     07-intermediario/bubble_sort.c
	$(CC) $(CFLAGS) -o 07-intermediario/selection_sort   07-intermediario/selection_sort.c
	$(CC) $(CFLAGS) -o 07-intermediario/busca_binaria    07-intermediario/busca_binaria.c
	$(CC) $(CFLAGS) -o 07-intermediario/recursao         07-intermediario/recursao.c
	$(CC) $(CFLAGS) -o 07-intermediario/lista_encadeada  07-intermediario/lista_encadeada.c
	@echo "✅ Módulo 7 compilado!"

# ─── Módulo 8: Engenharia ───
modulo8:
	$(CC) $(CFLAGS) -o 08-engenharia/crud_arquivo      08-engenharia/crud_arquivo.c
	$(CC) $(CFLAGS) -o 08-engenharia/crud_terminal     08-engenharia/crud_terminal.c
	$(CC) $(CFLAGS) -o 08-engenharia/cliente_servidor  08-engenharia/cliente_servidor.c
	@echo "✅ Módulo 8 compilado!"

# ─── Compila tudo ───
all: modulo1 modulo2 modulo3 modulo4 modulo5 modulo6 modulo7 modulo8
	@echo ""
	@echo "🎉 TODOS OS MÓDULOS COMPILADOS COM SUCESSO!"

# ─── Limpa executáveis ───
clean:
	find . -type f -executable -not -name "*.c" -not -name "*.h" -not -name "Makefile" -delete 2>/dev/null || true
	@echo "🧹 Limpo!"

.PHONY: all modulo1 modulo2 modulo3 modulo4 modulo5 modulo6 modulo7 modulo8 clean
