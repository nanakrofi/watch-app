import "dotenv/config";
import { createPostgresBackend, withBackend } from "bullmq";

export const opts = {
  connection: {
    connectionString: process.env.DATABASE_URL!,
    max: 10, // pool size
    schema: "bullmq", // see "Schema" below
  },
};
export const { Queue, Worker, QueueEvents } = withBackend(
  createPostgresBackend,
);
