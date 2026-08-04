import { describe, expect, test } from "bun:test";
import { getThinkingConfig } from "../src/env";

describe("effort", () => {
  test("defaults to max effort, KELP_EFFORT=off falls back to budget_tokens", () => {
    delete process.env.KELP_EFFORT;
    expect(getThinkingConfig()).toEqual({
      thinking: { type: "adaptive" },
      output_config: { effort: "max" },
    });

    process.env.KELP_EFFORT = "off";
    expect(getThinkingConfig()).toEqual({
      thinking: { type: "enabled", budget_tokens: 24000 },
    });
    delete process.env.KELP_EFFORT;
  });
});
