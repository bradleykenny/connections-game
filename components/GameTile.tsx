import type { SolvedGroup } from "@/hooks/usePuzzle";
import { cn } from "@/utils/css";

const TIER_STYLES = [
  "bg-group-1 text-group-1-on",
  "bg-group-2 text-group-2-on",
  "bg-group-3 text-group-3-on",
  "bg-group-4 text-group-4-on",
];

// A solved (or, after a loss, revealed) group: full board width, coloured by
// its difficulty tier.
export default function GameTile({ category, words, tier }: SolvedGroup) {
  return (
    <div
      className={cn(
        "animate-reveal col-span-4 flex h-16 flex-col items-center justify-center rounded-s px-m text-center sm:h-20",
        TIER_STYLES[tier] ?? TIER_STYLES[0],
      )}
    >
      <h2 className="text-s font-heavy sm:text-m">{category}</h2>
      <p className="text-xs sm:text-s">{words.join(", ")}</p>
    </div>
  );
}
