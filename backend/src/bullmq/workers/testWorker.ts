import type { TestJobData, TestJobResult } from "../queues/testQueue.js";
import { opts, Worker } from "../config/postgres.js";

const worker = new Worker<TestJobData, TestJobResult>(
  "test-queue",
  async (job) => {

    return { testResult: `This a test for the string  + ${job.data.testData}` };
  },
  opts,
);
