/**
 * Classe que representa os pesos das questões de um exame
 */
declare class Weight {
    pontuacao: number[];
    /**
     * @param pontuacao Array com os pesos de cada questão
     */
    constructor(pontuacao: number[]);
}
/**
 * Classe que representa o gabarito oficial de um exame
 */
declare class Answer {
    nome: string;
    respostas: string[];
    /**
     * @param nome Nome da pessoa (ex: "Professor")
     * @param respostas Array com as respostas corretas
     */
    constructor(nome: string, respostas: string[]);
}
/**
 * Interface que representa a resposta de um aluno
 */
interface StudentExam {
    student: string;
    values: Record<string, string>;
}
/**
 * Classe principal que representa um exame de uma disciplina
 */
export declare class Exam {
    private weight;
    private answer;
    private answers;
    /**
     * @param answer Gabarito oficial do exame (tipo Answer)
     * @param weight Pesos das questões (tipo Weight)
     */
    constructor(answer: Answer, weight: Weight);
    /**
     * Adiciona a resposta de um aluno ao exame
     * @param exam Resposta do aluno
     */
    add(exam: StudentExam): void;
    /**
     * Calcula a nota de um aluno específico
     * @param studentAnswers Respostas do aluno
     * @returns Pontuação total do aluno
     */
    private _calculateScore;
    /**
     * Calcula a média aritmética das notas
     * @returns Média das notas ou 0 se não houver alunos
     */
    avg(): number;
    /**
     * Encontra a menor nota
     * @returns Array com a menor nota
     */
    min(): number[];
    /**
     * Encontra a maior nota
     * @returns Array com a maior nota
     */
    max(): number[];
    /**
     * Filtra notas menores que um limite
     * @param limite Valor limite para comparação
     * @returns Array com notas menores que o limite
     */
    lt(limite: number): number[];
    /**
     * Filtra notas maiores que um limite
     * @param limite Valor limite para comparação
     * @returns Array com notas maiores que o limite
     */
    gt(limite: number): number[];
}
export { Weight, Answer };
