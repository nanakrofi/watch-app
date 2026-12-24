import { opts, Worker } from "../config/postgres.js";
import { emitPriceDropNotification } from "../../priceDropNotifications.js";
import { getSpyItemByUser } from "../../spyService.js";
import type { PriceDropNotificationJobData } from "../queues/priceDropNotificationQueue.js";
import { PriceDropProcessor } from "./priceDropProcecssor.js";

const notificationWorker = new Worker<PriceDropNotificationJobData, void>(
  "price-drop-notification-queue",
  PriceDropProcessor,
  opts,
);
