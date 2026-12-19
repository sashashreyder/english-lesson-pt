import type { QuizOption } from "../types/lesson.ts";

const OPTION_IDS = ["a", "b", "c", "d"] as const;

export function makeOptions(texts: readonly string[], correct: string, label: string): {
  options: QuizOption[];
  correctOptionId: string;
} {
  if (texts.length < 2 || texts.length > OPTION_IDS.length) {
    throw new Error(`Invalid option count for ${label}`);
  }
  const unique = new Set(texts);
  if (unique.size !== texts.length) {
    throw new Error(`Duplicate options for ${label}`);
  }
  const options = texts.map((text, index) => {
    const id = OPTION_IDS[index];
    if (!id) throw new Error(`Missing option id for ${label}`);
    return { id, text };
  });
  const match = options.find((option) => option.text === correct);
  if (!match) throw new Error(`Correct answer "${correct}" missing for ${label}`);
  const correctCount = options.filter((option) => option.text === correct).length;
  if (correctCount !== 1) throw new Error(`Expected one correct answer for ${label}`);
  return { options, correctOptionId: match.id };
}
