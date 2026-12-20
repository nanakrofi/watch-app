import request from "supertest";
import { expect, test, vi } from "vitest";
import { app } from "../../app";
import { getSpyItemByUser } from "../../spyService";
import { PriceDropProcessor } from "../../bullmq/workers/priceDropProcecssor";
import * as module from "../../priceDropNotifications";
import { MessageCircleAlertIcon } from "lucide-react";
vi.mock(import("../../spyService"), () => ({
  getSpyItemByUser: vi.fn(),
}));
const job = {
  id: "1",
  data: {
    itemId: 1,
    priceDrop: "100",
    userId: "1",
  },
};

test("Worker emits socket with correct data", async () => {
  const spyItem = {
    id: 1,
    name: "shoes",
    sku: "test-sku",
    jobId: "test-job-id",
    url: "https://example.com/shoes",
    image: null,
    brand: null,
    currency: null,
    startedPrice: "10",
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: "1",
  };
  vi.mocked(getSpyItemByUser).mockResolvedValue(spyItem);
  const emitPriceDropSpy = vi
    .spyOn(module, "emitPriceDropNotification")
    .mockResolvedValue(undefined as never);

  await expect(PriceDropProcessor(job)).resolves.toBe(undefined);
  expect(emitPriceDropSpy).toHaveBeenCalledWith(job.data.userId, {
    itemName: spyItem.name,
    priceDrop: job.data.priceDrop,
  });
});

test("processor throws when fail to find item for user", async () => {
  const error = "Failed to enqueue the price-drop notification";
  vi.mocked(getSpyItemByUser).mockResolvedValue(undefined as never);
  await expect(PriceDropProcessor(job)).rejects.toThrow(
    new Error(
      `Spy item ${job.data.itemId} was not found for user ${job.data.userId}`,
    ),
  );
});

test("processor throws when db fail", async () => {
  const error = "db fail";
  vi.mocked(getSpyItemByUser).mockRejectedValue(error);
  await expect(PriceDropProcessor(job)).rejects.toThrow(
    new Error(
      `Failed to find spy item ${job.data.itemId} for user ${job.data.userId}`,
      { cause: error },
    ),
  );
});
