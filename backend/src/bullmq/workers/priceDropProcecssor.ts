import { Job } from "bullmq";
import { emitPriceDropNotification } from "../../priceDropNotifications";
import { getSpyItemByUser } from "../../spyService";
import { PriceDropNotificationJobData } from "../queues/priceDropNotificationQueue";

export const PriceDropProcessor = async (
  job: Pick<Job<PriceDropNotificationJobData, void>, "id" | "data">,
) => {
  let item;
  try {
    item = await getSpyItemByUser(job.data.itemId, job.data.userId);
  } catch (error) {
    throw new Error(
      `Failed to find spy item ${job.data.itemId} for user ${job.data.userId}`,
      { cause: error },
    );
  }

  if (!item) {
    throw new Error(
      `Spy item ${job.data.itemId} was not found for user ${job.data.userId}`,
    );
  }

  emitPriceDropNotification(job.data.userId, {
    itemName: item.name,
    priceDrop: job.data.priceDrop,
  });
};
