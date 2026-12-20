import { expect, test, vi } from "vitest";
import { getPriceExtraction } from "../../cheerio.js";
import { createPriceLog } from "../../spyService.js";
import {
  AddPriceDropNotificationJob,
  UpsertSpyJob,
} from "../../bullmq/jobs/jobs.js";
import { priceCheckJobProcessor } from "../../bullmq/workers/priceCheckProcessor.js";

vi.mock(import("../../cheerio.js"), () => ({
  getPriceExtraction: vi.fn(),
}));

vi.mock(import("../../spyService.js"), async () => ({
  createPriceLog: vi.fn(),
}));

vi.mock(import("../../bullmq/jobs/jobs.js"), () => ({
  AddPriceDropNotificationJob: vi.fn(),
  UpsertSpyJob: vi.fn(),
}));

test("processor does not create price log without job id", async () => {
  vi.mocked(getPriceExtraction).mockResolvedValue("100");

  const job = {
    id: "",
    data: {
      spyPrice: "200",
      itemId: 1,
      jobSchedulerId: "test-scheduler-id",
      url: "https://example.com/shoes",
    },
  };

  await expect(priceCheckJobProcessor(job)).rejects.toThrow(
    "Cannot create a price log without a BullMQ job ID",
  );
});

test("processes a price drop by logging it, updating the schedule, and enqueuing a notification", async () => {
  vi.mocked(getPriceExtraction).mockResolvedValue("100");

  const job = {
    id: "test-job-id",
    data: {
      spyPrice: "200",
      itemId: 1,
      jobSchedulerId: "test-scheduler-id",
      url: "https://example.com/shoes",
    },
  };
  const result = await priceCheckJobProcessor(job);

  expect(result).toStrictEqual({ newPrice: "100", originalSpyPrice: "200" });
  expect(createPriceLog).toHaveBeenCalledWith(job.data.itemId, "100", job.id);
  expect(UpsertSpyJob).toHaveBeenCalledWith({
    spyPrice: "100",
    itemId: job.data.itemId,
    jobSchedulerId: job.data.jobSchedulerId,
    url: job.data.url,
  });
  expect(AddPriceDropNotificationJob).toHaveBeenCalledWith({
    priceDrop: "100",
    itemId: job.data.itemId,
    userId: "1",
  });
});
