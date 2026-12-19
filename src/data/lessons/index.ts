import type { Lesson } from "../../types/lesson.ts";
import { christmasAdventure } from "./christmasAdventure.ts";

export const lessons: readonly Lesson[] = [christmasAdventure];

export const defaultLessonId = christmasAdventure.id;

export function getLesson(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getDefaultLesson(): Lesson {
  return christmasAdventure;
}
