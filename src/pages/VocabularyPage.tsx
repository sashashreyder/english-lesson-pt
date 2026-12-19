import { VocabularySection } from "../components/VocabularySection.tsx";
import { Bilingual } from "../components/Bilingual.tsx";

export function VocabularyPage() {
  return (
    <main className="page-stack">
      <section className="quest-panel">
        <Bilingual en="Vocabulary" pt="Vocabulário" as="h1" />
        <VocabularySection />
      </section>
    </main>
  );
}
