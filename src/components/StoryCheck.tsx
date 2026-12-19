import { Sparkles } from "lucide-react";
import { getStudent } from "../data/students.ts";
import { useLesson } from "../context/LessonContext.tsx";
import { useSceneQuiz } from "../hooks/useSceneQuiz.ts";
import { shuffleWithSeed } from "../lib/shuffle.ts";
import { Bilingual } from "./Bilingual.tsx";
import { ScoreBoard } from "./ScoreBoard.tsx";

export function StoryCheck() {
  const { lesson, resetKind } = useLesson();
  const quiz = useSceneQuiz("story", lesson.storyQuestions);
  const question = quiz.question;
  const options = question ? shuffleWithSeed(question.options, question.id) : [];
  const student = question ? getStudent(question.studentId) : null;

  return (
    <div className="exercise">
      <div className="exercise__head">
        <div>
          <h3>Story Check</h3>
          <p lang="pt">Compreensão da história</p>
        </div>
        <ScoreBoard kind="story" />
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
          <Bilingual en={question.prompt.en} pt={question.prompt.pt} className="prompt" />
          <div className="option-list">
            {options.map((option) => {
              const chosen = quiz.selectedId === option.id;
              const correct = quiz.phase === "correct" && option.id === question.correctOptionId;
              const wrong = quiz.phase === "incorrect" && chosen;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`option${correct ? " is-correct" : ""}${wrong ? " is-wrong" : ""}`}
                  onClick={() => quiz.selectOption(option.id)}
                >
                  {option.text}
                </button>
              );
            })}
          </div>
          {quiz.phase === "correct" && <p className="feedback feedback--ok">Great job! / Muito bem!</p>}
          {quiz.phase === "incorrect" && (
            <p className="feedback feedback--bad">Try again. / Tente de novo.</p>
          )}
        </>
      ) : (
        <p>No questions for this student in this scene.</p>
      )}
      <div className="dots" aria-label="Story question progress">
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
      <button type="button" className="text-btn" onClick={() => resetKind("story")}>
        Restart Story Check / Reiniciar
      </button>
    </div>
  );
}
