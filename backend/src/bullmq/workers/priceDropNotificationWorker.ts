import { opts, Worker } from "../config/postgres.js";
import { emitPriceDropNotification } from "../../priceDropNotifications.js";
import { getSpyItemByUser } from "../../spyService.js";
import type { PriceDropNotificationJobData } from "../queues/priceDropNotificationQueue.js";

const notificationWorker = new Worker<PriceDropNotificationJobData, void>(
  "price-drop-notification-queue",
  async (job) => {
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
  },
  opts,
);
