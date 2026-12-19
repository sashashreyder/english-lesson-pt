import type { LessonProgress, QuizProgress, TurnMode } from "../types/lesson.ts";

const PREFIX = "english-quest.v1";

export function emptyQuizProgress(): QuizProgress {
  return { completedQuestionIds: [], currentByScene: {} };
}

export function emptyLessonProgress(): LessonProgress {
  return {
    story: emptyQuizProgress(),
    grammar: emptyQuizProgress(),
    challenge: emptyQuizProgress(),
    activeSceneIndex: 0,
    turnMode: "auto",
  };
}

function storageKey(lessonId: string): string {
  return `${PREFIX}.${lessonId}`;
}

function isTurnMode(value: unknown): value is TurnMode {
  return value === "auto" || value === "davi" || value === "levi" || value === "adriel";
}

function readQuiz(value: unknown, validIds: ReadonlySet<string>): QuizProgress {
  const empty = emptyQuizProgress();
  if (!value || typeof value !== "object") return empty;
  const raw = value as Partial<QuizProgress>;
  const completedQuestionIds = Array.isArray(raw.completedQuestionIds)
    ? [...new Set(raw.completedQuestionIds.filter((id): id is string => typeof id === "string" && validIds.has(id)))]
    : [];
  const currentByScene: Record<string, number> = {};
  if (raw.currentByScene && typeof raw.currentByScene === "object") {
    for (const [sceneId, index] of Object.entries(raw.currentByScene)) {
      if (typeof index === "number" && Number.isFinite(index) && index >= 0) {
        currentByScene[sceneId] = Math.floor(index);
      }
    }
  }
  return { completedQuestionIds, currentByScene };
}

export function loadLessonProgress(
  lessonId: string,
  valid: { story: ReadonlySet<string>; grammar: ReadonlySet<string>; challenge: ReadonlySet<string> },
  sceneCount: number,
): LessonProgress {
  const fallback = emptyLessonProgress();
  try {
    const raw = localStorage.getItem(storageKey(lessonId));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<LessonProgress>;
    const activeSceneIndex =
      typeof parsed.activeSceneIndex === "number" &&
      parsed.activeSceneIndex >= 0 &&
      parsed.activeSceneIndex < sceneCount
        ? Math.floor(parsed.activeSceneIndex)
        : 0;
    return {
      story: readQuiz(parsed.story, valid.story),
      grammar: readQuiz(parsed.grammar, valid.grammar),
      challenge: readQuiz(parsed.challenge, valid.challenge),
      activeSceneIndex,
      turnMode: isTurnMode(parsed.turnMode) ? parsed.turnMode : "auto",
    };
  } catch {
    return fallback;
  }
}

export function saveLessonProgress(lessonId: string, progress: LessonProgress): void {
  try {
    localStorage.setItem(storageKey(lessonId), JSON.stringify(progress));
  } catch {
    // Progress still works for this visit if storage is blocked.
  }
}
