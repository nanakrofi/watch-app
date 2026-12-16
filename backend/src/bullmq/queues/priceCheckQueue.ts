import { opts, Queue } from "../config/postgres.js";

export interface PriceCheckJobData {
  spyPrice: string;
  itemId: number;
  jobSchedulerId: string;
  url: string;
}

export interface PriceCheckJobResult {
  newPrice: string | null;
  originalSpyPrice: string;
}

export const priceCheckQueue = new Queue<
  PriceCheckJobData,
  PriceCheckJobResult
>("price-check-queue", opts);
