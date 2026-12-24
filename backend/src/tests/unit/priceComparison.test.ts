import { describe, expect, test } from "vitest";
import { isPriceDrop } from "../../priceComparison.js";

describe("isPriceDrop", () => {
  test.for([
    { fetchedPrice: "100", originalPrice: "200", expected: true },
    { fetchedPrice: "100", originalPrice: "100", expected: false },
    { fetchedPrice: "300", originalPrice: "100", expected: false },
  ])(
    "should succeed when fetched price is $fetchedPrice and original price is $originalPrice",
    ({ fetchedPrice, originalPrice, expected }) => {
      expect(isPriceDrop(fetchedPrice, originalPrice)).toBe(expected);
    },
  );
});
//check how to combine with inline
