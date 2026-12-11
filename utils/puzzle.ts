/** Category name → its four words, easiest category first. */
export type PuzzleMap = Record<string, string[]>;

/** A word on the board. Ids keep tiles distinct if a word repeats. */
export interface Tile {
  id: string;
  word: string;
}

/** The same key for the same words in any order, to spot repeated guesses. */
export const guessKey = (words: string[]) => [...words].sort().join("|");

/** One tile per word, with ids of the form `category:index`. */
export const toTiles = (puzzle: PuzzleMap): Tile[] =>
  Object.entries(puzzle).flatMap(([category, words]) =>
    words.map((word, i) => ({ id: `${category}:${i}`, word })),
  );

/**
 * Checks a guess against the unsolved categories. `match` is the category
 * every guessed word belongs to, if any. `closest` is the most guessed words
 * any one category holds (3 of 4 means "one away").
 */
export const checkGuess = (
  puzzle: PuzzleMap,
  unsolved: string[],
  words: string[],
) => {
  const inCategory = (category: string) =>
    words.filter((word) => puzzle[category].includes(word)).length;

  return {
    match: unsolved.find((category) => inCategory(category) === words.length),
    closest: unsolved.length ? Math.max(...unsolved.map(inCategory)) : 0,
  };
};
