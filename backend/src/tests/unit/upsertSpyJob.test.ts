import { afterEach, expect, test, vi } from "vitest";
import { priceCheckQueue } from "../../bullmq/queues/priceCheckQueue.js";
import { UpsertSpyJob } from "../../bullmq/jobs/jobs.js";

afterEach(() => {
  vi.restoreAllMocks();
});

test("upsert spy job passes scheduler data to BullMQ", async () => {
  const upsertJobSchedulerSpy = vi
    .spyOn(priceCheckQueue, "upsertJobScheduler")
    .mockResolvedValue(undefined as never );

  const spyData = {
    spyPrice: "200",
    itemId: 1,
    jobSchedulerId: "test-scheduler-id",
    url: "https://example.com/shoes",
  };

  await UpsertSpyJob(spyData);

  expect(upsertJobSchedulerSpy).toHaveBeenCalledWith(
    spyData.jobSchedulerId,
    { every: 30000 },
    {
      name: "spy-on-item",
      data: spyData,
      opts: {
        backoff: 3,
        attempts: 5,
        removeOnFail: 1000,
      },
    },
  );
});
