import type {
  MyData,
  MyResult,
  SpyData,
  SpyResult,
} from "../queues/testQueue.js";
import { opts, Worker } from "../config/postgres.js";

const worker = new Worker<MyData, MyResult>(
  "my-queue",
  async (job) => ({
    testResult: `This a test for the string  + ${job.data.testData}`,
  }),
  opts,
);

const spyWorker = new Worker<SpyData, SpyResult>(
  "spy-queue",
  async (job) => {
    const result = {
      newPrice: `This a test for the item id + ${job.data.itemId} and price is ${job.data.spyPrice}`,
    };
    console.log(result.newPrice);
    return result;
  },
  opts,
);
