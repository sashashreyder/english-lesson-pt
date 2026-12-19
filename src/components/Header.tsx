import { BookOpen, GraduationCap, Library, Map } from "lucide-react";
import { useLesson } from "../context/LessonContext.tsx";
import type { PageId } from "../types/lesson.ts";

const links: { id: PageId; en: string; pt: string; icon: typeof Map }[] = [
  { id: "lessons", en: "Lessons", pt: "Aulas", icon: Map },
  { id: "grammar", en: "Grammar", pt: "Gramática", icon: GraduationCap },
  { id: "vocabulary", en: "Vocabulary", pt: "Vocabulário", icon: Library },
];

export function Header() {
  const { page, setPage, lesson } = useLesson();

  return (
    <header className="site-header">
      <button type="button" className="brand" onClick={() => setPage("lesson")}>
        <span className="brand__mark" aria-hidden="true">
          ★
        </span>
        <span>
          <strong>English Quest</strong>
          <small>Learn English through stories and adventures.</small>
          <small lang="pt">Aprenda inglês com histórias e aventuras.</small>
        </span>
      </button>
      <nav className="site-nav" aria-label="Main">
        {links.map((link) => {
          const Icon = link.icon;
          const current = page === link.id || (link.id === "lessons" && page === "lesson");
          return (
            <button
              key={link.id}
              type="button"
              className={`site-nav__link${current ? " is-active" : ""}`}
              onClick={() => setPage(link.id)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>
                {link.en}
                <small lang="pt">{link.pt}</small>
              </span>
            </button>
          );
        })}
      </nav>
      <p className="site-header__lesson">
        <BookOpen size={14} aria-hidden="true" />
        {lesson.title}
      </p>
    </header>
  );
}
