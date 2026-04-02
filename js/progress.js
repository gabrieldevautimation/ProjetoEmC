/* ============================================================
 * Vai tomar no C — Sistema de Progresso
 * 
 * Gerencia o progresso do aluno usando localStorage.
 * Tracked: módulos visitados, quizzes completados, progresso geral.
 * ============================================================ */

const Progress = (() => {
    const STORAGE_KEY = 'Vai tomar no C_progress';
    const TOTAL_MODULES = 8;

    // Estado padrão
    const defaultState = {
        visited: {},      // { 'module1': true, 'module2': true }
        quizScores: {},   // { 'module1': { correct: 3, total: 5 } }
        completed: {},    // { 'module1': true }
        lastVisited: null,
        firstVisit: new Date().toISOString()
    };

    /**
     * Carrega o estado do localStorage ou cria um novo.
     * @returns {Object} Estado atual do progresso
     */
    function load() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return { ...defaultState, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Erro ao carregar progresso:', e);
        }
        return { ...defaultState };
    }

    /**
     * Salva o estado no localStorage.
     * @param {Object} state - Estado a ser salvo
     */
    function save(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Erro ao salvar progresso:', e);
        }
    }

    /**
     * Marca um módulo como visitado.
     * @param {string} moduleId - Ex: 'module1', 'module2'
     */
    function markVisited(moduleId) {
        const state = load();
        state.visited[moduleId] = true;
        state.lastVisited = moduleId;
        save(state);
    }

    /**
     * Registra o resultado de um quiz.
     * @param {string} moduleId - Ex: 'module1'
     * @param {number} correct - Número de respostas corretas
     * @param {number} total - Número total de perguntas
     */
    function saveQuizScore(moduleId, correct, total) {
        const state = load();
        state.quizScores[moduleId] = { correct, total };
        
        // Se acertou 70% ou mais, marca o módulo como completo
        if (correct / total >= 0.7) {
            state.completed[moduleId] = true;
        }
        save(state);
    }

    /**
     * Marca um módulo como completo manualmente.
     * @param {string} moduleId - Ex: 'module1'
     */
    function markCompleted(moduleId) {
        const state = load();
        state.completed[moduleId] = true;
        save(state);
    }

    /**
     * Verifica se um módulo foi visitado.
     * @param {string} moduleId
     * @returns {boolean}
     */
    function isVisited(moduleId) {
        return load().visited[moduleId] === true;
    }

    /**
     * Verifica se um módulo foi completado.
     * @param {string} moduleId 
     * @returns {boolean}
     */
    function isCompleted(moduleId) {
        return load().completed[moduleId] === true;
    }

    /**
     * Retorna o score do quiz de um módulo.
     * @param {string} moduleId 
     * @returns {{ correct: number, total: number } | null}
     */
    function getQuizScore(moduleId) {
        return load().quizScores[moduleId] || null;
    }

    /**
     * Calcula o progresso geral (porcentagem).
     * @returns {number} 0-100
     */
    function getOverallProgress() {
        const state = load();
        const completedCount = Object.keys(state.completed).length;
        return Math.round((completedCount / TOTAL_MODULES) * 100);
    }

    /**
     * Retorna o status de um módulo para exibição no sidebar.
     * @param {string} moduleId 
     * @returns {'complete' | 'in-progress' | 'locked'}
     */
    function getModuleStatus(moduleId) {
        const state = load();
        if (state.completed[moduleId]) return 'complete';
        if (state.visited[moduleId]) return 'in-progress';
        return 'locked';
    }

    /**
     * Reseta todo o progresso.
     */
    function reset() {
        localStorage.removeItem(STORAGE_KEY);
    }

    /**
     * Retorna o estado completo (para debug).
     * @returns {Object}
     */
    function getState() {
        return load();
    }

    // API pública
    return {
        markVisited,
        markCompleted,
        saveQuizScore,
        isVisited,
        isCompleted,
        getQuizScore,
        getOverallProgress,
        getModuleStatus,
        reset,
        getState,
        TOTAL_MODULES
    };
})();
