import { opts, Queue } from "../config/postgres.js";

export interface MyData {
  testData: string;
}

export interface MyResult {
  testResult: string;
}

export interface SpyData {
  spyPrice: string;
  itemId: number;
  jobSchedulerId: string;
  url: string;
}

export interface SpyResult {
  newPrice: string | null;
  originalSpyPrice: string;
}

export interface AlertData {
  priceDrop: string;
  itemId: number;
}
export interface AlertResult {
  data: string;
}
export const queue = new Queue<MyData, MyResult>("my-queue", opts);

export const spyQueue = new Queue<SpyData, SpyResult>("spy-queue", opts);

export const notificationQueue = new Queue<AlertData, AlertResult>(
  "notification-queue",
  opts,
);
