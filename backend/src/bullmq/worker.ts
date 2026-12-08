import type { MyData, MyResult } from "./queue.js";
import { opts, Worker } from "./config.js";

const worker = new Worker<MyData, MyResult>(
  "my-queue",
  async (job) => ({
    testResult: `This a test for the string  + ${job.data.testData}`,
  }),
  opts,
);
