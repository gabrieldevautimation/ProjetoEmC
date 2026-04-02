# ============================================================
# Vai tomar no C — Módulo 5: Modularização
# Makefile para o projeto Calculadora Modular
#
# Uso:
#   make          → Compila tudo
#   make clean    → Remove arquivos compilados
#   make run      → Compila e executa
# ============================================================

CC = gcc
CFLAGS = -Wall -Wextra -std=c11
TARGET = calculadora
SRCS = main.c operacoes.c utils.c
OBJS = $(SRCS:.c=.o)

# Regra principal
$(TARGET): $(OBJS)
	$(CC) $(CFLAGS) -o $(TARGET) $(OBJS)
	@echo "✅ Compilado com sucesso: ./$(TARGET)"

# Compilação de cada .c em .o
%.o: %.c
	$(CC) $(CFLAGS) -c $< -o $@

# Dependências de headers
main.o: main.c operacoes.h utils.h
operacoes.o: operacoes.c operacoes.h
utils.o: utils.c utils.h

# Limpa arquivos compilados
clean:
	rm -f $(OBJS) $(TARGET)
	@echo "🧹 Limpo!"

# Compila e executa
run: $(TARGET)
	./$(TARGET)

.PHONY: clean run
