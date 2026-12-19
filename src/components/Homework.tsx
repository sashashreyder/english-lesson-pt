import { useLesson } from "../context/LessonContext.tsx";
import { Bilingual } from "./Bilingual.tsx";

export function Homework() {
  const { lesson } = useLesson();

  return (
    <div className="homework">
      <Bilingual
        en="Complete these tasks at home before the next lesson."
        pt="Façam estas tarefas em casa antes da próxima aula."
      />
      {lesson.homework.map((block) => (
        <article key={block.audience.en} className="homework-card">
          <h3>{block.audience.en}</h3>
          <p lang="pt">{block.audience.pt}</p>
          <ol>
            {block.steps.map((step) => (
              <li key={step.en}>
                <Bilingual en={step.en} pt={step.pt} />
              </li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  );
}
