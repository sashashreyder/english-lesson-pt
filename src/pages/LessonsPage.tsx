import { useLesson } from "../context/LessonContext.tsx";
import { Bilingual } from "../components/Bilingual.tsx";

export function LessonsPage() {
  const { lessons, lessonId, setLessonId } = useLesson();

  return (
    <main className="page-stack">
      <section className="quest-panel">
        <Bilingual en="Choose a lesson" pt="Escolha uma aula" as="h1" />
        <p>New adventures can be added here later.</p>
        <p lang="pt">Novas aventuras podem ser adicionadas aqui depois.</p>
        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              className={`lesson-card${lesson.id === lessonId ? " is-active" : ""}`}
              onClick={() => setLessonId(lesson.id)}
            >
              <strong>{lesson.title}</strong>
              <span lang="pt">{lesson.titlePt}</span>
              <small>{lesson.source}</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
