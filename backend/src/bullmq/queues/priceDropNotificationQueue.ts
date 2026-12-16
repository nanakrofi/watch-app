import { opts, Queue } from "../config/postgres.js";

export interface PriceDropNotificationJobData {
  priceDrop: string;
  itemId: number;
}

export interface PriceDropNotificationJobResult {
  data: string;
}

export const priceDropNotificationQueue = new Queue<
  PriceDropNotificationJobData,
  PriceDropNotificationJobResult
>("price-drop-notification-queue", opts);
