import type { StudentId, StudentProfile } from "../types/lesson.ts";

export const students: readonly StudentProfile[] = [
  {
    id: "davi",
    name: "Davi",
    level: "beginner",
    levelLabel: { en: "Beginner", pt: "Iniciante" },
    focus: {
      en: "Verb to be and Present Simple",
      pt: "Verbo to be e Present Simple",
    },
  },
  {
    id: "levi",
    name: "Levi",
    level: "beginner",
    levelLabel: { en: "Beginner", pt: "Iniciante" },
    focus: {
      en: "Verb to be and Present Simple",
      pt: "Verbo to be e Present Simple",
    },
  },
  {
    id: "adriel",
    name: "Adriel",
    level: "advanced",
    levelLabel: { en: "More advanced", pt: "Mais avançado" },
    focus: {
      en: "Past Simple",
      pt: "Past Simple",
    },
  },
];

export const studentOrder: readonly StudentId[] = ["davi", "levi", "adriel"];

export function getStudent(id: StudentId): StudentProfile {
  const student = students.find((item) => item.id === id);
  if (!student) throw new Error(`Unknown student: ${id}`);
  return student;
}
