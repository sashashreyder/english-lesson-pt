import { students } from "../data/students.ts";
import { useLesson } from "../context/LessonContext.tsx";
import type { TurnMode } from "../types/lesson.ts";

export function TurnControls() {
  const { turnMode, setTurnMode } = useLesson();

  return (
    <div className="turn-controls">
      <p className="turn-controls__label">
        Who is playing?
        <span lang="pt">Quem está jogando?</span>
      </p>
      <div className="turn-controls__row" role="group" aria-label="Student turn mode">
        <button
          type="button"
          className={`chip${turnMode === "auto" ? " is-active" : ""}`}
          onClick={() => setTurnMode("auto")}
        >
          Automatic rotation
          <small lang="pt">Rodízio automático</small>
        </button>
        {students.map((student) => (
          <button
            key={student.id}
            type="button"
            className={`chip chip--${student.id}${turnMode === student.id ? " is-active" : ""}`}
            onClick={() => setTurnMode(student.id as TurnMode)}
          >
            {student.name}
            <small lang="pt">{student.levelLabel.pt}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
