import { ChevronDown, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useLesson } from "../context/LessonContext.tsx";
import type { GrammarTopic } from "../types/lesson.ts";
import { Bilingual } from "./Bilingual.tsx";

export function GrammarHelp({ topic }: { topic?: GrammarTopic }) {
  const { lesson } = useLesson();
  const [open, setOpen] = useState(false);
  const cards = topic ? lesson.grammarReview.filter((card) => card.id === topic) : lesson.grammarReview;

  return (
    <div className={`help-box${open ? " is-open" : ""}`}>
      <button type="button" className="help-box__toggle" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <Lightbulb size={18} aria-hidden="true" />
        <span>
          <strong>Need a little help?</strong>
          Tap here to see grammar tips.
          <small lang="pt">Precisa de ajuda? Clique aqui para ver as dicas de gramática.</small>
        </span>
        <ChevronDown className={`section-toggle__icon${open ? " is-open" : ""}`} size={20} aria-hidden="true" />
      </button>
      {open && (
        <div className="help-box__body">
          {cards.map((card) => (
            <div key={card.id}>
              <h4>{card.title}</h4>
              {card.notes.slice(0, 3).map((note) => (
                <Bilingual key={note.en} en={note.en} pt={note.pt} />
              ))}
              {card.structures.slice(0, 2).map((structure) => (
                <p key={structure.label.en}>
                  {structure.examples[0]?.en}
                  <span lang="pt">{structure.examples[0]?.pt}</span>
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
