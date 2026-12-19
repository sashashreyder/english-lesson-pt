import { makeOptions } from "../../../lib/options.ts";
import type { StoryQuestion, StudentId } from "../../../types/lesson.ts";

function story(
  sceneNumber: number,
  studentId: StudentId,
  promptEn: string,
  promptPt: string,
  options: readonly string[],
  correct: string,
): StoryQuestion {
  const id = `story-s${sceneNumber}-${studentId}`;
  return {
    id,
    sceneId: `scene-${sceneNumber}`,
    studentId,
    prompt: { en: promptEn, pt: promptPt },
    ...makeOptions(options, correct, id),
  };
}

export const christmasStoryQuestions: readonly StoryQuestion[] = [
  story(1, "davi", "Is Mario in Dinosaur World?", "Mario está no Mundo dos Dinossauros?", ["Yes, he is.", "No, he isn't.", "Yes, they are."], "Yes, he is."),
  story(1, "levi", "Does Yoshi share his food with Oogtar?", "Yoshi divide a comida com Oogtar?", ["Yes, he does.", "No, he doesn't.", "No, they don't."], "No, he doesn't."),
  story(1, "adriel", "What did Yoshi and Oogtar argue about?", "Sobre o que Yoshi e Oogtar discutiram?", ["Food.", "Toys.", "Christmas trees."], "Food."),

  story(2, "davi", "Are the children happy about Christmas?", "As crianças estão felizes com o Natal?", ["Yes, they are.", "No, they aren't.", "Yes, he is."], "Yes, they are."),
  story(2, "levi", "Does the Princess keep the toys for herself?", "A Princesa fica com os brinquedos para ela?", ["Yes, she does.", "No, she doesn't.", "Yes, they do."], "No, she doesn't."),
  story(2, "adriel", "What did the Princess prepare for the children?", "O que a Princesa preparou para as crianças?", ["Toys.", "Food.", "A castle."], "Toys."),

  story(3, "davi", "Are the toys still in the castle?", "Os brinquedos ainda estão no castelo?", ["Yes, they are.", "No, they aren't.", "Yes, he is."], "No, they aren't."),
  story(3, "levi", "Does Mario know who stole the toys?", "Mario sabe quem roubou os brinquedos?", ["Yes, he does.", "No, he doesn't.", "Yes, they do."], "Yes, he does."),
  story(3, "adriel", "Who stole the toys?", "Quem roubou os brinquedos?", ["Koopa.", "Mario.", "Yoshi."], "Koopa."),

  story(4, "davi", "Is Oogtar inside the bag?", "Oogtar está dentro do saco?", ["Yes, he is.", "No, he isn't.", "Yes, they are."], "Yes, he is."),
  story(4, "levi", "Does Koopa give the toys back?", "Koopa devolve os brinquedos?", ["Yes, he does.", "No, he doesn't.", "No, they don't."], "No, he doesn't."),
  story(4, "adriel", "Did Koopa find Oogtar inside the bag?", "Koopa encontrou Oogtar dentro do saco?", ["Yes, he did.", "No, he didn't.", "Yes, they did."], "Yes, he did."),

  story(5, "davi", "Is Oogtar safe at home?", "Oogtar está seguro em casa?", ["Yes, he is.", "No, he isn't.", "Yes, they are."], "No, he isn't."),
  story(5, "levi", "Does Mario want to save Oogtar?", "Mario quer salvar Oogtar?", ["Yes, he does.", "No, he doesn't.", "Yes, they do."], "Yes, he does."),
  story(5, "adriel", "Who helped rescue Oogtar?", "Quem ajudou a resgatar Oogtar?", ["Mario and Yoshi.", "Koopa and Oogtar.", "The Princess."], "Mario and Yoshi."),

  story(6, "davi", "Is Oogtar sorry?", "Oogtar está arrependido?", ["Yes, he is.", "No, he isn't.", "Yes, they are."], "Yes, he is."),
  story(6, "levi", "Does Oogtar promise to be good?", "Oogtar promete se comportar bem?", ["Yes, he does.", "No, he doesn't.", "No, they don't."], "Yes, he does."),
  story(6, "adriel", "Did Mario and Yoshi stay in the cave?", "Mario e Yoshi ficaram na caverna?", ["Yes, they did.", "No, they didn't.", "Yes, he did."], "No, they didn't."),

  story(7, "davi", "Is Oogtar thankful?", "Oogtar está grato?", ["Yes, he is.", "No, he isn't.", "Yes, they are."], "Yes, he is."),
  story(7, "levi", "Does Oogtar think presents are the most important part of Christmas?", "Oogtar acha que os presentes são a parte mais importante do Natal?", ["Yes, he does.", "No, he doesn't.", "Yes, they do."], "No, he doesn't."),
  story(7, "adriel", "What did Oogtar learn?", "O que Oogtar aprendeu?", ["Christmas is about more than presents.", "Toys are the most important part.", "Koopa is Santa Claus."], "Christmas is about more than presents."),
];
