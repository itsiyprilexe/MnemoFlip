import type { StudyContent } from './types/models';

// Typed answers may vary in spacing, capitalization and keyboard composition.
const normalize = (text: string) =>
  text.trim().replace(/\s+/g, ' ').normalize('NFC').toLowerCase();

export function hasValidChoices(choices: string[], answer: string) {
  const labels = choices.map(normalize);
  return labels.length >= 2
    && !labels.includes('')
    && new Set(labels).size === labels.length
    && choices.includes(answer);
}

export function getQuizIssue(questions: StudyContent[]) {
  if (!questions.length) return 'This quiz has no questions yet. Add questions before starting.';
  for (const [index, question] of questions.entries()) {
    if (!question.question.trim() || !question.answer.trim()) {
      return `Question ${index + 1} needs both a prompt and an answer.`;
    }
    if (question.type === 'multipleChoice' && !hasValidChoices(question.choices, question.answer)) {
      return `Question ${index + 1} needs distinct choices and one correct selection.`;
    }
  }
  return '';
}

export function isCorrectAnswer(question: Pick<StudyContent, 'type' | 'answer'>, response: string) {
  if (!response.trim()) return false;
  return question.type === 'multipleChoice'
    ? response === question.answer
    : normalize(response) === normalize(question.answer);
}
