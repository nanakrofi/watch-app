import express from "express";
import { StatusCodes } from "http-status-codes";
import { createSpyItem, getSpyItem, getSpyItems } from "../spyService.js";
import { getSpyExtraction } from "../cheerio.js";
import type { SpyItem } from "../cheerio.js";
import { UpsertSpyJob } from "../bullmq/jobs/jobs.js";
import { LOCAL_USER_ID } from "../constants.js";

export const spiesRouter = express.Router();

spiesRouter.post("/preview", async (req, res) => {
  try {
    const { url } = req.body;
    console.log(url);
    const result = await getSpyExtraction(url);

    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
});

spiesRouter.post("/", async (req, res) => {
  const spyItem: SpyItem & { url: string } = req.body;
  try {
    const result = await createSpyItem(spyItem, LOCAL_USER_ID);
    await UpsertSpyJob({
      itemId: result?.id,
      spyPrice: result.startedPrice,
      jobSchedulerId: result.jobId,
      url: spyItem.url,
    });
    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message:
        error instanceof Error ? error.message : "Failed to create spy item",
    });
  }
});

spiesRouter.get("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const numberId = Number(id);
    const result = await getSpyItem(numberId);

    if (!result) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "Spy item not found",
      });
    }

    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message:
        error instanceof Error ? error.message : "Failed to find spy item",
    });
  }
});

spiesRouter.get("/", async (_req, res) => {
  try {
    const result = await getSpyItems();
    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message:
        error instanceof Error ? error.message : "No spy items available",
    });
  }
});

