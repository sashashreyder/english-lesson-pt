import { Collapsible } from "../components/Collapsible.tsx";
import { FinalChallenge } from "../components/FinalChallenge.tsx";
import { GrammarReview } from "../components/GrammarReview.tsx";
import { Homework } from "../components/Homework.tsx";
import { VocabularySection } from "../components/VocabularySection.tsx";
import { WatchPractice } from "../components/WatchPractice.tsx";
import { useLesson } from "../context/LessonContext.tsx";
import { Bilingual } from "../components/Bilingual.tsx";

export function LessonPage() {
  const { lesson, resetLesson } = useLesson();

  return (
    <main className="page-stack">
      <section className="quest-panel hero-panel">
        <p className="eyebrow">Lesson 1</p>
        <h1>{lesson.title}</h1>
        <p lang="pt">{lesson.titlePt}</p>
        <p>{lesson.source}</p>
        <p lang="pt">{lesson.sourcePt}</p>
        <ul className="focus-list">
          {lesson.grammarFocus.map((item) => (
            <li key={item.en}>{item.en}</li>
          ))}
        </ul>
        <Bilingual
          en="Take turns on the same laptop. Follow the student name on each question."
          pt="Usem o mesmo laptop em turnos. Sigam o nome do aluno em cada pergunta."
        />
        <button type="button" className="text-btn" onClick={resetLesson}>
          Reset all lesson progress / Reiniciar progresso da aula
        </button>
      </section>
      <Collapsible id="grammar-review" title="1. Grammar Review" titlePt="Revisão de gramática">
        <GrammarReview />
      </Collapsible>
      <Collapsible id="watch-practice" title="2. Watch & Practice" titlePt="Assistir e praticar">
        <WatchPractice />
      </Collapsible>
      <Collapsible id="vocabulary" title="3. Vocabulary" titlePt="Vocabulário" defaultOpen={false}>
        <VocabularySection />
      </Collapsible>
      <Collapsible id="final-challenge" title="4. Final Challenge" titlePt="Desafio final" defaultOpen={false}>
        <FinalChallenge />
      </Collapsible>
      <Collapsible id="homework" title="5. Homework" titlePt="Lição de casa" defaultOpen={false}>
        <Homework />
      </Collapsible>
    </main>
  );
}
