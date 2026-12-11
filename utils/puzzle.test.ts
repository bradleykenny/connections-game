import { describe, expect, it } from "vitest";
import { checkGuess, guessKey, toTiles, type PuzzleMap } from "@/utils/puzzle";

const puzzle: PuzzleMap = {
  Palindromes: ["Level", "Radar", "Civic", "Refer"],
  "Green things": ["Lime", "Kale", "Jade", "Emerald"],
  ___house: ["Light", "Green", "Ware", "Tree"],
  Tricksters: ["Loki", "Anansi", "Coyote", "Hermes"],
};
const all = Object.keys(puzzle);

describe("guessKey", () => {
  it("is the same for the same words in any order", () => {
    expect(guessKey(["Lime", "Kale", "Jade", "Emerald"])).toBe(
      guessKey(["Jade", "Emerald", "Lime", "Kale"]),
    );
  });

  it("differs when any word differs", () => {
    expect(guessKey(["Lime", "Kale", "Jade", "Emerald"])).not.toBe(
      guessKey(["Lime", "Kale", "Jade", "Loki"]),
    );
  });

  it("doesn't reorder the words it was given", () => {
    const words = ["b", "a"];
    guessKey(words);
    expect(words).toEqual(["b", "a"]);
  });
});

describe("toTiles", () => {
  it("makes one tile per word, in puzzle order", () => {
    const tiles = toTiles(puzzle);
    expect(tiles).toHaveLength(16);
    expect(tiles[0]).toEqual({ id: "Palindromes:0", word: "Level" });
    expect(tiles[15]).toEqual({ id: "Tricksters:3", word: "Hermes" });
  });

  it("gives a word that appears twice two different ids", () => {
    const tiles = toTiles({ A: ["Blew", "x"], B: ["Blew", "y"] });
    const blew = tiles.filter((tile) => tile.word === "Blew");
    expect(blew.map((tile) => tile.id)).toEqual(["A:0", "B:0"]);
  });

  it("returns nothing for an empty puzzle", () => {
    expect(toTiles({})).toEqual([]);
  });
});

describe("checkGuess", () => {
  it("finds the category when every word belongs to it", () => {
    const result = checkGuess(puzzle, all, ["Kale", "Lime", "Emerald", "Jade"]);
    expect(result).toEqual({ match: "Green things", closest: 4 });
  });

  it("reports one away when three words share a category", () => {
    const result = checkGuess(puzzle, all, ["Lime", "Kale", "Jade", "Loki"]);
    expect(result).toEqual({ match: undefined, closest: 3 });
  });

  it("reports the best overlap for a scattered guess", () => {
    const result = checkGuess(puzzle, all, ["Lime", "Loki", "Level", "Light"]);
    expect(result).toEqual({ match: undefined, closest: 1 });
  });

  it("ignores categories that are already solved", () => {
    const unsolved = all.filter((c) => c !== "Green things");
    const result = checkGuess(puzzle, unsolved, [
      "Lime",
      "Kale",
      "Jade",
      "Emerald",
    ]);
    expect(result).toEqual({ match: undefined, closest: 0 });
  });

  it("has no match or overlap when nothing is left unsolved", () => {
    expect(checkGuess(puzzle, [], ["Lime"])).toEqual({
      match: undefined,
      closest: 0,
    });
  });
});
