import { Question } from "@/data/mock-questions";

/**
 * Calculates talent scores from raw questionnaire answers.
 *
 * For each talent:
 * 1. Collect all questions belonging to that talent
 * 2. For each question, get the raw answer (1-5 Likert scale)
 * 3. If the question is reversed, transform the answer: (6 - answer)
 * 4. Calculate the average of the (transformed) answers
 * 5. Multiply by 2 to convert to a 1-10 scale
 * 6. Round to 1 decimal place
 *
 * @param answers - Map of questionId to Likert answer (1-5)
 * @param questions - Array of all question definitions
 * @returns Map of talentId to calculated score (1-10)
 */
export function calculateScores(
  answers: Record<string, number>,
  questions: Question[]
): Record<string, number> {
  // Group questions by talentId
  const questionsByTalent: Record<string, Question[]> = {};

  for (const question of questions) {
    if (!questionsByTalent[question.talentId]) {
      questionsByTalent[question.talentId] = [];
    }
    questionsByTalent[question.talentId].push(question);
  }

  const scores: Record<string, number> = {};

  for (const talentId of Object.keys(questionsByTalent)) {
    const talentQuestions = questionsByTalent[talentId];
    const answeredQuestions = talentQuestions.filter(
      (q) => answers[q.id] !== undefined
    );

    if (answeredQuestions.length === 0) {
      continue;
    }

    const total = answeredQuestions.reduce((sum, question) => {
      const rawAnswer = answers[question.id];
      const adjustedAnswer = question.reversed ? 6 - rawAnswer : rawAnswer;
      return sum + adjustedAnswer;
    }, 0);

    const average = total / answeredQuestions.length;
    const score = Math.round(average * 2 * 10) / 10; // multiply by 2, round to 1 decimal

    scores[talentId] = score;
  }

  return scores;
}

/**
 * Merges calculated scores with manual overrides.
 * Manual scores take precedence over calculated scores.
 *
 * @param calculatedScores - Scores derived from answers
 * @param manualScores - Manually overridden scores (optional)
 * @returns Final merged score map
 */
export function mergeScores(
  calculatedScores: Record<string, number>,
  manualScores?: Record<string, number>
): Record<string, number> {
  if (!manualScores) {
    return { ...calculatedScores };
  }

  return {
    ...calculatedScores,
    ...manualScores,
  };
}

/**
 * Returns a textual label for a score value.
 *
 * @param score - Score on a 1-10 scale
 * @returns Human-readable label in Dutch
 */
export function getScoreLabel(score: number): string {
  if (score <= 2) return "Zeer laag";
  if (score <= 4) return "Laag";
  if (score <= 6) return "Gemiddeld";
  if (score <= 8) return "Hoog";
  return "Zeer hoog";
}
