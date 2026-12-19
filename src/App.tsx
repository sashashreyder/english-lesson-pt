import { Header } from "./components/Header.tsx";
import { Landscape } from "./components/Landscape.tsx";
import { LessonProvider, useLesson } from "./context/LessonContext.tsx";
import { GrammarPage } from "./pages/GrammarPage.tsx";
import { LessonPage } from "./pages/LessonPage.tsx";
import { LessonsPage } from "./pages/LessonsPage.tsx";
import { VocabularyPage } from "./pages/VocabularyPage.tsx";

function Shell() {
  const { page } = useLesson();
  return (
    <>
      <Landscape />
      <div className="app-shell">
        <Header />
        {page === "lessons" && <LessonsPage />}
        {page === "grammar" && <GrammarPage />}
        {page === "vocabulary" && <VocabularyPage />}
        {page === "lesson" && <LessonPage />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <LessonProvider>
      <Shell />
    </LessonProvider>
  );
}
