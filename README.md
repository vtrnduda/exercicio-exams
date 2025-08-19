# Exercício Exams

Sistema de avaliações desenvolvido em TypeScript para calcular notas de provas baseadas em pesos e gabaritos.

## 🎯 Funcionalidades

O exercício avalia questões que possuem pesos específicos e calcula automaticamente as notas dos alunos comparando suas respostas com o gabarito.

### Exemplo de Uso
```
Questões | Peso | Gabarito
---------|------|----------
1        | 2    | a
2        | 2    | b  
3        | 2    | a
4        | 2    | c
5        | 2    | d
```

**Aluno que respondeu: a, b, b, b, b**
- Questão 1: ✓ (a) = 2 pontos
- Questão 2: ✓ (b) = 2 pontos  
- Questão 3: ✗ (b ≠ a) = 0 pontos
- Questão 4: ✗ (b ≠ c) = 0 pontos
- Questão 5: ✗ (b ≠ d) = 0 pontos
- **Total: 4.0 pontos**

## 🏗️ Estrutura do Projeto

```
exercicio-exams/
├── exam.ts             # Classes principais (Exam, Weight, Answer)
├── exam.test.ts        # Testes unitários
├── exam.print.ts       # Exemplo de uso
├── dist/               # Arquivos JavaScript compilados
├── package.json        # Dependências e scripts
├── tsconfig.json       # Configuração TypeScript
└── README.md          # Este arquivo
```

## 🔧 Classes e Interfaces

### Classes TypeScript

**Classe Weight**
```typescript
class Weight {
  pontuacao: number[]; // vetor de pontuação
  constructor(pontuacao: number[]);
}
```

**Classe Answer**
```typescript
class Answer {
  nome: string;        // nome da pessoa (Professor)
  respostas: string[]; // vetor de respostas corretas
  constructor(nome: string, respostas: string[]);
}
```

**Classe Exam** (Principal)
```typescript
class Exam {
  private weight: Weight;    // pesos das questões
  private answer: Answer;    // gabarito oficial
  private answers: StudentExam[]; // respostas dos alunos
}
```

### Métodos Disponíveis

| Método | Descrição | Retorno |
|--------|-----------|---------|
| `constructor(answer, weight)` | Inicializa com gabarito e pesos | `void` |
| `add(exam)` | Adiciona prova de um aluno | `void` |
| `avg()` | Calcula média das notas | `number` |
| `min()` | Retorna menor nota | `number[]` |
| `max()` | Retorna maior nota | `number[]` |
| `lt(limite)` | Notas menores que limite | `number[]` |
| `gt(limite)` | Notas maiores que limite | `number[]` |

## 🚀 Como Executar

### 1. Instalação
```bash
npm install
```

### 2. Scripts Disponíveis

| Script | Comando | Descrição |
|--------|---------|-----------|
| **Build** | `npm run build` | Compila TypeScript para JavaScript |
| **Desenvolvimento** | `npm run dev` | Executa exemplo TypeScript diretamente |
| **Testes** | `npm run test` | Executa testes unitários |
| **Produção** | `npm start` | Executa JavaScript compilado |

### 3. Exemplos de Execução

#### Executar Exemplo
```bash
npm run dev
```

#### Executar Testes
```bash
npm run test
```

#### Compilar e Executar
```bash
npm run build
npm start
```

## 📊 Resultados Esperados

### Cenário de Teste
- **Alice**: a, b, b, b, b → **4 pontos**
- **Bob**: c, b, a, c, d → **8 pontos**

### Estatísticas
- **Média**: 6.0
- **Mínima**: [4]
- **Máxima**: [8]
- **Notas < 7**: [4]
- **Notas > 7**: [8]

## ✅ Requisitos Atendidos

- ✅ Classe `Exam` representa exame de uma disciplina
- ✅ Atributo privado `weight` do tipo objeto `Weight`
- ✅ Atributo privado `answer` do tipo objeto `Answer`
- ✅ Atributo privado `answers` representa respostas dos alunos
- ✅ Classe `Weight` com atributo `pontuacao` (vetor de pontuação)
- ✅ Classe `Answer` com `nome` e `respostas` (vetor de respostas)
