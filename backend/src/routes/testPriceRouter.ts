import express from "express";
import { StatusCodes } from "http-status-codes";
import { getPriceExtraction } from "../cheerio.js";

export const testPriceRouter = express.Router();

testPriceRouter.post("/", async (req, res) => {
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

