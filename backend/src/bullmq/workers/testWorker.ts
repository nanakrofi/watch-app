import type {
  MyData,
  MyResult,
  SpyData,
  SpyResult,
} from "../queues/testQueue.js";
import { opts, Worker } from "../config/postgres.js";
import { getPriceExtraction } from "../../cheerio.js";
import { UpsertSpyJob } from "../jobs/jobs.js";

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
    const { url, spyPrice } = job.data;
    try {
      const fetchedPrice = await getPriceExtraction(url);
      //create history log
      if (fetchedPrice && Number(fetchedPrice) < Number(spyPrice)) {
        UpsertSpyJob({ ...job.data, spyPrice: fetchedPrice });
      }
    } catch (error) {
      throw error;
    }

    const result = {
      newPrice: `This a test for the item id + ${job.data.itemId} and price is ${job.data.spyPrice}`,
    };
    console.log(result.newPrice);
    return result;
  },
  opts,
);
