import { useEffect, useMemo, useState } from "react";
import { filterByTurn, isSceneComplete, useLesson } from "../context/LessonContext.tsx";
import type { StudentId } from "../types/lesson.ts";

const ADVANCE_MS = 1100;

interface SceneQuestion {
  id: string;
  studentId: StudentId;
  sceneId: string;
  correctOptionId: string;
}

export function useSceneQuiz<T extends SceneQuestion>(kind: "story" | "grammar", questions: readonly T[]) {
  const { lesson, sceneIndex, turnMode, progress, markComplete, setCurrentIndex, setSceneIndex } = useLesson();
  const scene = lesson.scenes[sceneIndex] ?? lesson.scenes[0];
  const completed = progress[kind].completedQuestionIds;
  const visible = useMemo(() => {
    if (!scene) return [];
    return filterByTurn(
      questions.filter((question) => question.sceneId === scene.id),
      turnMode,
    );
  }, [questions, scene, turnMode]);

  const progressKey = scene ? `${scene.id}:${turnMode}` : "";
  const storedIndex = progressKey ? (progress[kind].currentByScene[progressKey] ?? 0) : 0;
  const firstIncomplete = visible.findIndex((question) => !completed.includes(question.id));
  const safeIndex = Math.min(Math.max(storedIndex, 0), Math.max(visible.length - 1, 0));

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "incorrect" | "correct">("idle");
  const [reviewing, setReviewing] = useState(false);

  const questionIndex =
    !reviewing &&
    phase !== "correct" &&
    visible[safeIndex] &&
    completed.includes(visible[safeIndex].id) &&
    firstIncomplete >= 0
      ? firstIncomplete
      : safeIndex;
  const question = visible[questionIndex];
  const sceneDone = isSceneComplete(
    visible.map((item) => item.id),
    completed,
  );

  useEffect(() => {
    setSelectedId(null);
    setPhase("idle");
    setReviewing(false);
  }, [scene?.id, turnMode, kind]);

  useEffect(() => {
    if (phase !== "correct" || !question) return;
    const timeoutId = window.setTimeout(() => {
      const nextIncomplete = visible.findIndex(
        (item, index) => index > questionIndex && !completed.includes(item.id) && item.id !== question.id,
      );
      const fallback = visible.findIndex((item) => !completed.includes(item.id) && item.id !== question.id);
      if (nextIncomplete >= 0 && scene) {
        setCurrentIndex(kind, `${scene.id}:${turnMode}`, nextIncomplete);
      } else if (fallback >= 0 && scene) {
        setCurrentIndex(kind, `${scene.id}:${turnMode}`, fallback);
      }
      setSelectedId(null);
      setPhase("idle");
    }, ADVANCE_MS);
    return () => window.clearTimeout(timeoutId);
  }, [phase, question, questionIndex, visible, completed, scene, kind, setCurrentIndex]);

  function selectOption(optionId: string) {
    if (!question || phase === "correct") return;
    if (completed.includes(question.id) && !reviewing) return;
    setSelectedId(optionId);
    if (optionId === question.correctOptionId) {
      setPhase("correct");
      markComplete(kind, question.id);
    } else {
      setPhase("incorrect");
    }
  }

  function goToQuestion(index: number) {
    if (!scene || index < 0 || index >= visible.length) return;
    setCurrentIndex(kind, `${scene.id}:${turnMode}`, index);
    setSelectedId(null);
    setPhase("idle");
    setReviewing(true);
  }

  return {
    scene,
    visible,
    question,
    questionIndex,
    completed,
    sceneDone: sceneDone && !reviewing && phase !== "correct",
    selectedId,
    phase,
    selectOption,
    goToQuestion,
    review: () => {
      setReviewing(true);
      if (scene) setCurrentIndex(kind, `${scene.id}:${turnMode}`, 0);
    },
    nextScene: () => {
      if (sceneIndex < lesson.scenes.length - 1) setSceneIndex(sceneIndex + 1);
    },
    isLastScene: sceneIndex >= lesson.scenes.length - 1,
  };
}
