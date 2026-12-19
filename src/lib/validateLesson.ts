import type { Lesson } from "../types/lesson.ts";

function assertOneCorrect(label: string, options: readonly { id: string }[], correctOptionId: string): void {
  const matches = options.filter((option) => option.id === correctOptionId);
  if (matches.length !== 1) {
    throw new Error(`${label} must have exactly one correct answer`);
  }
}

export function validateLesson(lesson: Lesson): void {
  if (lesson.scenes.length === 0) {
    throw new Error(`${lesson.id} needs at least one scene`);
  }

  for (const scene of lesson.scenes) {
    const story = lesson.storyQuestions.filter((question) => question.sceneId === scene.id);
    const grammar = lesson.grammarQuestions.filter((question) => question.sceneId === scene.id);
    if (story.length === 0) throw new Error(`${scene.id} needs story questions`);
    if (grammar.length === 0) throw new Error(`${scene.id} needs grammar questions`);
  }

  for (const question of lesson.storyQuestions) {
    assertOneCorrect(question.id, question.options, question.correctOptionId);
  }
  for (const question of lesson.grammarQuestions) {
    assertOneCorrect(question.id, question.options, question.correctOptionId);
  }
  for (const question of lesson.challenge) {
    assertOneCorrect(question.id, question.options, question.correctOptionId);
  }

  const englishWords = lesson.vocabulary.map((entry) => entry.english.toLowerCase());
  if (new Set(englishWords).size !== englishWords.length) {
    throw new Error(`${lesson.id} vocabulary contains duplicates`);
  }
}
