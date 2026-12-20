import { afterEach, expect, test, vi } from "vitest";
import { priceDropNotificationQueue } from "../../bullmq/queues/priceDropNotificationQueue.js";
import { AddPriceDropNotificationJob } from "../../bullmq/jobs/jobs.js";

afterEach(() => {
  vi.restoreAllMocks();
});

test("upsert spy job passes scheduler data to BullMQ", async () => {
  const addNotificationJobSpy = vi
    .spyOn(priceDropNotificationQueue, "add")
    .mockResolvedValue(undefined as never);

  const data = {
    itemId: 1,
    priceDrop: "100",
    userId: "1",
  };

  await AddPriceDropNotificationJob(data);
  expect(addNotificationJobSpy).toHaveBeenCalledWith("price-drop", data);
});

test("throws error when on notification job failure", async () => {
  const mockReject = new Error("mock reject");
  const addNotificationJobSpy = vi
    .spyOn(priceDropNotificationQueue, "add")
    .mockRejectedValue(new Error("mock reject"));

  const data = {
    itemId: 1,
    priceDrop: "100",
    userId: "1",
  };

  await expect(AddPriceDropNotificationJob(data)).rejects.toThrow(
    new Error("Failed to enqueue the price-drop notification", {
      cause: new Error("mock reject"),
    }),
  );
});
