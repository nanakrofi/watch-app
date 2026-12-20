import { expect, test } from "vitest";
import { isPriceDrop } from "../../priceComparison.js";

test("detects when the fetched price is lower than the saved price", () => {
  expect(isPriceDrop("100", "200")).toBe(true);
});
