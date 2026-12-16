import type { TestJobData, TestJobResult } from "../queues/testQueue.js";
import { opts, Worker } from "../config/postgres.js";

const notificationworker = new Worker<TestJobData, TestJobResult>(
  "test-queue",
  async (job) => ({
    testResult: "implement emitting/broadcast to socket",
  }),
  opts,
);
