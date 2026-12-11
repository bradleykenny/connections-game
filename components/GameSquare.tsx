import { cn } from "@/utils/css";

interface Props {
  value: string;
  isSelected: boolean;
  isShaking?: boolean;
  disabled?: boolean;
  onToggle: () => void;
  onShakeEnd?: () => void;
}

// A word on the board. It behaves as a toggle button, so selection is
// exposed with aria-pressed.
export default function GameSquare({
  value,
  isSelected,
  isShaking,
  disabled,
  onToggle,
  onShakeEnd,
}: Props) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={onToggle}
      onAnimationEnd={(event) => {
        if (event.animationName === "shake") onShakeEnd?.();
      }}
      className={cn(
        "flex h-16 min-w-0 items-center justify-center rounded-s px-xxs text-center text-xs font-medium [overflow-wrap:anywhere] sm:h-20 sm:text-m",
        "transition-[background-color,color,transform] motion-safe:active:translate-y-press",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:cursor-default",
        isShaking && "animate-shake",
        isSelected
          ? "bg-tile-selected text-tile-on-selected"
          : "bg-tile text-neutral-10 enabled:hover:bg-tile-hover",
      )}
    >
      {value}
    </button>
  );
}
