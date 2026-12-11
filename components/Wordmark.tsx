import { cn } from "@/utils/css";

// The title as four solved groups, easiest to hardest: KENN · ECT · IO · NS.
const GROUPS = [
  { letters: "KENN", tile: "bg-group-1 text-group-1-on" },
  { letters: "ECT", tile: "bg-group-2 text-group-2-on" },
  { letters: "IO", tile: "bg-group-3 text-group-3-on" },
  { letters: "NS", tile: "bg-group-4 text-group-4-on" },
];

// Phones show two lines, "KENN ECT" over "IO NS"; from `sm` up, one line.
const LINES = [GROUPS.slice(0, 2), GROUPS.slice(2)];

export default function Wordmark() {
  let index = 0;

  return (
    <h1
      aria-label="Kennections"
      className="flex flex-col items-center gap-xs sm:flex-row sm:justify-center"
    >
      {LINES.map((line, lineIndex) => (
        <span key={lineIndex} aria-hidden className="flex gap-xs">
          {line.map(({ letters, tile }) => (
            <span key={letters} className="flex gap-xxs">
              {letters.split("").map((letter) => {
                const i = index++;
                return (
                  <span
                    key={i}
                    // Staggered entrance: each tile starts a step after the last.
                    style={{
                      animationDelay: `calc(var(--motion-duration) / 6 * ${i})`,
                    }}
                    className={cn(
                      // Tiles step down below 375px so "KENN ECT" fits a 320px phone.
                      "animate-reveal flex h-11 w-9 shrink-0 items-center justify-center rounded-xs font-heading text-l font-heavy min-[375px]:h-12 min-[375px]:w-10 sm:h-[3.25rem] sm:w-11 sm:text-xl",
                      tile,
                    )}
                  >
                    {letter}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
