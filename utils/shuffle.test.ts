import { afterEach, describe, expect, it, vi } from "vitest";
import { shuffle } from "@/utils/shuffle";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("shuffle", () => {
  it("keeps every item exactly once", () => {
    const items = Array.from({ length: 16 }, (_, i) => i);
    expect([...shuffle(items)].sort((a, b) => a - b)).toEqual(items);
  });

  it("returns a new array and leaves the original alone", () => {
    const items = [1, 2, 3, 4];
    const result = shuffle(items);
    expect(result).not.toBe(items);
    expect(items).toEqual([1, 2, 3, 4]);
  });

  it("swaps using Math.random (Fisher–Yates)", () => {
    // 0 always picks index 0: each step swaps the last unshuffled item to the front.
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(shuffle(["a", "b", "c", "d"])).toEqual(["b", "c", "d", "a"]);
  });

  it("can produce more than one order", () => {
    const items = Array.from({ length: 8 }, (_, i) => i);
    const orders = new Set(
      Array.from({ length: 20 }, () => shuffle(items).join()),
    );
    expect(orders.size).toBeGreaterThan(1);
  });

  it("handles empty and single-item lists", () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle(["only"])).toEqual(["only"]);
  });
});
