"use server";

import { COLLECTION_NAME } from "@/config/consts";
import prompts from "@/config/prompts";
import { getLocaleDate, getTodayDate } from "@/utils/date";
import { createAdminClient } from "@/utils/supabase/admin";
import { generateText, Output } from "ai";
import { z } from "zod";

// Routed through Vercel AI Gateway. On Vercel deployments the AI SDK
// authenticates with the project's OIDC token automatically; locally it
// reads AI_GATEWAY_API_KEY (or VERCEL_OIDC_TOKEN from `vercel env pull`).
const PUZZLE_MODEL = process.env.AI_GATEWAY_MODEL ?? "openai/gpt-5.4-mini";

// Fixed-shape schema (rather than a free-form record) so it works with
// providers that enforce strict JSON Schema, e.g. OpenAI structured outputs.
// The uniqueness check runs after generation: a word in two groups makes the
// puzzle ambiguous.
const puzzleSchema = z.object({
  groups: z
    .array(
      z.object({
        category: z.string(),
        words: z.array(z.string()).length(4),
      }),
    )
    .length(4)
    .refine(
      (groups) => {
        const words = groups.flatMap((g) =>
          g.words.map((w) => w.trim().toLowerCase()),
        );
        return new Set(words).size === words.length;
      },
      { message: "Each word may appear in only one group" },
    ),
});

// Shape the game and the puzzles table expect: { [category]: [4 words] }.
type Puzzle = Record<string, string[]>;

const GENERATION_ATTEMPTS = 2;

const getAiGeneratedPuzzle = async (): Promise<Puzzle | undefined> => {
  for (let attempt = 1; attempt <= GENERATION_ATTEMPTS; attempt++) {
    try {
      const { output } = await generateText({
        model: PUZZLE_MODEL,
        messages: [prompts.PUZZLE_GENERATION_THREE],
        output: Output.object({ schema: puzzleSchema }),
        temperature: 1,
        // Reasoning models spend output tokens on thinking before answering.
        maxOutputTokens: 4000,
      });

      return Object.fromEntries(
        output.groups.map(({ category, words }) => [category, words]),
      );
    } catch (err) {
      console.error(`Puzzle generation attempt ${attempt} failed`, err);
    }
  }
};

export const getPuzzle = async (timezone?: string) => {
  if (process.env.ALWAYS_USE_GENERATED) {
    const alwaysUseGeneratedPuzzle = await getAiGeneratedPuzzle();

    if (alwaysUseGeneratedPuzzle) {
      return alwaysUseGeneratedPuzzle;
    }
  }

  const today = getTodayDate(timezone);

  const supabase = createAdminClient();
  const { data } = await supabase
    .from(COLLECTION_NAME)
    .select()
    .eq("puzzle_date", today);

  if (data && data[0]?.data) {
    const puzzleData = data[0].data;
    return puzzleData;
  }

  const generatedPuzzle = await getAiGeneratedPuzzle();

  if (generatedPuzzle) {
    const { error } = await supabase.from(COLLECTION_NAME).insert({
      puzzle_date: today,
      data: generatedPuzzle,
    });

    if (!error) {
      return generatedPuzzle;
    } else {
      console.error(error);
    }
  }

  return [];
};
