import express from "express";
import { StatusCodes } from "http-status-codes";
import { AddPriceDropNotificationJob } from "../bullmq/jobs/jobs.js";
import { getPriceExtraction } from "../cheerio.js";
import { LOCAL_USER_ID } from "../constants.js";
import { getSpyItem } from "../spyService.js";

export const testRouter = express.Router();

testRouter.post("/test-job-scheduler/:id", async (req, res) => {
  const spyItemId = req.params.id;

  try {
    const spyItem = await getSpyItem(Number(spyItemId));
    if (!spyItem?.id) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "Spy item not found",
      });
    }
    return res.status(StatusCodes.OK).json({
      message: "Created spy job",
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: error instanceof Error ? error.message : "Failed to add job",
    });
  }
});

testRouter.post("/test-price-drop-notification", async (req, res) => {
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

testRouter.post("/test-price", async (req, res) => {
  const url = req.body.url;
  try {
    const result = await getPriceExtraction(url);
    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: error instanceof Error ? error.message : "Failed to add job",
    });
  }
});
