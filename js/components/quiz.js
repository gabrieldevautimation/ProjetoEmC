/* ============================================================
 * Vai tomar no C — Quiz Component
 * 
 * Sistema de quiz interativo com:
 * - Perguntas de múltipla escolha
 * - Feedback instantâneo (correto/errado + explicação)
 * - Navegação entre perguntas
 * - Integração com sistema de progresso
 * ============================================================ */

const Quiz = (() => {
    // Estado interno dos quizzes ativos na página
    const activeQuizzes = {};

    /**
     * Gera o HTML de um quiz completo.
     * 
     * @param {Object} options
     * @param {string} options.id - ID único do quiz (ex: 'quiz-module1')
     * @param {string} options.moduleId - ID do módulo (para progresso)
     * @param {string} [options.title='Teste seus conhecimentos']
     * @param {Array} options.questions - Array de perguntas
     * @param {string} options.questions[].question - Texto da pergunta
     * @param {string[]} options.questions[].options - Array de opções
     * @param {number} options.questions[].correct - Índice da resposta correta (0-based)
     * @param {string} options.questions[].explanation - Explicação da resposta
     * @returns {string} HTML do quiz
     */
    function render({ id, moduleId, title = 'Teste seus conhecimentos', questions }) {
        // Armazena as perguntas para uso posterior
        activeQuizzes[id] = {
            moduleId,
            questions,
            currentIndex: 0,
            answers: new Array(questions.length).fill(null),
            answered: new Array(questions.length).fill(false)
        };

        return `
            <div class="quiz" id="${id}">
                <div class="quiz__header">
                    <div class="quiz__header-icon">❓</div>
                    <div class="quiz__header-text">
                        <div class="quiz__header-title">${title}</div>
                        <div class="quiz__header-subtitle">${questions.length} perguntas</div>
                    </div>
                    <div class="quiz__progress" id="${id}-progress">
                        1 / ${questions.length}
                    </div>
                </div>
                <div class="quiz__body" id="${id}-body">
                    ${renderQuestion(id, 0)}
                </div>
                <div class="quiz__footer" id="${id}-footer">
                    <button class="btn btn--ghost btn--sm" 
                            id="${id}-prev" 
                            onclick="Quiz.prevQuestion('${id}')"
                            style="display: none;">
                        ← Anterior
                    </button>
                    <button class="btn btn--primary btn--sm" 
                            id="${id}-next" 
                            onclick="Quiz.nextQuestion('${id}')"
                            style="display: none;">
                        Próxima →
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Renderiza uma pergunta específica.
     * @param {string} quizId
     * @param {number} index - Índice da pergunta
     * @returns {string} HTML
     */
    function renderQuestion(quizId, index) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return '';

        const q = quiz.questions[index];
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const answered = quiz.answered[index];
        const selectedAnswer = quiz.answers[index];

        const optionsHTML = q.options.map((option, i) => {
            let classes = 'quiz__option';
            
            if (answered) {
                if (i === q.correct) {
                    classes += ' quiz__option--correct';
                } else if (i === selectedAnswer && i !== q.correct) {
                    classes += ' quiz__option--wrong';
                }
            } else if (i === selectedAnswer) {
                classes += ' quiz__option--selected';
            }

            const disabled = answered ? 'style="pointer-events: none;"' : '';

            return `
                <div class="${classes}" 
                     onclick="Quiz.selectOption('${quizId}', ${index}, ${i})"
                     ${disabled}>
                    <span class="quiz__option-letter">${letters[i]}</span>
                    <span class="quiz__option-text">${option}</span>
                </div>
            `;
        }).join('');

        let explanationHTML = '';
        if (answered) {
            const isCorrect = selectedAnswer === q.correct;
            explanationHTML = `
                <div class="quiz__explanation quiz__explanation--${isCorrect ? 'correct' : 'wrong'}">
                    <strong>${isCorrect ? '✅ Correto!' : '❌ Incorreto.'}</strong><br>
                    ${q.explanation}
                </div>
            `;
        }

        return `
            <div class="quiz__question">${q.question}</div>
            <div class="quiz__options">
                ${optionsHTML}
            </div>
            ${explanationHTML}
        `;
    }

    /**
     * Seleciona uma opção e confirma a resposta.
     * @param {string} quizId
     * @param {number} questionIndex
     * @param {number} optionIndex
     */
    function selectOption(quizId, questionIndex, optionIndex) {
        const quiz = activeQuizzes[quizId];
        if (!quiz || quiz.answered[questionIndex]) return;

        // Registra a resposta
        quiz.answers[questionIndex] = optionIndex;
        quiz.answered[questionIndex] = true;

        // Re-renderiza a pergunta com feedback
        const body = document.getElementById(`${quizId}-body`);
        if (body) {
            body.innerHTML = renderQuestion(quizId, questionIndex);
        }

        // Mostra botão de próxima pergunta
        updateNavButtons(quizId);

        // Se é a última pergunta, calcula o resultado
        if (quiz.answered.every(a => a === true)) {
            finishQuiz(quizId);
        }
    }

    /**
     * Vai para a próxima pergunta.
     * @param {string} quizId
     */
    function nextQuestion(quizId) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return;

        if (quiz.currentIndex < quiz.questions.length - 1) {
            quiz.currentIndex++;
            renderCurrentQuestion(quizId);
        }
    }

    /**
     * Volta para a pergunta anterior.
     * @param {string} quizId
     */
    function prevQuestion(quizId) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return;

        if (quiz.currentIndex > 0) {
            quiz.currentIndex--;
            renderCurrentQuestion(quizId);
        }
    }

    /**
     * Renderiza a pergunta atual no DOM.
     * @param {string} quizId
     */
    function renderCurrentQuestion(quizId) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return;

        const body = document.getElementById(`${quizId}-body`);
        const progress = document.getElementById(`${quizId}-progress`);

        if (body) {
            body.innerHTML = renderQuestion(quizId, quiz.currentIndex);
        }

        if (progress) {
            progress.textContent = `${quiz.currentIndex + 1} / ${quiz.questions.length}`;
        }

        updateNavButtons(quizId);
    }

    /**
     * Atualiza a visibilidade dos botões prev/next.
     * @param {string} quizId
     */
    function updateNavButtons(quizId) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return;

        const prevBtn = document.getElementById(`${quizId}-prev`);
        const nextBtn = document.getElementById(`${quizId}-next`);

        if (prevBtn) {
            prevBtn.style.display = quiz.currentIndex > 0 ? 'inline-flex' : 'none';
        }

        if (nextBtn) {
            const isAnswered = quiz.answered[quiz.currentIndex];
            const isLast = quiz.currentIndex >= quiz.questions.length - 1;
            nextBtn.style.display = (isAnswered && !isLast) ? 'inline-flex' : 'none';
        }
    }

    /**
     * Finaliza o quiz e salva o resultado.
     * @param {string} quizId
     */
    function finishQuiz(quizId) {
        const quiz = activeQuizzes[quizId];
        if (!quiz) return;

        const correct = quiz.answers.reduce((count, answer, i) => {
            return count + (answer === quiz.questions[i].correct ? 1 : 0);
        }, 0);

        const total = quiz.questions.length;
        const percentage = Math.round((correct / total) * 100);

        // Salva no sistema de progresso
        Progress.saveQuizScore(quiz.moduleId, correct, total);

        // Atualiza sidebar
        if (typeof Sidebar !== 'undefined') {
            Sidebar.updateProgress();
        }

        // Mostra resultado final
        const footer = document.getElementById(`${quizId}-footer`);
        if (footer) {
            const passed = percentage >= 70;
            footer.innerHTML = `
                <div style="width: 100%; text-align: center; padding: var(--space-4);">
                    <div style="font-size: var(--text-2xl); margin-bottom: var(--space-2);">
                        ${passed ? '🎉' : '📖'}
                    </div>
                    <div style="font-size: var(--text-lg); font-weight: 700; color: ${passed ? 'var(--accent-success)' : 'var(--accent-warning)'};">
                        ${correct} de ${total} corretas (${percentage}%)
                    </div>
                    <div style="font-size: var(--text-sm); color: var(--text-tertiary); margin-top: var(--space-2);">
                        ${passed 
                            ? 'Parabéns! Módulo marcado como concluído ✅' 
                            : 'Revise o conteúdo e tente novamente (mín. 70% para concluir)'}
                    </div>
                </div>
            `;
        }
    }

    return {
        render,
        selectOption,
        nextQuestion,
        prevQuestion
    };
})();
