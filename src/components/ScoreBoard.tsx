import { students } from "../data/students.ts";
import { studentScore, useLesson } from "../context/LessonContext.tsx";

export function ScoreBoard({ kind }: { kind: "story" | "grammar" }) {
  const { lesson, progress } = useLesson();
  const questions = kind === "story" ? lesson.storyQuestions : lesson.grammarQuestions;
  const completed = progress[kind].completedQuestionIds;

  return (
    <ul className="scoreboard">
      {students.map((student) => {
        const score = studentScore(questions, completed, student.id);
        return (
          <li key={student.id} className={`scoreboard__item scoreboard__item--${student.id}`}>
            <strong>{student.name}</strong>
            <span>
              {score.correct}/{score.total}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
