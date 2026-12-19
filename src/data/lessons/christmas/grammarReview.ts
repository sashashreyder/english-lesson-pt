import type { GrammarCard } from "../../../types/lesson.ts";

export const christmasGrammarReview: readonly GrammarCard[] = [
  {
    id: "to-be",
    title: "Verb to be",
    titlePt: "Verbo to be",
    explanation: {
      en: "We use the verb to be to describe people, identities, feelings, characteristics and locations.",
      pt: "Usamos o verbo to be para falar sobre identidade, características, sentimentos e localização.",
    },
    structures: [
      {
        label: { en: "Affirmative", pt: "Afirmativa" },
        examples: [
          { en: "Mario is happy.", pt: "Mario está feliz." },
          { en: "They are friends.", pt: "Eles são amigos." },
        ],
      },
      {
        label: { en: "Negative", pt: "Negativa" },
        examples: [
          { en: "Mario is not sad.", pt: "Mario não está triste." },
          { en: "They are not enemies.", pt: "Eles não são inimigos." },
        ],
      },
      {
        label: { en: "Questions", pt: "Perguntas" },
        examples: [
          { en: "Is Mario happy?", pt: "Mario está feliz?" },
          { en: "Are they friends?", pt: "Eles são amigos?" },
        ],
      },
      {
        label: { en: "Short answers", pt: "Respostas curtas" },
        examples: [
          { en: "Yes, he is.", pt: "Sim, ele está." },
          { en: "No, he isn't.", pt: "Não, ele não está." },
          { en: "Yes, they are.", pt: "Sim, eles são." },
          { en: "No, they aren't.", pt: "Não, eles não são." },
        ],
      },
    ],
    notes: [
      {
        en: "Use am with I, is with he / she / it, and are with you / we / they.",
        pt: "Use am com I, is com he / she / it e are com you / we / they.",
      },
    ],
    table: {
      caption: { en: "am / is / are", pt: "am / is / are" },
      headers: ["Subject", "Verb to be"],
      rows: [
        ["I", "am"],
        ["He / She / It", "is"],
        ["You / We / They", "are"],
      ],
    },
  },
  {
    id: "present-simple",
    title: "Present Simple",
    titlePt: "Present Simple",
    explanation: {
      en: "We use Present Simple to talk about habits, routines, facts, preferences and things that generally happen.",
      pt: "Usamos o Present Simple para falar sobre hábitos, rotinas, fatos, preferências e coisas que acontecem normalmente.",
    },
    structures: [
      {
        label: { en: "I / You / We / They + base verb", pt: "I / You / We / They + verbo na forma básica" },
        examples: [{ en: "They like Christmas.", pt: "Eles gostam do Natal." }],
      },
      {
        label: { en: "He / She / It + verb ending in -s or -es", pt: "He / She / It + verbo com -s ou -es" },
        examples: [{ en: "Mario likes Christmas.", pt: "Mario gosta do Natal." }],
      },
      {
        label: { en: "Negative", pt: "Negativa" },
        examples: [
          { en: "They don't like Christmas.", pt: "Eles não gostam do Natal." },
          { en: "Mario doesn't like Christmas.", pt: "Mario não gosta do Natal." },
        ],
      },
      {
        label: { en: "Questions", pt: "Perguntas" },
        examples: [
          { en: "Do they like Christmas?", pt: "Eles gostam do Natal?" },
          { en: "Does Mario like Christmas?", pt: "Mario gosta do Natal?" },
        ],
      },
      {
        label: { en: "Short answers", pt: "Respostas curtas" },
        examples: [
          { en: "Yes, they do.", pt: "Sim, eles gostam." },
          { en: "No, they don't.", pt: "Não, eles não gostam." },
          { en: "Yes, he does.", pt: "Sim, ele gosta." },
          { en: "No, he doesn't.", pt: "Não, ele não gosta." },
        ],
      },
    ],
    notes: [
      {
        en: "After DOES or DOESN'T, the main verb returns to its base form.",
        pt: "Depois de DOES ou DOESN'T, o verbo principal volta à sua forma básica.",
      },
      {
        en: "Do and does are auxiliary verbs. They help us make questions and negative sentences.",
        pt: "Do e does são verbos auxiliares. Eles ajudam a formar perguntas e frases negativas.",
      },
    ],
  },
  {
    id: "past-simple",
    title: "Past Simple — Adriel",
    titlePt: "Past Simple — Adriel",
    audience: "Adriel",
    explanation: {
      en: "Past Simple describes completed actions, events, habits or situations in the past.",
      pt: "Usamos o Past Simple para falar sobre ações, acontecimentos, hábitos ou situações que aconteceram em um período passado e terminado.",
    },
    structures: [
      {
        label: { en: "Affirmative", pt: "Afirmativa" },
        examples: [
          { en: "Mario helped his friend.", pt: "Mario ajudou o amigo." },
          { en: "Koopa stole the toys.", pt: "Koopa roubou os brinquedos." },
        ],
      },
      {
        label: { en: "Negative", pt: "Negativa" },
        examples: [
          { en: "Mario didn't steal the toys.", pt: "Mario não roubou os brinquedos." },
          { en: "They didn't celebrate yesterday.", pt: "Eles não comemoraram ontem." },
        ],
      },
      {
        label: { en: "Questions", pt: "Perguntas" },
        examples: [
          { en: "Did Mario help his friend?", pt: "Mario ajudou o amigo?" },
          { en: "Did Koopa steal the toys?", pt: "Koopa roubou os brinquedos?" },
        ],
      },
      {
        label: { en: "Short answers", pt: "Respostas curtas" },
        examples: [
          { en: "Yes, he did.", pt: "Sim, ele ajudou. / Sim." },
          { en: "No, he didn't.", pt: "Não, ele não ajudou. / Não." },
        ],
      },
    ],
    notes: [
      {
        en: "Regular verbs normally receive -ed.",
        pt: "Verbos regulares normalmente recebem -ed.",
      },
      {
        en: "Irregular verbs have their own past forms.",
        pt: "Verbos irregulares têm suas próprias formas no passado.",
      },
      {
        en: "After DID or DIDN'T, use the base form of the main verb.",
        pt: "Depois de DID ou DIDN'T, use a forma básica do verbo principal.",
      },
      {
        en: "DID is the same for all subjects.",
        pt: "DID é igual para todos os sujeitos.",
      },
      {
        en: "The verb to be uses was / were in the past. It does not use did to form negatives or questions.",
        pt: "O verbo to be usa was / were no passado. Ele não usa did para formar negativas ou perguntas.",
      },
      {
        en: "Common time expressions: Yesterday, Last night, Last week, Last year, Two days ago.",
        pt: "Expressões de tempo comuns: Ontem, Ontem à noite, Semana passada, Ano passado, Há dois dias.",
      },
    ],
    table: {
      caption: { en: "was / were", pt: "was / were" },
      headers: ["Subject", "Past of to be"],
      rows: [
        ["I / He / She / It", "was"],
        ["You / We / They", "were"],
      ],
    },
  },
];
