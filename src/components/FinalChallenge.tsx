import { useMemo, useState } from "react";
import { filterByTurn, useLesson } from "../context/LessonContext.tsx";
import { shuffleWithSeed } from "../lib/shuffle.ts";
import { Bilingual } from "./Bilingual.tsx";

export function FinalChallenge() {
  const { lesson, turnMode, progress, markComplete, resetKind } = useLesson();
  const questions = useMemo(() => filterByTurn(lesson.challenge, turnMode), [lesson.challenge, turnMode]);
  const completed = progress.challenge.completedQuestionIds;
  const firstIncomplete = questions.findIndex((question) => !completed.includes(question.id));
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "incorrect" | "correct">("idle");
  const safeIndex = Math.min(index, Math.max(questions.length - 1, 0));
  const question = questions[safeIndex];
  const options = question ? shuffleWithSeed(question.options, question.id) : [];
  const done = questions.length > 0 && questions.every((item) => completed.includes(item.id));

  function selectOption(optionId: string) {
    if (!question || phase === "correct") return;
    setSelectedId(optionId);
    if (optionId === question.correctOptionId) {
      setPhase("correct");
      markComplete("challenge", question.id);
      window.setTimeout(() => {
        setPhase("idle");
        setSelectedId(null);
        setIndex((current) => Math.min(current + 1, questions.length - 1));
      }, 1100);
    } else {
      setPhase("incorrect");
    }
  }

  return (
    <div className="exercise">
      <Bilingual
        en="Read the clues and guess the character. Who am I?"
        pt="Leia as pistas e descubra o personagem. Quem sou eu?"
      />
      {done && phase !== "correct" ? (
        <div className="complete-card">
          <Bilingual en="Great job! You've completed this scene!" pt="Parabéns! Você concluiu esta cena!" />
          <p>You finished Who am I? / Você terminou Quem sou eu?</p>
        </div>
      ) : question ? (
        <>
          <p className="progress-label">
            Clue set {safeIndex + 1} of {questions.length}
            {question.pastSimple && <span className="pill">Past Simple</span>}
          </p>
          <ul className="clues">
            {question.clues.map((clue) => (
              <li key={clue.en}>
                <Bilingual en={clue.en} pt={clue.pt} />
              </li>
            ))}
          </ul>
          <div className="option-list">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`option${
                  phase === "correct" && option.id === question.correctOptionId ? " is-correct" : ""
                }${phase === "incorrect" && selectedId === option.id ? " is-wrong" : ""}`}
                onClick={() => selectOption(option.id)}
              >
                {option.text}
              </button>
            ))}
          </div>
          {phase === "incorrect" && <p className="feedback feedback--bad">Try again. / Tente de novo.</p>}
          {phase === "correct" && <p className="feedback feedback--ok">Great job! / Muito bem!</p>}
        </>
      ) : (
        <p>No challenge questions for this student.</p>
      )}
      <div className="dots">
        {questions.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            className={`dot${itemIndex === safeIndex ? " is-current" : ""}${
              completed.includes(item.id) ? " is-done" : ""
            }`}
            aria-label={`Challenge ${itemIndex + 1}`}
            onClick={() => {
              setIndex(itemIndex);
              setPhase("idle");
              setSelectedId(null);
            }}
          />
        ))}
      </div>
      {firstIncomplete >= 0 && (
        <p className="progress-label">
          {completed.filter((id) => questions.some((questionItem) => questionItem.id === id)).length}/
          {questions.length} complete
        </p>
      )}
      <button
        type="button"
        className="text-btn"
        onClick={() => {
          resetKind("challenge");
          setIndex(0);
          setPhase("idle");
        }}
      >
        Restart challenge / Reiniciar
      </button>
    </div>
  );
}
