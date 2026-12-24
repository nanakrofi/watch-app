import { PrismaClient } from "@prisma/client/extension";
import { afterAll, beforeAll, beforeEach, expect, inject, test } from "vitest";
import { createSpyItem } from "../../spyService";
import { SpyItem } from "../../cheerio";
import resetDb from "../helpers/reset-db";
import BigNumber from "bignumber.js";

//import prisma from "../helpers/prisma";

beforeEach(async () => {
  await resetDb();
});

const mockSpyItem: SpyItem = {
  name: "Nike Air Max 90",
  productGroupId: "nike-air-max-90",
  image: "https://example.com/nike-air-max-90.jpg",
  brand: "Nike",
  currency: "USD",
  price: new BigNumber(2),
  url: "https://example.com/products/nike-air-max-90",
};

const mockUserId = "user-test-123";
test("add spy item", async () => {
  const result = await createSpyItem(mockSpyItem, mockUserId);
  await expect(result).toMatchObject({
    name: mockSpyItem.name,
  });
});
