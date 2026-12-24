import type {
  PriceCheckJobData,
  PriceCheckJobResult,
} from "../queues/priceCheckQueue.js";
import { opts, Worker } from "../config/postgres.js";
import { priceCheckJobProcessor } from "./priceCheckProcessor.js";

const priceCheckWorker = new Worker<PriceCheckJobData, PriceCheckJobResult>(
  "price-check-queue",
  priceCheckJobProcessor,
  opts,
);
