// The code shown in the floating window of the drawing: how many spaces each
// line starts with, then its words and their colours.
type Colour = "pink" | "marigold" | "plain" | "teal" | "tomato";
export const CODE: [spaces: number, words: [word: string, colour: Colour][]][] = [
  [0, [["function ", "pink"], ["Kashyap", "marigold"], ["() {", "plain"]]],
  [2, [["const ", "pink"], ["job = ", "plain"], ['"Developer"', "teal"], [";", "plain"]]],
  [2, [["return ", "pink"], ["(", "plain"]]],
  [4, [["<", "plain"], ["Portfolio", "tomato"], [">", "plain"]]],
  [6, [["<", "plain"], ["Hello ", "tomato"], ["role", "marigold"], ["={job} />", "plain"]]],
  [4, [["</", "plain"], ["Portfolio", "tomato"], [">", "plain"]]],
  [2, [[");", "plain"]]],
  [0, [["}", "plain"]]],
];
