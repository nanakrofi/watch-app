import {
  PriceCheckJobData,
  priceCheckQueue,
} from "../queues/priceCheckQueue.js";
import {
  priceDropNotificationQueue,
  PriceDropNotificationJobData,
} from "../queues/priceDropNotificationQueue.js";

export const UpsertSpyJob = (spyData: PriceCheckJobData) => {
  return priceCheckQueue.upsertJobScheduler(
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

export const AddPriceDropNotificationJob = (
  data: PriceDropNotificationJobData,
) => {
  return priceDropNotificationQueue.add("price-drop", {
    itemId: data.itemId,
    priceDrop: data.priceDrop,
  });
};
