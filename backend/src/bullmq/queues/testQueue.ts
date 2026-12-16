import { opts, Queue } from "../config/postgres.js";

export interface TestJobData {
  testData: string;
}

export interface TestJobResult {
  testResult: string;
}

export const testQueue = new Queue<TestJobData, TestJobResult>(
  "test-queue",
  opts,
);
