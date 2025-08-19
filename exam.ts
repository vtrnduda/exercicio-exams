/**
 * Classe que representa os pesos das questões de um exame
 */
class Weight {
  pontuacao: number[]; // vetor de pontuação

  /**
   * @param pontuacao Array com os pesos de cada questão
   */
  constructor(pontuacao: number[]) {
    this.pontuacao = pontuacao;
  }
}

/**
 * Classe que representa o gabarito oficial de um exame
 */
class Answer {
  nome: string; 
  respostas: string[]; 

  /**
   * @param nome Nome da pessoa (ex: "Professor")
   * @param respostas Array com as respostas corretas
   */
  constructor(nome: string, respostas: string[]) {
    this.nome = nome;
    this.respostas = respostas;
  }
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
export class Exam {
  private weight: Weight;
  private answer: Answer;  
  private answers: StudentExam[];

  /**
   * @param answer Gabarito oficial do exame (tipo Answer)
   * @param weight Pesos das questões (tipo Weight)
   */
  constructor(answer: Answer, weight: Weight) {
    this.answer = answer;
    this.weight = weight;
    this.answers = [];
  }

  /**
   * Adiciona a resposta de um aluno ao exame
   * @param exam Resposta do aluno
   */
  add(exam: StudentExam): void {
    this.answers.push(exam);
  }

  /**
   * Calcula a nota de um aluno específico
   * @param studentAnswers Respostas do aluno
   * @returns Pontuação total do aluno
   */
  private _calculateScore(studentAnswers: Record<string, string>): number {
    let totalScore: number = 0;
    const gabarito = this.answer.respostas; // vetor de respostas
    const pesos = this.weight.pontuacao; // vetor de pontuação
    
    // Mapear corretamente q1->0, q2->1, q3->2, etc.
    for (let i = 0; i < gabarito.length; i++) {
      const questionKey = `q${i + 1}`; // q1, q2, q3...
      if (studentAnswers[questionKey] === gabarito[i]) {
        totalScore += pesos[i] || 0;
      }
    }
    
    return totalScore;
  }

  /**
   * Calcula a média aritmética das notas
   * @returns Média das notas ou 0 se não houver alunos
   */
  avg(): number {
    if (this.answers.length === 0) return 0;
    
    let soma = 0;
    for (let i = 0; i < this.answers.length; i++) {
      soma += this._calculateScore(this.answers[i].values);
    }
    
    return soma / this.answers.length;
  }

  /**
   * Encontra a menor nota
   * @returns Array com a menor nota
   */
  min(): number[] {
    if (this.answers.length === 0) return [];
    
    const scores = this.answers.map(exam => this._calculateScore(exam.values));
    const menorNota = Math.min(...scores);
    return [menorNota];
  }

  /**
   * Encontra a maior nota
   * @returns Array com a maior nota
   */
  max(): number[] {
    if (this.answers.length === 0) return [];
    
    const scores = this.answers.map(exam => this._calculateScore(exam.values));
    const maiorNota = Math.max(...scores);
    return [maiorNota];
  }

  /**
   * Filtra notas menores que um limite
   * @param limite Valor limite para comparação
   * @returns Array com notas menores que o limite
   */
  lt(limite: number): number[] {
    const scores = this.answers.map(exam => this._calculateScore(exam.values));
    return scores.filter(nota => nota < limite);
  }

  /**
   * Filtra notas maiores que um limite
   * @param limite Valor limite para comparação
   * @returns Array com notas maiores que o limite
   */
  gt(limite: number): number[] {
    const scores = this.answers.map(exam => this._calculateScore(exam.values));
    return scores.filter(nota => nota > limite);
  }
}

export { Weight, Answer }; 