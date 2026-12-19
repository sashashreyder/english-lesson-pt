import { ChevronDown, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useLesson } from "../context/LessonContext.tsx";
import { useSpeech } from "../hooks/useSpeech.ts";
import { Bilingual } from "./Bilingual.tsx";

export function VocabularySection() {
  const { lesson } = useLesson();
  const { speak, slowMode, setSlowMode, available, message } = useSpeech();
  const [query, setQuery] = useState("");
  const [sceneFilter, setSceneFilter] = useState<number | "all">("all");
  const [tableOpen, setTableOpen] = useState(true);
  const [flashcards, setFlashcards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return lesson.vocabulary.filter((entry) => {
      const matchesScene = sceneFilter === "all" || entry.sceneNumbers.includes(sceneFilter);
      const matchesQuery =
        !normalized ||
        entry.english.toLowerCase().includes(normalized) ||
        entry.portuguese.toLowerCase().includes(normalized);
      return matchesScene && matchesQuery;
    });
  }, [lesson.vocabulary, query, sceneFilter]);

  const card = filtered[cardIndex] ?? filtered[0];

  return (
    <div className="vocab">
      <Bilingual
        en="Search, listen and practise the Christmas vocabulary."
        pt="Pesquise, escute e pratique o vocabulário de Natal."
      />
      <div className="vocab-toolbar">
        <label>
          Search in English or Portuguese
          <input
            type="search"
            value={query}
            placeholder="food, presente, happy..."
            onChange={(event) => {
              setQuery(event.target.value);
              setCardIndex(0);
              setRevealed(false);
            }}
          />
        </label>
        <label>
          Scene
          <select
            value={sceneFilter}
            onChange={(event) => {
              const value = event.target.value;
              setSceneFilter(value === "all" ? "all" : Number(value));
              setCardIndex(0);
              setRevealed(false);
            }}
          >
            <option value="all">All scenes</option>
            {lesson.scenes.map((scene) => (
              <option key={scene.id} value={scene.number}>
                Scene {scene.number}
              </option>
            ))}
          </select>
        </label>
        <label className="toggle">
          <input type="checkbox" checked={slowMode} onChange={(event) => setSlowMode(event.target.checked)} />
          Slower pronunciation
          <span lang="pt">Pronúncia mais lenta</span>
        </label>
        <button type="button" className="btn" onClick={() => setFlashcards((value) => !value)}>
          {flashcards ? "Show table" : "Flashcard mode"}
        </button>
      </div>
      {!available && (
        <p className="feedback">Speech is unavailable. You can still read the IPA. / A fala não está disponível.</p>
      )}
      {message && <p className="feedback">{message}</p>}

      {flashcards && card ? (
        <div className="flashcard">
          <p className="flashcard__word">{card.english}</p>
          <p className="flashcard__ipa">{card.ipa}</p>
          <div className="flashcard__audio">
            <button type="button" className="icon-btn" onClick={() => speak(card.english, "normal")} aria-label="Play">
              <Volume2 size={20} />
            </button>
            <button type="button" className="btn" onClick={() => speak(card.english, "slow")}>
              Slow
            </button>
          </div>
          {revealed ? (
            <p className="flashcard__pt" lang="pt">
              {card.portuguese}
            </p>
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => setRevealed(true)}>
              Reveal Portuguese
            </button>
          )}
          <div className="complete-card__actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCardIndex((index) => (index - 1 + filtered.length) % filtered.length);
                setRevealed(false);
              }}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCardIndex((index) => (index + 1) % filtered.length);
                setRevealed(false);
              }}
            >
              Next
            </button>
          </div>
        </div>
      ) : (
        <>
          <button type="button" className="section-toggle" onClick={() => setTableOpen((value) => !value)}>
            <span>
              Full vocabulary table
              <small lang="pt">Tabela completa de vocabulário</small>
            </span>
            <ChevronDown className={`section-toggle__icon${tableOpen ? " is-open" : ""}`} size={20} />
          </button>
          {tableOpen && (
            <div className="table-wrap">
              <table className="vocab-table">
                <thead>
                  <tr>
                    <th>English</th>
                    <th>IPA pronunciation</th>
                    <th>Português</th>
                    <th>Audio</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.english}</td>
                      <td>{entry.ipa}</td>
                      <td lang="pt">{entry.portuguese}</td>
                      <td>
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label={`Pronounce ${entry.english}`}
                          onClick={() => speak(entry.english)}
                        >
                          <Volume2 size={18} />
                        </button>
                        <button type="button" className="mini-btn" onClick={() => speak(entry.english, "slow")}>
                          Slow
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <p>No words match that search.</p>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
