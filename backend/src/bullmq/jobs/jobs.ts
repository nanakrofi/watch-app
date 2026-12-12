import { SpyData, spyQueue } from "../queues/testQueue.js";

export const createSpyJob = async (spyData: SpyData) => {
  return spyQueue.upsertJobScheduler(
    `spy-item-${spyData.itemId}`,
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
};
