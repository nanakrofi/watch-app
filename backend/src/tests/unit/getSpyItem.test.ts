import request from "supertest";
import { expect, test, vi } from "vitest";
import { app } from "../../app";
import { getSpyItem } from "../../spyService";
import BigNumber from "bignumber.js";
vi.mock(import("../../spyService"), () => ({
  getSpyItem: vi.fn(),
  createPriceLog: vi.fn(),
  getSpyItemByUser: vi.fn(),
  getSpyItems: vi.fn(),
}));

test("Getting spy item", async () => {
  const spyItem = {
    id: 1,
    name: "shoes",
    sku: "test-sku",
    jobId: "test-job-id",
    url: "https://example.com/shoes",
    image: null,
    brand: null,
    currency: null,
    startedPrice: BigNumber(10),
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: "1",
  };
  vi.mocked(getSpyItem).mockResolvedValue(spyItem);
  const response: any = await request(app)
    .get("/spies/1")
    .set("Accept", "application/json");
  expect(response.headers["content-type"]).toMatch(/json/);
  expect(response.status).toEqual(200);
  expect(response.body.result).toStrictEqual(
    JSON.parse(JSON.stringify(spyItem)),
  );
});
