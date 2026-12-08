import { opts, Queue } from "../config/postgres.js";

export interface MyData {
  testData: string;
}

export interface MyResult {
  testResult: string;
}

export const queue = new Queue<MyData, MyResult>("my-queue", opts);
