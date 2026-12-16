import {
  AlertData,
  notificationQueue,
  SpyData,
  spyQueue,
} from "../queues/appQueues.js";

export const UpsertSpyJob = (spyData: SpyData) => {
  return spyQueue.upsertJobScheduler(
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
};

export const AddPriceDropNotificationJob = (data: AlertData) => {
  return notificationQueue.add("price-drop", {
    itemId: data.itemId,
    priceDrop: data.priceDrop,
  });
};
