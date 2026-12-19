import express from "express";
import { StatusCodes } from "http-status-codes";
import { getSpyItem } from "../spyService.js";

export const testJobSchedulerRouter = express.Router();

testJobSchedulerRouter.post("/:id", async (req, res) => {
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

