import { makeOptions } from "../../../lib/options.ts";
import type { GrammarQuestion, GrammarTopic, StudentId } from "../../../types/lesson.ts";

function grammar(
  sceneNumber: number,
  index: number,
  studentId: StudentId,
  topic: GrammarTopic,
  before: string,
  after: string,
  options: readonly string[],
  correct: string,
  translationPt: string,
): GrammarQuestion {
  const id = `grammar-s${sceneNumber}-${studentId}-${index}`;
  return {
    id,
    sceneId: `scene-${sceneNumber}`,
    studentId,
    topic,
    before,
    after,
    translationPt,
    ...makeOptions(options, correct, id),
  };
}

export const christmasGrammarQuestions: readonly GrammarQuestion[] = [
  grammar(1, 1, "davi", "to-be", "Mario", "happy.", ["am", "is", "are"], "is", "Mario está feliz."),
  grammar(1, 2, "davi", "to-be", "Is Mario in Dinosaur World? Yes, he", ".", ["am", "is", "are"], "is", "Mario está no Mundo dos Dinossauros? Sim, ele está."),
  grammar(1, 1, "levi", "present-simple", "Yoshi and Oogtar", "about food.", ["argue", "argues"], "argue", "Yoshi e Oogtar discutem por causa de comida."),
  grammar(1, 2, "levi", "present-simple", "Mario", "Christmas.", ["like", "likes"], "likes", "Mario gosta do Natal."),
  grammar(1, 1, "adriel", "past-simple", "Yoshi and Oogtar", "about food.", ["argue", "argued", "argues"], "argued", "Yoshi e Oogtar discutiram por causa de comida."),
  grammar(1, 2, "adriel", "past-simple", "Mario", "to bring Christmas.", ["decide", "decided", "decides"], "decided", "Mario decidiu trazer o Natal."),

  grammar(2, 1, "davi", "to-be", "The children", "happy.", ["am", "is", "are"], "are", "As crianças estão felizes."),
  grammar(2, 2, "davi", "to-be", "", "the Princess nice?", ["Am", "Is", "Are"], "Is", "A Princesa é gentil?"),
  grammar(2, 1, "levi", "present-simple", "The Princess", "toys for the children.", ["prepare", "prepares"], "prepares", "A Princesa prepara brinquedos para as crianças."),
  grammar(2, 2, "levi", "present-simple", "Does Koopa want the toys? Yes, he", ".", ["do", "does", "is"], "does", "Koopa quer os brinquedos? Sim, ele quer."),
  grammar(2, 1, "adriel", "past-simple", "The Princess", "toys for the children.", ["prepare", "prepared", "prepares"], "prepared", "A Princesa preparou brinquedos para as crianças."),
  grammar(2, 2, "adriel", "past-simple", "Koopa", "the presents.", ["want", "wanted", "wants"], "wanted", "Koopa quis os presentes."),

  grammar(3, 1, "davi", "to-be", "The toys", "gone.", ["am", "is", "are"], "are", "Os brinquedos desapareceram."),
  grammar(3, 2, "davi", "to-be", "Oogtar", "in the bag.", ["am", "is", "are"], "is", "Oogtar está no saco."),
  grammar(3, 1, "levi", "present-simple", "Mario", "have the toys.", ["don't", "doesn't"], "doesn't", "Mario não está com os brinquedos."),
  grammar(3, 2, "levi", "present-simple", "", "Mario know who stole the toys?", ["Do", "Does"], "Does", "Mario sabe quem roubou os brinquedos?"),
  grammar(3, 1, "adriel", "past-simple", "Koopa", "the toys.", ["steal", "stole", "steals"], "stole", "Koopa roubou os brinquedos."),
  grammar(3, 2, "adriel", "past-simple", "Mario didn't", "the toys.", ["steal", "stole"], "steal", "Mario não roubou os brinquedos."),

  grammar(4, 1, "davi", "to-be", "", "Oogtar inside the bag?", ["Am", "Is", "Are"], "Is", "Oogtar está dentro do saco?"),
  grammar(4, 2, "davi", "to-be", "Oogtar", "in trouble.", ["am", "is", "are"], "is", "Oogtar está em apuros."),
  grammar(4, 1, "levi", "present-simple", "Oogtar", "for help.", ["ask", "asks"], "asks", "Oogtar pede ajuda."),
  grammar(4, 2, "levi", "present-simple", "Koopa", "give the toys back.", ["don't", "doesn't"], "doesn't", "Koopa não devolve os brinquedos."),
  grammar(4, 1, "adriel", "past-simple", "Koopa", "Oogtar inside the bag.", ["find", "found", "finds"], "found", "Koopa encontrou Oogtar dentro do saco."),
  grammar(4, 2, "adriel", "past-simple", "Did Oogtar", "for help? Yes, he did.", ["ask", "asked"], "ask", "Oogtar pediu ajuda? Sim, ele pediu."),

  grammar(5, 1, "davi", "to-be", "Mario and Yoshi", "friends.", ["am", "is", "are"], "are", "Mario e Yoshi são amigos."),
  grammar(5, 2, "davi", "to-be", "Oogtar", "safe at home.", ["isn't", "aren't", "am not"], "isn't", "Oogtar não está seguro em casa."),
  grammar(5, 1, "levi", "present-simple", "They", "together.", ["work", "works"], "work", "Eles trabalham juntos."),
  grammar(5, 2, "levi", "present-simple", "Does Mario", "Oogtar?", ["help", "helps"], "help", "Mario ajuda Oogtar?"),
  grammar(5, 1, "adriel", "past-simple", "Mario and Yoshi", "Oogtar.", ["save", "saved", "saves"], "saved", "Mario e Yoshi salvaram Oogtar."),
  grammar(5, 2, "adriel", "past-simple", "They", "together.", ["was", "were", "are"], "were", "Eles estavam juntos."),

  grammar(6, 1, "davi", "to-be", "Oogtar", "sorry.", ["am", "is", "are"], "is", "Oogtar está arrependido."),
  grammar(6, 2, "davi", "to-be", "Mario", "angry.", ["isn't", "aren't", "am not"], "isn't", "Mario não está bravo."),
  grammar(6, 1, "levi", "present-simple", "Oogtar", "to be good.", ["promise", "promises"], "promises", "Oogtar promete se comportar bem."),
  grammar(6, 2, "levi", "present-simple", "Does Oogtar promise to be good? Yes, he", ".", ["do", "does"], "does", "Oogtar promete se comportar bem? Sim, ele promete."),
  grammar(6, 1, "adriel", "past-simple", "Oogtar", "to be good.", ["promise", "promised", "promises"], "promised", "Oogtar prometeu se comportar bem."),
  grammar(6, 2, "adriel", "past-simple", "Mario and Yoshi", "to deliver the presents.", ["go", "went", "goes"], "went", "Mario e Yoshi foram entregar os presentes."),

  grammar(7, 1, "davi", "to-be", "Oogtar", "thankful.", ["am", "is", "are"], "is", "Oogtar está grato."),
  grammar(7, 2, "davi", "to-be", "Presents", "the most important thing.", ["isn't", "aren't"], "aren't", "Os presentes não são a coisa mais importante."),
  grammar(7, 1, "levi", "present-simple", "Oogtar", "Santa Claus.", ["play", "plays"], "plays", "Oogtar faz o papel de Papai Noel."),
  grammar(7, 2, "levi", "present-simple", "He", "want only presents.", ["don't", "doesn't"], "doesn't", "Ele não quer só presentes."),
  grammar(7, 1, "adriel", "past-simple", "Oogtar", "an important lesson.", ["learn", "learned", "learns"], "learned", "Oogtar aprendeu uma lição importante."),
  grammar(7, 2, "adriel", "past-simple", "Did Oogtar play Santa? Yes, he", ".", ["do", "did", "does"], "did", "Oogtar fez o papel de Papai Noel? Sim, ele fez."),
];
