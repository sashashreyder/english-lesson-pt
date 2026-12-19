import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { getStudent } from "../data/students.ts";
import { useLesson } from "../context/LessonContext.tsx";
import { useSceneQuiz } from "../hooks/useSceneQuiz.ts";
import { shuffleWithSeed } from "../lib/shuffle.ts";
import { Bilingual } from "./Bilingual.tsx";
import { GrammarHelp } from "./GrammarHelp.tsx";
import { ScoreBoard } from "./ScoreBoard.tsx";

export function GrammarCheck() {
  const { lesson, resetKind } = useLesson();
  const quiz = useSceneQuiz("grammar", lesson.grammarQuestions);
  const question = quiz.question;
  const options = question ? shuffleWithSeed(question.options, question.id) : [];
  const student = question ? getStudent(question.studentId) : null;
  const [open, setOpen] = useState(false);
  const selected = question?.options.find((option) => option.id === quiz.selectedId);

  useEffect(() => {
    setOpen(false);
  }, [question?.id]);

  return (
    <div className="exercise">
      <div className="exercise__head">
        <div>
          <h3>Grammar Check</h3>
          <p lang="pt">Prática de gramática</p>
        </div>
        <ScoreBoard kind="grammar" />
      </div>
      {quiz.sceneDone ? (
        <div className="complete-card">
          <Sparkles aria-hidden="true" />
          <Bilingual en="Great job! You've completed this scene!" pt="Parabéns! Você concluiu esta cena!" />
          <div className="complete-card__actions">
            <button type="button" className="btn" onClick={quiz.review}>
              Review questions
            </button>
            {!quiz.isLastScene && (
              <button type="button" className="btn btn--primary" onClick={quiz.nextScene}>
                Next scene
              </button>
            )}
          </div>
        </div>
      ) : question && student ? (
        <>
          <div className={`turn-banner turn-banner--${student.id}`}>
            <strong>{student.name}'s turn</strong>
            <span lang="pt">Vez de {student.name}</span>
          </div>
          <p className="progress-label">
            Question {quiz.questionIndex + 1} of {quiz.visible.length}
            <span lang="pt">
              Pergunta {quiz.questionIndex + 1} de {quiz.visible.length}
            </span>
          </p>
          <p className="gap-sentence">
            {question.before && <span>{question.before} </span>}
            <button
              type="button"
              className={`blank${quiz.phase === "correct" ? " is-correct" : ""}${
                quiz.phase === "incorrect" ? " is-wrong" : ""
              }`}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {selected?.text ?? "choose"}
            </button>
            {question.after && <span> {question.after}</span>}
          </p>
          <p className="gap-pt" lang="pt">
            {question.translationPt}
          </p>
          {open && (
            <div className="inline-options" role="listbox" aria-label="Grammar options">
              {options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`option${
                    quiz.phase === "correct" && option.id === question.correctOptionId ? " is-correct" : ""
                  }${quiz.phase === "incorrect" && quiz.selectedId === option.id ? " is-wrong" : ""}`}
                  onClick={() => {
                    quiz.selectOption(option.id);
                    setOpen(false);
                  }}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
          {quiz.phase === "correct" && <p className="feedback feedback--ok">Great job! / Muito bem!</p>}
          {quiz.phase === "incorrect" && (
            <p className="feedback feedback--bad">Try again. / Tente de novo.</p>
          )}
          <GrammarHelp topic={question.topic} />
        </>
      ) : (
        <p>No questions for this student in this scene.</p>
      )}
      <div className="dots" aria-label="Grammar question progress">
        {quiz.visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`dot${index === quiz.questionIndex ? " is-current" : ""}${
              quiz.completed.includes(item.id) ? " is-done" : ""
            }`}
            onClick={() => quiz.goToQuestion(index)}
            aria-label={`Question ${index + 1}`}
          />
        ))}
      </div>
      <button type="button" className="text-btn" onClick={() => resetKind("grammar")}>
        Restart Grammar Check / Reiniciar
      </button>
    </div>
  );
}
