import express from "express";
import { StatusCodes } from "http-status-codes";
import { AddPriceDropNotificationJob } from "../bullmq/jobs/jobs.js";
import { LOCAL_USER_ID } from "../constants.js";

export const testPriceDropNotificationRouter = express.Router();

testPriceDropNotificationRouter.post("/", async (req, res) => {
  const { itemId, priceDrop } = req.body;

  try {
    const job = await AddPriceDropNotificationJob({
      itemId,
      priceDrop,
      userId: LOCAL_USER_ID,
    });
    return res.status(StatusCodes.ACCEPTED).json({
      message: "Price-drop notification job enqueued",
      jobId: job.id,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message:
        error instanceof Error
          ? error.message
          : "Failed to enqueue price-drop notification",
    });
  }
});

