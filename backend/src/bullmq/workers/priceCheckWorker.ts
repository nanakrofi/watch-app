import type {
  PriceCheckJobData,
  PriceCheckJobResult,
} from "../queues/priceCheckQueue.js";
import { opts, Worker } from "../config/postgres.js";
import { getPriceExtraction } from "../../cheerio.js";
import { AddPriceDropNotificationJob, UpsertSpyJob } from "../jobs/jobs.js";
import { createPriceLog } from "../../spyService.js";
import { LOCAL_USER_ID } from "../../constants.js";

const priceCheckWorker = new Worker<PriceCheckJobData, PriceCheckJobResult>(
  "price-check-queue",
  async (job) => {
    const { url, spyPrice } = job.data;
    let priceDrop;
    let fetchedPrice;
    try {
      fetchedPrice = await getPriceExtraction(url);
    } catch (error) {
      throw new Error("Failed to fetch price", {
        cause: error,
      });
    }

    if (fetchedPrice && Number(fetchedPrice) < Number(spyPrice)) {
      if (!job.id) {
        throw new Error("Cannot create a price log without a BullMQ job ID");
      }
      await createPriceLog(job.data.itemId, fetchedPrice, job.id);
      console.log("new price found");
      priceDrop = fetchedPrice;
      try {
        await UpsertSpyJob({ ...job.data, spyPrice: fetchedPrice });
      } catch (error) {
        throw new Error("Failed to update the spy schedule", {
          cause: error,
        });
      }

      try {
        await AddPriceDropNotificationJob({
          priceDrop: priceDrop,
          itemId: job.data.itemId,
          userId: LOCAL_USER_ID,
        });
      } catch (error) {
        throw new Error("Failed to enqueue the price-drop notification", {
          cause: error,
        });
      }
    }

    return { newPrice: priceDrop ?? null, originalSpyPrice: spyPrice };
  },
  opts,
);
