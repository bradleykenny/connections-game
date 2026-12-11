import { MAX_NUMBER_OF_GUESSES, PUZZLE_ROW_LENGTH } from "@/config/consts";
import useFlashMessage from "@/hooks/useFlashMessage";
import usePuzzleData, { type PuzzleMap } from "@/hooks/usePuzzleData";
import useSelection from "@/hooks/useSelection";
import useShuffledList from "@/hooks/useShuffledList";
import { useMemo, useState } from "react";

export type GameStatus = "LOADING" | "ERROR" | "PLAYING" | "WON" | "LOST";

export interface SolvedGroup {
  category: string;
  words: string[];
  /** 0 (easiest) to 3 (hardest): the order the puzzle lists its groups in. */
  tier: number;
}

/** A word on the board. Ids keep tiles distinct if a word repeats. */
export interface Tile {
  id: string;
  word: string;
}

const guessKey = (words: string[]) => [...words].sort().join("|");

const toTiles = (puzzle: PuzzleMap): Tile[] =>
  Object.entries(puzzle).flatMap(([category, words]) =>
    words.map((word, i) => ({ id: `${category}:${i}`, word })),
  );

/** The category the words all belong to, and the most any category shares. */
const checkGuess = (puzzle: PuzzleMap, unsolved: string[], words: string[]) => {
  const inCategory = (category: string) =>
    words.filter((word) => puzzle[category].includes(word)).length;

  return {
    match: unsolved.find((category) => inCategory(category) === words.length),
    closest: Math.max(...unsolved.map(inCategory)),
  };
};

/** The game rules, built from the smaller hooks for each piece of state. */
const usePuzzle = () => {
  const { puzzle, loadFailed } = usePuzzleData();
  const tiles = useMemo(() => (puzzle ? toTiles(puzzle) : []), [puzzle]);
  const { order, reshuffle } = useShuffledList(tiles);
  const selection = useSelection<string>(PUZZLE_ROW_LENGTH);
  const { message, show: showMessage } = useFlashMessage();

  const [solvedCategories, setSolvedCategories] = useState<string[]>([]);
  // Tiles removed from the board by a correct guess.
  const [solvedTileIds, setSolvedTileIds] = useState<Set<string>>(new Set());
  // True from a wrong guess until the selected tiles finish shaking or the
  // selection changes.
  const [isShaking, setIsShaking] = useState(false);
  const [mistakesRemaining, setMistakesRemaining] = useState(
    MAX_NUMBER_OF_GUESSES,
  );
  const [previousGuesses, setPreviousGuesses] = useState<Set<string>>(
    new Set(),
  );

  const categories = useMemo(
    () => (puzzle ? Object.keys(puzzle) : []),
    [puzzle],
  );
  const { selected } = selection;

  const status: GameStatus = loadFailed
    ? "ERROR"
    : !puzzle
      ? "LOADING"
      : mistakesRemaining === 0
        ? "LOST"
        : solvedCategories.length === categories.length
          ? "WON"
          : "PLAYING";

  const isOver = status === "WON" || status === "LOST";

  // Once the game is lost, reveal the groups that were not found, easiest first.
  const visibleCategories =
    status === "LOST"
      ? [
          ...solvedCategories,
          ...categories.filter((c) => !solvedCategories.includes(c)),
        ]
      : solvedCategories;

  const solvedGroups: SolvedGroup[] = puzzle
    ? visibleCategories.map((category) => ({
        category,
        words: puzzle[category],
        tier: categories.indexOf(category),
      }))
    : [];

  const remainingTiles =
    status === "LOST"
      ? []
      : order.filter((tile) => !solvedTileIds.has(tile.id));

  const toggleTile = (id: string) => {
    if (isOver) return;
    setIsShaking(false);
    selection.toggle(id);
  };

  const deselectAll = () => {
    setIsShaking(false);
    selection.clear();
  };

  const stopShaking = () => setIsShaking(false);

  const submitGuess = () => {
    if (!puzzle || isOver || selected.length !== PUZZLE_ROW_LENGTH) return;

    const words = selected.map(
      (id) => tiles.find((tile) => tile.id === id)?.word ?? "",
    );

    const key = guessKey(words);
    if (previousGuesses.has(key)) {
      showMessage("Already guessed");
      return;
    }
    setPreviousGuesses(new Set(previousGuesses).add(key));

    const unsolved = categories.filter((c) => !solvedCategories.includes(c));
    const { match, closest } = checkGuess(puzzle, unsolved, words);

    if (match) {
      setSolvedCategories([...solvedCategories, match]);
      setSolvedTileIds(new Set(Array.from(solvedTileIds).concat(selected)));
      selection.clear();
      return;
    }

    const remaining = mistakesRemaining - 1;
    setMistakesRemaining(remaining);

    if (remaining === 0) {
      selection.clear();
      return;
    }

    setIsShaking(true);
    showMessage(closest === PUZZLE_ROW_LENGTH - 1 ? "One away…" : "Not quite");
  };

  return {
    status,
    remainingTiles,
    solvedGroups,
    selected,
    isShaking,
    stopShaking,
    mistakesRemaining,
    mistakesMade: MAX_NUMBER_OF_GUESSES - mistakesRemaining,
    message,
    toggleTile,
    deselectAll,
    shuffleWords: reshuffle,
    submitGuess,
  };
};

export default usePuzzle;
