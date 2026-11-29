import express from "express";
import { getSpyItem } from "./cheerio";
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});

import { StatusCodes } from "http-status-codes";

app.post("/spyItems/preview", async (req, res) => {
  try {
    const { url } = req.body;
    console.log(url);
    const result = await getSpyItem(url);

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
