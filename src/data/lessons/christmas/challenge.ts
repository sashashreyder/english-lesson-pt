import { makeOptions } from "../../../lib/options.ts";
import type { ChallengeQuestion, StudentId } from "../../../types/lesson.ts";

function challenge(
  id: string,
  studentId: StudentId | "all",
  clues: readonly { en: string; pt: string }[],
  options: readonly string[],
  correct: string,
  pastSimple = false,
): ChallengeQuestion {
  return {
    id,
    studentId,
    clues,
    pastSimple,
    ...makeOptions(options, correct, id),
  };
}

export const christmasChallenge: readonly ChallengeQuestion[] = [
  challenge(
    "who-yoshi",
    "all",
    [
      { en: "I am green.", pt: "Eu sou verde." },
      { en: "I am a dinosaur.", pt: "Eu sou um dinossauro." },
      { en: "I like food.", pt: "Eu gosto de comida." },
    ],
    ["Yoshi", "Mario", "Koopa"],
    "Yoshi",
  ),
  challenge(
    "who-mario",
    "davi",
    [
      { en: "I am a hero.", pt: "Eu sou um herói." },
      { en: "I am in Dinosaur World.", pt: "Eu estou no Mundo dos Dinossauros." },
      { en: "I want everyone to be nice.", pt: "Eu quero que todos sejam gentis." },
    ],
    ["Mario", "Oogtar", "Luigi"],
    "Mario",
  ),
  challenge(
    "who-luigi",
    "levi",
    [
      { en: "I am Mario's brother.", pt: "Eu sou o irmão do Mario." },
      { en: "I am tall.", pt: "Eu sou alto." },
      { en: "I help Mario.", pt: "Eu ajudo o Mario." },
    ],
    ["Luigi", "Yoshi", "Koopa"],
    "Luigi",
  ),
  challenge(
    "who-oogtar",
    "davi",
    [
      { en: "I am a cave boy.", pt: "Eu sou um menino da caverna." },
      { en: "I am inside the bag.", pt: "Eu estou dentro do saco." },
      { en: "I am in trouble.", pt: "Eu estou em apuros." },
    ],
    ["Oogtar", "Yoshi", "The Princess"],
    "Oogtar",
  ),
  challenge(
    "who-koopa",
    "levi",
    [
      { en: "I am not nice.", pt: "Eu não sou gentil." },
      { en: "I want the toys.", pt: "Eu quero os brinquedos." },
      { en: "I have children.", pt: "Eu tenho filhos." },
    ],
    ["Koopa", "Mario", "Yoshi"],
    "Koopa",
  ),
  challenge(
    "who-princess",
    "all",
    [
      { en: "I prepare toys.", pt: "Eu preparo brinquedos." },
      { en: "I am kind to the children.", pt: "Eu sou gentil com as crianças." },
      { en: "I live in a castle.", pt: "Eu moro em um castelo." },
    ],
    ["The Princess", "Oogtar", "Koopa"],
    "The Princess",
  ),
  challenge(
    "who-koopa-past",
    "adriel",
    [
      { en: "I stole the Christmas toys.", pt: "Eu roubei os brinquedos de Natal." },
      { en: "I found Oogtar in the bag.", pt: "Eu encontrei Oogtar no saco." },
      { en: "I didn't give the toys back.", pt: "Eu não devolvi os brinquedos." },
    ],
    ["Koopa", "Mario", "Yoshi"],
    "Koopa",
    true,
  ),
  challenge(
    "who-mario-past",
    "adriel",
    [
      { en: "I decided to bring Christmas.", pt: "Eu decidi trazer o Natal." },
      { en: "I saved Oogtar.", pt: "Eu salvei Oogtar." },
      { en: "I helped deliver the presents.", pt: "Eu ajudei a entregar os presentes." },
    ],
    ["Mario", "Koopa", "Oogtar"],
    "Mario",
    true,
  ),
  challenge(
    "who-oogtar-past",
    "adriel",
    [
      { en: "I argued about the toys.", pt: "Eu discuti por causa dos brinquedos." },
      { en: "I asked for help.", pt: "Eu pedi ajuda." },
      { en: "I promised to be good.", pt: "Eu prometi me comportar bem." },
    ],
    ["Oogtar", "Yoshi", "Luigi"],
    "Oogtar",
    true,
  ),
];
