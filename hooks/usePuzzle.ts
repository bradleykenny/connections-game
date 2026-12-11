import { getPuzzle } from "@/actions/puzzle";
import { MAX_NUMBER_OF_GUESSES, PUZZLE_ROW_LENGTH } from "@/config/consts";
import { DateTime } from "luxon";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface PuzzleMap {
  [category: string]: string[];
}

export type GameStatus = "LOADING" | "ERROR" | "PLAYING" | "WON" | "LOST";

export interface SolvedGroup {
  category: string;
  words: string[];
  /** 0 (easiest) to 3 (hardest): the order the puzzle lists its groups in. */
  tier: number;
}

const MESSAGE_DURATION_MS = 2000;

const shuffle = <T>(items: T[]): T[] => {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const guessKey = (words: string[]) => [...words].sort().join("|");

/** A word on the board. Ids keep tiles distinct if a word repeats. */
export interface Tile {
  id: string;
  word: string;
}

const usePuzzle = () => {
  const [puzzle, setPuzzle] = useState<PuzzleMap | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [order, setOrder] = useState<Tile[]>([]);
  const [solvedCategories, setSolvedCategories] = useState<string[]>([]);
  // Tiles removed from the board by a correct guess.
  const [solvedTileIds, setSolvedTileIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string[]>([]);
  // True from a wrong guess until the selected tiles finish shaking or the
  // selection changes.
  const [isShaking, setIsShaking] = useState(false);
  const [mistakesRemaining, setMistakesRemaining] = useState(
    MAX_NUMBER_OF_GUESSES,
  );
  const [previousGuesses, setPreviousGuesses] = useState<Set<string>>(
    new Set(),
  );
  const [message, setMessage] = useState<{ id: number; text: string } | null>(
    null,
  );
  const messageId = useRef(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { locale } = DateTime.now();
        const data = await getPuzzle(locale);
        const categories =
          data && !Array.isArray(data) ? Object.keys(data) : [];

        if (categories.length === 0) {
          setLoadFailed(true);
          return;
        }

        setPuzzle(data);
        setOrder(
          shuffle(
            categories.flatMap((category) =>
              data[category].map((word: string, i: number) => ({
                id: `${category}:${i}`,
                word,
              })),
            ),
          ),
        );
      } catch (err) {
        console.error(err);
        setLoadFailed(true);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(null), MESSAGE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [message]);

  const showMessage = (text: string) => {
    messageId.current += 1;
    setMessage({ id: messageId.current, text });
  };

  const categories = useMemo(
    () => (puzzle ? Object.keys(puzzle) : []),
    [puzzle],
  );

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

  const selectedWords = selected.map(
    (id) => order.find((tile) => tile.id === id)?.word ?? "",
  );

  const toggleTile = (id: string) => {
    if (isOver) return;
    setIsShaking(false);

    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
      return;
    }

    if (selected.length < PUZZLE_ROW_LENGTH) {
      setSelected([...selected, id]);
    }
  };

  const deselectAll = () => {
    setIsShaking(false);
    setSelected([]);
  };

  const stopShaking = () => setIsShaking(false);

  const shuffleWords = useCallback(() => {
    setOrder((current) => shuffle(current));
  }, []);

  const submitGuess = () => {
    if (!puzzle || isOver || selected.length !== PUZZLE_ROW_LENGTH) return;

    const key = guessKey(selectedWords);
    if (previousGuesses.has(key)) {
      showMessage("Already guessed");
      return;
    }
    setPreviousGuesses(new Set(previousGuesses).add(key));

    const unsolved = categories.filter((c) => !solvedCategories.includes(c));
    const match = unsolved.find((category) =>
      selectedWords.every((word) => puzzle[category].includes(word)),
    );

    if (match) {
      setSolvedCategories([...solvedCategories, match]);
      setSolvedTileIds(new Set(Array.from(solvedTileIds).concat(selected)));
      setSelected([]);
      return;
    }

    const closest = Math.max(
      ...unsolved.map(
        (category) =>
          selectedWords.filter((word) => puzzle[category].includes(word))
            .length,
      ),
    );

    const remaining = mistakesRemaining - 1;
    setMistakesRemaining(remaining);

    if (remaining === 0) {
      setSelected([]);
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
    shuffleWords,
    submitGuess,
  };
};

export default usePuzzle;
