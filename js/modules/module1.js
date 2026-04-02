/* ============================================================
 * Vai tomar no C — Módulo 1: Fundamentos da Programação em C
 * 
 * Conteúdo: Por que C, estrutura de um programa, variáveis,
 *           tipos de dados, operadores, printf e scanf.
 * ============================================================ */

(() => {
    App.registerModule('module1', {
        title: 'Módulo 1 — Fundamentos do C',
        render: () => `
            <!-- Header do Módulo -->
            <div class="module-header animate-fade-in-up">
                <span class="module-header__badge">📘 Módulo 1</span>
                <h1 class="module-header__title">
                    Fundamentos da<br><span class="text-gradient">Programação em C</span>
                </h1>
                <p class="module-header__description">
                    C é a linguagem que construiu o mundo moderno da computação. Do sistema 
                    operacional ao firmware de dispositivos, tudo começa aqui. Neste módulo, 
                    você vai entender a estrutura de um programa C e escrever seus primeiros códigos.
                </p>
                <div class="module-header__meta">
                    <span class="module-header__meta-item">
                        <span class="module-header__meta-icon">⏱️</span> ~45 min
                    </span>
                    <span class="module-header__meta-item">
                        <span class="module-header__meta-icon">📄</span> 4 arquivos .c
                    </span>
                    <span class="module-header__meta-item">
                        <span class="module-header__meta-icon">🎯</span> Nível: Iniciante
                    </span>
                </div>
            </div>

            <!-- O que você vai aprender -->
            ${CodeBlock.learningObjectives([
                'Entender por que C é importante e onde é usado',
                'Conhecer a estrutura básica de um programa em C',
                'Declarar e usar variáveis de diferentes tipos',
                'Utilizar operadores aritméticos, relacionais e lógicos',
                'Ler e exibir dados com <code>printf()</code> e <code>scanf()</code>'
            ])}

            <!-- Seção 1: Por que aprender C? -->
            <section class="module-section">
                <h2 class="module-section__title">Por que aprender C?</h2>
                <div class="content-text">
                    <p>
                        A linguagem C foi criada em <strong>1972 por Dennis Ritchie</strong> nos 
                        laboratórios Bell. Mais de 50 anos depois, ela continua sendo uma das 
                        linguagens mais influentes e utilizadas no mundo.
                    </p>
                    <p>C é usada para construir:</p>
                    <ul>
                        <li><strong>Sistemas operacionais</strong> — Linux, Windows e macOS têm seu kernel escrito em C</li>
                        <li><strong>Compiladores</strong> — Python, PHP, Ruby e outras linguagens são implementadas em C</li>
                        <li><strong>Bancos de dados</strong> — MySQL, PostgreSQL, SQLite</li>
                        <li><strong>Sistemas embarcados</strong> — Arduino, microcontroladores, IoT</li>
                        <li><strong>Jogos e engines</strong> — Unreal Engine tem base em C/C++</li>
                    </ul>
                </div>

                ${CodeBlock.callout({
                    type: 'tip',
                    title: 'Dica importante',
                    text: 'Aprender C ensina como o computador realmente funciona. Conceitos como memória, ponteiros e alocação que você aprende aqui se aplicam a qualquer outra linguagem.'
                })}
            </section>

            <!-- Seção 2: Estrutura de um programa C -->
            <section class="module-section">
                <h2 class="module-section__title">Estrutura de um Programa C</h2>
                <div class="content-text">
                    <p>
                        Todo programa C segue uma estrutura básica. Vamos analisar o famoso 
                        <strong>"Hello World"</strong>, o primeiro programa que todo programador escreve:
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>  /* Inclui a biblioteca padrão de entrada/saída */

/* Função principal: todo programa C começa aqui */
int main() {
    printf("Olá, Mundo!\\n");  /* Exibe texto na tela */
    return 0;                  /* Retorna 0 = sucesso */
}`,
                    filename: 'hello_world.c',
                    output: 'Olá, Mundo!'
                })}

                <div class="content-text">
                    <p>Vamos entender cada parte:</p>
                    <ul>
                        <li><code>#include &lt;stdio.h&gt;</code> — Inclui a biblioteca de entrada/saída (Standard I/O). Sem ela, não podemos usar <code>printf</code></li>
                        <li><code>int main()</code> — A função principal. <strong>Todo programa C começa executando aqui</strong></li>
                        <li><code>printf()</code> — Função que imprime texto na tela</li>
                        <li><code>\\n</code> — Caractere de nova linha (pula para a linha seguinte)</li>
                        <li><code>return 0;</code> — Indica que o programa terminou com sucesso</li>
                    </ul>
                </div>

                ${CodeBlock.callout({
                    type: 'info',
                    title: 'Como compilar',
                    text: 'Para compilar e executar: <code>gcc -o hello hello_world.c && ./hello</code>'
                })}
            </section>

            <!-- Seção 3: Variáveis e Tipos de Dados -->
            <section class="module-section">
                <h2 class="module-section__title">Variáveis e Tipos de Dados</h2>
                <div class="content-text">
                    <p>
                        Variáveis são <strong>espaços na memória</strong> onde guardamos dados. 
                        Em C, toda variável precisa de um <strong>tipo</strong> que define 
                        quanto espaço ela ocupa e que tipo de dado armazena.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    /* Tipos básicos em C */
    int idade = 25;           /* Inteiro: números sem decimal */
    float altura = 1.75f;     /* Float: decimal (precisão simples, ~7 dígitos) */
    double pi = 3.14159265;   /* Double: decimal (precisão dupla, ~15 dígitos) */
    char letra = 'A';         /* Char: um único caractere */

    /* Exibindo os valores */
    printf("Idade:  %d anos\\n", idade);
    printf("Altura: %.2f m\\n", altura);
    printf("Pi:     %.8f\\n", pi);
    printf("Letra:  %c\\n", letra);

    /* Tamanho em bytes de cada tipo */
    printf("\\n--- Tamanho em memória ---\\n");
    printf("int:    %lu bytes\\n", sizeof(int));
    printf("float:  %lu bytes\\n", sizeof(float));
    printf("double: %lu bytes\\n", sizeof(double));
    printf("char:   %lu bytes\\n", sizeof(char));

    return 0;
}`,
                    filename: 'variaveis.c',
                    output: 'Idade:  25 anos\nAltura: 1.75 m\nPi:     3.14159265\nLetra:  A\n\n--- Tamanho em memória ---\nint:    4 bytes\nfloat:  4 bytes\ndouble: 8 bytes\nchar:   1 bytes'
                })}

                <div class="content-text">
                    <p><strong>Tabela de tipos fundamentais:</strong></p>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>Bytes</th>
                            <th>Faixa de valores</th>
                            <th>Formato printf</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><code>char</code></td><td>1</td><td>-128 a 127</td><td><code>%c</code></td></tr>
                        <tr><td><code>int</code></td><td>4</td><td>-2.1 bi a 2.1 bi</td><td><code>%d</code></td></tr>
                        <tr><td><code>float</code></td><td>4</td><td>~7 dígitos decimais</td><td><code>%f</code></td></tr>
                        <tr><td><code>double</code></td><td>8</td><td>~15 dígitos decimais</td><td><code>%lf</code></td></tr>
                        <tr><td><code>long</code></td><td>8</td><td>±9.2 × 10¹⁸</td><td><code>%ld</code></td></tr>
                    </tbody>
                </table>
            </section>

            <!-- Seção 4: Operadores -->
            <section class="module-section">
                <h2 class="module-section__title">Operadores</h2>
                <div class="content-text">
                    <p>
                        C possui diversos tipos de operadores para manipular dados. 
                        Os três principais grupos são: aritméticos, relacionais e lógicos.
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    /* Operadores aritméticos */
    printf("=== Aritméticos ===\\n");
    printf("%d + %d = %d\\n", a, b, a + b);    /* Soma */
    printf("%d - %d = %d\\n", a, b, a - b);    /* Subtração */
    printf("%d * %d = %d\\n", a, b, a * b);    /* Multiplicação */
    printf("%d / %d = %d\\n", a, b, a / b);    /* Divisão inteira */
    printf("%d %% %d = %d\\n", a, b, a % b);   /* Resto (módulo) */

    /* Operadores relacionais (retornam 1 = true, 0 = false) */
    printf("\\n=== Relacionais ===\\n");
    printf("%d == %d ? %d\\n", a, b, a == b);  /* Igualdade */
    printf("%d != %d ? %d\\n", a, b, a != b);  /* Diferença */
    printf("%d > %d  ? %d\\n", a, b, a > b);   /* Maior que */
    printf("%d < %d  ? %d\\n", a, b, a < b);   /* Menor que */

    /* Operadores lógicos */
    printf("\\n=== Lógicos ===\\n");
    printf("(1 && 0) = %d\\n", 1 && 0);  /* AND: ambos true? */
    printf("(1 || 0) = %d\\n", 1 || 0);  /* OR: algum true? */
    printf("(!1)     = %d\\n", !1);       /* NOT: inverte */

    return 0;
}`,
                    filename: 'operadores.c',
                    output: '=== Aritméticos ===\n10 + 3 = 13\n10 - 3 = 7\n10 * 3 = 30\n10 / 3 = 3\n10 % 3 = 1\n\n=== Relacionais ===\n10 == 3 ? 0\n10 != 3 ? 1\n10 > 3  ? 1\n10 < 3  ? 0\n\n=== Lógicos ===\n(1 && 0) = 0\n(1 || 0) = 1\n(!1)     = 0'
                })}

                ${CodeBlock.callout({
                    type: 'warning',
                    title: 'Cuidado com divisão inteira!',
                    text: '<code>10 / 3</code> retorna <code>3</code> (não 3.33). Para resultado decimal, use <code>10.0 / 3</code> ou faça cast: <code>(float)10 / 3</code>'
                })}
            </section>

            <!-- Seção 5: Entrada e Saída -->
            <section class="module-section">
                <h2 class="module-section__title">Entrada e Saída (I/O)</h2>
                <div class="content-text">
                    <p>
                        A comunicação entre o programa e o usuário é feita com 
                        <code>printf()</code> (saída) e <code>scanf()</code> (entrada).
                    </p>
                </div>

                ${CodeBlock.render({
                    code: `#include <stdio.h>

int main() {
    char nome[50];
    int idade;
    float peso;

    /* Lendo dados do usuário */
    printf("Digite seu nome: ");
    scanf("%s", nome);              /* %s lê uma string (sem espaços) */

    printf("Digite sua idade: ");
    scanf("%d", &idade);            /* &idade = endereço da variável */

    printf("Digite seu peso (kg): ");
    scanf("%f", &peso);             /* &peso = endereço do float */

    /* Exibindo os dados formatados */
    printf("\\n╔══════════════════════╗\\n");
    printf("║   CADASTRO COMPLETO  ║\\n");
    printf("╠══════════════════════╣\\n");
    printf("║ Nome:  %-12s  ║\\n", nome);
    printf("║ Idade: %-3d anos      ║\\n", idade);
    printf("║ Peso:  %-6.1f kg     ║\\n", peso);
    printf("╚══════════════════════╝\\n");

    return 0;
}`,
                    filename: 'entrada_saida.c',
                    output: 'Digite seu nome: Gabriel\nDigite sua idade: 22\nDigite seu peso (kg): 75.5\n\n╔══════════════════════╗\n║   CADASTRO COMPLETO  ║\n╠══════════════════════╣\n║ Nome:  Gabriel       ║\n║ Idade: 22  anos      ║\n║ Peso:  75.5   kg     ║\n╚══════════════════════╝'
                })}

                ${CodeBlock.callout({
                    type: 'danger',
                    title: 'Por que usar & no scanf?',
                    text: 'O <code>&</code> (operador de endereço) passa o <strong>endereço de memória</strong> da variável para o <code>scanf</code>, permitindo que ele escreva o valor lido diretamente naquela posição. Exceção: strings (<code>char[]</code>) já são endereços, então não precisam de <code>&</code>.'
                })}
            </section>

            <!-- Arquivos C deste módulo -->
            ${CodeBlock.cFilesSection({
                moduleDir: '01-fundamentos',
                files: [
                    { name: 'hello_world.c', description: 'Primeiro programa' },
                    { name: 'variaveis.c', description: 'Tipos e variáveis' },
                    { name: 'operadores.c', description: 'Operadores em C' },
                    { name: 'entrada_saida.c', description: 'printf e scanf' }
                ]
            })}

            <!-- Quiz -->
            ${Quiz.render({
                id: 'quiz-module1',
                moduleId: 'module1',
                title: 'Quiz — Fundamentos do C',
                questions: [
                    {
                        question: 'Qual dessas é a função que inicia a execução de um programa C?',
                        options: ['start()', 'init()', 'main()', 'run()'],
                        correct: 2,
                        explanation: 'A função <code>main()</code> é o ponto de entrada de todo programa C. O sistema operacional chama esta função quando o programa é executado.'
                    },
                    {
                        question: 'Qual especificador de formato é usado para exibir um float com printf?',
                        options: ['%d', '%s', '%f', '%c'],
                        correct: 2,
                        explanation: '<code>%f</code> é para float/double. <code>%d</code> = int, <code>%s</code> = string, <code>%c</code> = char.'
                    },
                    {
                        question: 'O que acontece com 10 / 3 em C (ambos int)?',
                        options: ['Retorna 3.33', 'Retorna 3', 'Retorna 4', 'Erro de compilação'],
                        correct: 1,
                        explanation: 'Divisão entre inteiros em C resulta em um inteiro (truncado). <code>10 / 3 = 3</code>. Para obter 3.33, use <code>10.0 / 3</code>.'
                    },
                    {
                        question: 'Por que usamos & no scanf para variáveis int?',
                        options: [
                            'É opcional, funciona sem',
                            'Indica que é uma variável especial',
                            'Passa o endereço de memória da variável',
                            'Indica que o valor é positivo'
                        ],
                        correct: 2,
                        explanation: 'O operador <code>&</code> retorna o endereço de memória. O <code>scanf</code> precisa saber <strong>onde</strong> na memória escrever o valor lido, por isso recebe o endereço.'
                    },
                    {
                        question: 'Quantos bytes um int ocupa tipicamente na memória?',
                        options: ['1 byte', '2 bytes', '4 bytes', '8 bytes'],
                        correct: 2,
                        explanation: 'Na maioria dos sistemas modernos (32/64 bits), um <code>int</code> ocupa 4 bytes (32 bits), podendo armazenar valores de -2.147.483.648 a 2.147.483.647.'
                    }
                ]
            })}

            <!-- Navegação -->
            ${CodeBlock.moduleNav({
                prev: null,
                next: { number: 2, title: 'Controle de Fluxo', route: '#/module/2' }
            })}
        `,
        init: () => {
            // Re-highlight após render
            if (typeof Prism !== 'undefined') Prism.highlightAll();
        }
    });
})();
