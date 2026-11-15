import express from "express";
import { getWatchItem } from "./cheerio";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});

import { StatusCodes } from "http-status-codes";

app.get("/watchItems", async (req, res) => {
  try {
    const result = await getWatchItem();

    return res.status(StatusCodes.OK).json({ result });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
