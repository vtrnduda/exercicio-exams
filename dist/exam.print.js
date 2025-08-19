import { Exam, Weight, Answer } from './exam.js';
// Exam Tool
// Usar classe Weight com vetor de pontuação
const weight = new Weight([2, 2, 2, 2, 2]);
// Usar classe Answer com nome e vetor de respostas
const answer = new Answer('Professor', ['a', 'b', 'a', 'c', 'd']);
const exam = new Exam(answer, weight);
exam.add({
    student: 'Alice',
    values: { q1: 'a', q2: 'b', q3: 'b', q4: 'b', q5: 'b' },
});
console.log(exam.avg());
console.log(4);
console.log(exam.min());
console.log([4]);
console.log(exam.max());
console.log([4]);
console.log(exam.lt(7));
console.log([4]);
console.log(exam.gt(7));
console.log([]);
exam.add({
    student: 'Bob',
    values: { q1: 'c', q2: 'b', q3: 'a', q4: 'c', q5: 'd' },
});
console.log(exam.avg());
console.log(6);
console.log(exam.min());
console.log([4]);
console.log(exam.max());
console.log([8]);
console.log(exam.lt(7));
console.log([4]);
console.log(exam.gt(7));
console.log([8]);
//# sourceMappingURL=exam.print.js.map