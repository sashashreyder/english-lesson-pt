export type StudentId = "davi" | "levi" | "adriel";

export type TurnMode = "auto" | StudentId;

export type GrammarTopic = "to-be" | "present-simple" | "past-simple";

export type PageId = "lessons" | "grammar" | "vocabulary" | "lesson";

export interface BilingualText {
  en: string;
  pt: string;
}

export interface StudentProfile {
  id: StudentId;
  name: string;
  level: "beginner" | "advanced";
  levelLabel: BilingualText;
  focus: BilingualText;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface SceneTimestamp {
  startSeconds?: number;
  endSeconds?: number;
  label?: string;
}

export interface LessonScene {
  id: string;
  number: number;
  title: string;
  titlePt: string;
  story: BilingualText;
  timestamp?: SceneTimestamp;
}

export interface StoryQuestion {
  id: string;
  sceneId: string;
  studentId: StudentId;
  prompt: BilingualText;
  options: readonly QuizOption[];
  correctOptionId: string;
}

export interface GrammarQuestion {
  id: string;
  sceneId: string;
  studentId: StudentId;
  topic: GrammarTopic;
  before: string;
  after: string;
  translationPt: string;
  options: readonly QuizOption[];
  correctOptionId: string;
}

export interface VocabEntry {
  id: string;
  english: string;
  ipa: string;
  portuguese: string;
  sceneNumbers: readonly number[];
}

export interface ChallengeClue {
  en: string;
  pt: string;
}

export interface ChallengeQuestion {
  id: string;
  studentId: StudentId | "all";
  clues: readonly ChallengeClue[];
  options: readonly QuizOption[];
  correctOptionId: string;
  pastSimple?: boolean;
}

export interface GrammarExample {
  en: string;
  pt: string;
}

export interface GrammarCard {
  id: GrammarTopic;
  title: string;
  titlePt: string;
  audience?: string;
  explanation: BilingualText;
  structures: readonly {
    label: BilingualText;
    examples: readonly GrammarExample[];
  }[];
  notes: readonly BilingualText[];
  table?: {
    caption: BilingualText;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
}

export interface HomeworkBlock {
  audience: BilingualText;
  steps: readonly BilingualText[];
}

export interface LessonTheme {
  id: string;
  name: string;
}

export interface Lesson {
  id: string;
  title: string;
  titlePt: string;
  source: string;
  sourcePt: string;
  videoUrl: string;
  videoEmbedId: string;
  theme: LessonTheme;
  grammarFocus: readonly BilingualText[];
  scenes: readonly LessonScene[];
  grammarReview: readonly GrammarCard[];
  storyQuestions: readonly StoryQuestion[];
  grammarQuestions: readonly GrammarQuestion[];
  vocabulary: readonly VocabEntry[];
  challenge: readonly ChallengeQuestion[];
  homework: readonly HomeworkBlock[];
}

export interface QuizProgress {
  completedQuestionIds: string[];
  currentByScene: Record<string, number>;
}

export interface LessonProgress {
  story: QuizProgress;
  grammar: QuizProgress;
  challenge: QuizProgress;
  activeSceneIndex: number;
  turnMode: TurnMode;
}
