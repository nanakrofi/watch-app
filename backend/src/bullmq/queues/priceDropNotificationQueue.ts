import { opts, Queue } from "../config/postgres.js";

export interface PriceDropNotificationJobData {
  priceDrop: string;
  itemId: number;
  userId: string;
}

export const priceDropNotificationQueue = new Queue<
  PriceDropNotificationJobData,
  void
>("price-drop-notification-queue", opts);
