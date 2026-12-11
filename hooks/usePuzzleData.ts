import { getPuzzle } from "@/actions/puzzle";
import { DateTime } from "luxon";
import { useEffect, useState } from "react";

/** Category name → its four words, easiest category first. */
export type PuzzleMap = Record<string, string[]>;

/** Loads today's puzzle once. `puzzle` is null until it arrives. */
const usePuzzleData = () => {
  const [puzzle, setPuzzle] = useState<PuzzleMap | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    // Ignore a response that lands after unmount (or React's dev double-mount).
    let cancelled = false;

    const load = async () => {
      try {
        const data = await getPuzzle(DateTime.now().locale);
        if (cancelled) return;

        if (!data || Array.isArray(data) || Object.keys(data).length === 0) {
          setLoadFailed(true);
          return;
        }
        setPuzzle(data);
      } catch (err) {
        console.error(err);
        if (!cancelled) setLoadFailed(true);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { puzzle, loadFailed };
};

export default usePuzzleData;
