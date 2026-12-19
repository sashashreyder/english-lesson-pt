import { GrammarReview } from "../components/GrammarReview.tsx";
import { Bilingual } from "../components/Bilingual.tsx";

export function GrammarPage() {
  return (
    <main className="page-stack">
      <section className="quest-panel">
        <Bilingual en="Grammar" pt="Gramática" as="h1" />
        <GrammarReview />
      </section>
    </main>
  );
}
