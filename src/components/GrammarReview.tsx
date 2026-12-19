import { useLesson } from "../context/LessonContext.tsx";
import { Bilingual } from "./Bilingual.tsx";

export function GrammarReview() {
  const { lesson } = useLesson();

  return (
    <div className="grammar-grid">
      {lesson.grammarReview.map((card) => (
        <article key={card.id} className={`grammar-card grammar-card--${card.id}`}>
          <header>
            <h3>{card.title}</h3>
            <p lang="pt">{card.titlePt}</p>
            {card.audience && <span className="pill">{card.audience}</span>}
          </header>
          <Bilingual en={card.explanation.en} pt={card.explanation.pt} />
          {card.structures.map((structure) => (
            <div key={structure.label.en} className="grammar-block">
              <h4>
                {structure.label.en}
                <small lang="pt">{structure.label.pt}</small>
              </h4>
              <ul>
                {structure.examples.map((example) => (
                  <li key={example.en}>
                    <strong>{example.en}</strong>
                    <span lang="pt">{example.pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {card.table && (
            <table className="ref-table">
              <caption>
                {card.table.caption.en}
                <span lang="pt">{card.table.caption.pt}</span>
              </caption>
              <thead>
                <tr>
                  {card.table.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {card.table.rows.map((row) => (
                  <tr key={row.join("-")}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <ul className="grammar-notes">
            {card.notes.map((note) => (
              <li key={note.en}>
                <Bilingual en={note.en} pt={note.pt} />
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
