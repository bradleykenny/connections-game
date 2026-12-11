import GameBoard from "@/components/GameBoard";

export default function Home() {
  return (
    // Centred vertically when the game is shorter than the screen; taller
    // content grows the page and scrolls as usual.
    <main className="mx-auto flex min-h-dvh w-full max-w-[36rem] flex-col justify-center px-m py-xl sm:py-xxl">
      <GameBoard />
    </main>
  );
}
