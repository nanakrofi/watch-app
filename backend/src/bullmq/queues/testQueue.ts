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
}

export interface SpyResult {
  newPrice: string;
}

export const queue = new Queue<MyData, MyResult>("my-queue", opts);

export const spyQueue = new Queue<SpyData, SpyResult>("spy-queue", opts);
