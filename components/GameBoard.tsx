"use client";

import { Button } from "@/components/Button";
import Confetti from "@/components/Confetti";
import GameSquare from "@/components/GameSquare";
import GameSquareSkeleton from "@/components/GameSquare.Skeleton";
import GameTile from "@/components/GameTile";
import Toast from "@/components/Toast";
import { MAX_NUMBER_OF_GUESSES, PUZZLE_ROW_LENGTH } from "@/config/consts";
import Wordmark from "@/components/Wordmark";
import usePuzzle from "@/hooks/usePuzzle";
import { cn } from "@/utils/css";
import { Shuffle } from "lucide-react";

export default function GameBoard() {
  const {
    status,
    remainingTiles,
    solvedGroups,
    selected,
    isShaking,
    stopShaking,
    mistakesRemaining,
    mistakesMade,
    message,
    toggleTile,
    deselectAll,
    shuffleWords,
    submitGuess,
  } = usePuzzle();

  const isOver = status === "WON" || status === "LOST";

  return (
    <div className="flex flex-col gap-l">
      <header className="flex flex-col gap-s text-center">
        <Wordmark />
        <p className="text-s text-neutral-7">Create four groups of four.</p>
      </header>

      {status === "ERROR" ? (
        <p className="py-xxl text-center text-neutral-7">
          Today&apos;s puzzle couldn&apos;t be loaded. Try again later.
        </p>
      ) : (
        <>
          <section
            aria-label="Puzzle board"
            className="grid grid-cols-4 gap-xs sm:gap-s"
          >
            {solvedGroups.map((group) => (
              <GameTile key={group.category} {...group} />
            ))}
            {status === "LOADING"
              ? Array.from({ length: 16 }).map((_, i) => (
                  <GameSquareSkeleton key={i} />
                ))
              : remainingTiles.map((tile) => (
                  <GameSquare
                    key={tile.id}
                    value={tile.word}
                    isSelected={selected.includes(tile.id)}
                    isShaking={isShaking && selected.includes(tile.id)}
                    disabled={isOver}
                    onToggle={() => toggleTile(tile.id)}
                    onShakeEnd={stopShaking}
                  />
                ))}
          </section>

          {isOver ? (
            <p className="animate-reveal text-center text-m font-medium">
              {status === "WON"
                ? `Solved with ${mistakesMade} ${mistakesMade === 1 ? "mistake" : "mistakes"}.`
                : "Out of mistakes. New puzzle tomorrow."}
            </p>
          ) : (
            <>
              <div
                className="flex items-center justify-center gap-s"
                aria-label={`${mistakesRemaining} mistakes remaining`}
                role="img"
              >
                <span className="text-s text-neutral-7" aria-hidden>
                  Mistakes remaining
                </span>
                <span className="flex gap-xs" aria-hidden>
                  {Array.from({ length: MAX_NUMBER_OF_GUESSES }).map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "size-3 rounded-full transition-colors",
                        i < mistakesRemaining ? "bg-neutral-9" : "bg-neutral-4",
                      )}
                    />
                  ))}
                </span>
              </div>

              <div className="flex flex-wrap justify-center gap-xs">
                <Button
                  variant="secondary"
                  onClick={shuffleWords}
                  disabled={status !== "PLAYING"}
                >
                  <Shuffle aria-hidden />
                  Shuffle
                </Button>
                <Button
                  variant="secondary"
                  onClick={deselectAll}
                  disabled={selected.length === 0}
                >
                  Deselect all
                </Button>
                <Button
                  onClick={submitGuess}
                  disabled={selected.length !== PUZZLE_ROW_LENGTH}
                >
                  Submit
                </Button>
              </div>
            </>
          )}
        </>
      )}

      <Toast message={message} />
      {status === "WON" && <Confetti />}
    </div>
  );
}
