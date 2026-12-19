import type { Lesson } from "../../types/lesson.ts";
import { christmasChallenge } from "./christmas/challenge.ts";
import { christmasGrammarQuestions } from "./christmas/grammarCheck.ts";
import { christmasGrammarReview } from "./christmas/grammarReview.ts";
import { christmasHomework } from "./christmas/homework.ts";
import { christmasScenes } from "./christmas/scenes.ts";
import { christmasStoryQuestions } from "./christmas/storyCheck.ts";
import { christmasVocabulary } from "./christmas/vocabulary.ts";

export const christmasAdventure: Lesson = {
  id: "christmas-adventure",
  title: "Christmas Adventure",
  titlePt: "Aventura de Natal",
  source: "Super Mario World — The Night Before Cave Christmas (1991)",
  sourcePt: "Super Mario World — A Noite Antes do Natal na Caverna (1991)",
  videoUrl: "https://www.youtube.com/watch?v=UuTd7mXRAs8",
  videoEmbedId: "UuTd7mXRAs8",
  theme: { id: "christmas-platform", name: "Christmas platform adventure" },
  grammarFocus: [
    { en: "Verb to be", pt: "Verbo to be" },
    { en: "Present Simple", pt: "Present Simple" },
    { en: "Past Simple", pt: "Past Simple" },
  ],
  scenes: christmasScenes,
  grammarReview: christmasGrammarReview,
  storyQuestions: christmasStoryQuestions,
  grammarQuestions: christmasGrammarQuestions,
  vocabulary: christmasVocabulary,
  challenge: christmasChallenge,
  homework: christmasHomework,
};
