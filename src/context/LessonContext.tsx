import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getDefaultLesson, getLesson, lessons } from "../data/lessons/index.ts";
import { loadLessonProgress, saveLessonProgress } from "../lib/storage.ts";
import { validateLesson } from "../lib/validateLesson.ts";
import type { Lesson, LessonProgress, PageId, QuizProgress, StudentId, TurnMode } from "../types/lesson.ts";

interface LessonContextValue {
  page: PageId;
  setPage: (page: PageId) => void;
  lesson: Lesson;
  lessonId: string;
  setLessonId: (lessonId: string) => void;
  lessons: readonly Lesson[];
  progress: LessonProgress;
  sceneIndex: number;
  setSceneIndex: (index: number) => void;
  turnMode: TurnMode;
  setTurnMode: (mode: TurnMode) => void;
  markComplete: (kind: "story" | "grammar" | "challenge", questionId: string) => void;
  setCurrentIndex: (kind: "story" | "grammar" | "challenge", sceneId: string, index: number) => void;
  resetKind: (kind: "story" | "grammar" | "challenge") => void;
  resetLesson: () => void;
}

const LessonContext = createContext<LessonContextValue | null>(null);

function validIds(lesson: Lesson) {
  return {
    story: new Set(lesson.storyQuestions.map((question) => question.id)),
    grammar: new Set(lesson.grammarQuestions.map((question) => question.id)),
    challenge: new Set(lesson.challenge.map((question) => question.id)),
  };
}

function readPage(): PageId {
  const hash = window.location.hash.replace("#/", "");
  if (hash === "lessons" || hash === "grammar" || hash === "vocabulary") return hash;
  if (hash.startsWith("lesson")) return "lesson";
  return "lesson";
}

export function LessonProvider({ children }: { children: ReactNode }) {
  const [page, setPageState] = useState<PageId>(() => (typeof window === "undefined" ? "lesson" : readPage()));
  const [lessonId, setLessonIdState] = useState(getDefaultLesson().id);
  const lesson = getLesson(lessonId) ?? getDefaultLesson();
  const [progress, setProgress] = useState<LessonProgress>(() =>
    loadLessonProgress(lesson.id, validIds(lesson), lesson.scenes.length),
  );

  useEffect(() => {
    validateLesson(lesson);
  }, [lesson]);

  useEffect(() => {
    saveLessonProgress(lesson.id, progress);
  }, [lesson.id, progress]);

  useEffect(() => {
    function onHash() {
      setPageState(readPage());
    }
    if (!window.location.hash) window.location.hash = `#/lesson/${lessonId}`;
    onHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, [lessonId]);

  const setPage = useCallback((next: PageId) => {
    setPageState(next);
    const hash = next === "lesson" ? `#/lesson/${lessonId}` : `#/${next}`;
    if (window.location.hash !== hash) window.location.hash = hash;
  }, [lessonId]);

  const setLessonId = useCallback((nextId: string) => {
    const nextLesson = getLesson(nextId);
    if (!nextLesson) return;
    setLessonIdState(nextId);
    setProgress(loadLessonProgress(nextLesson.id, validIds(nextLesson), nextLesson.scenes.length));
    setPageState("lesson");
    window.location.hash = `#/lesson/${nextId}`;
  }, []);

  const setSceneIndex = useCallback((index: number) => {
    setProgress((current) => {
      if (index < 0 || index >= lesson.scenes.length) return current;
      return { ...current, activeSceneIndex: index };
    });
  }, [lesson.scenes.length]);

  const setTurnMode = useCallback((mode: TurnMode) => {
    setProgress((current) => ({ ...current, turnMode: mode }));
  }, []);

  const markComplete = useCallback((kind: "story" | "grammar" | "challenge", questionId: string) => {
    setProgress((current) => {
      const bucket = current[kind];
      if (bucket.completedQuestionIds.includes(questionId)) return current;
      return {
        ...current,
        [kind]: {
          ...bucket,
          completedQuestionIds: [...bucket.completedQuestionIds, questionId],
        },
      };
    });
  }, []);

  const setCurrentIndex = useCallback((kind: "story" | "grammar" | "challenge", sceneId: string, index: number) => {
    setProgress((current) => ({
      ...current,
      [kind]: {
        ...current[kind],
        currentByScene: { ...current[kind].currentByScene, [sceneId]: index },
      },
    }));
  }, []);

  const resetKind = useCallback((kind: "story" | "grammar" | "challenge") => {
    setProgress((current) => ({
      ...current,
      [kind]: { completedQuestionIds: [], currentByScene: {} },
    }));
  }, []);

  const resetLesson = useCallback(() => {
    setProgress({
      story: { completedQuestionIds: [], currentByScene: {} },
      grammar: { completedQuestionIds: [], currentByScene: {} },
      challenge: { completedQuestionIds: [], currentByScene: {} },
      activeSceneIndex: 0,
      turnMode: progress.turnMode,
    });
  }, [progress.turnMode]);

  const value = useMemo<LessonContextValue>(
    () => ({
      page,
      setPage,
      lesson,
      lessonId: lesson.id,
      setLessonId,
      lessons,
      progress,
      sceneIndex: progress.activeSceneIndex,
      setSceneIndex,
      turnMode: progress.turnMode,
      setTurnMode,
      markComplete,
      setCurrentIndex,
      resetKind,
      resetLesson,
    }),
    [
      page,
      setPage,
      lesson,
      setLessonId,
      progress,
      setSceneIndex,
      setTurnMode,
      markComplete,
      setCurrentIndex,
      resetKind,
      resetLesson,
    ],
  );

  return <LessonContext.Provider value={value}>{children}</LessonContext.Provider>;
}

export function useLesson(): LessonContextValue {
  const value = useContext(LessonContext);
  if (!value) throw new Error("useLesson must be used within LessonProvider");
  return value;
}

export function filterByTurn<T extends { studentId: StudentId | "all" }>(
  items: readonly T[],
  turnMode: TurnMode,
): T[] {
  if (turnMode === "auto") return [...items];
  return items.filter((item) => item.studentId === "all" || item.studentId === turnMode);
}

export function studentScore(
  questions: readonly { id: string; studentId: StudentId }[],
  completed: readonly string[],
  studentId: StudentId,
): { correct: number; total: number } {
  const owned = questions.filter((question) => question.studentId === studentId);
  return {
    correct: owned.filter((question) => completed.includes(question.id)).length,
    total: owned.length,
  };
}

export function isSceneComplete(questionIds: readonly string[], completed: readonly string[]): boolean {
  return questionIds.length > 0 && questionIds.every((id) => completed.includes(id));
}

export type { QuizProgress };
