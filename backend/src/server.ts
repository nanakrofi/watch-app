import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { StatusCodes } from "http-status-codes";
import { createSpyItem, getSpyItem, getSpyItems } from "./spyService.js";
import { getPriceExtraction, getSpyExtraction } from "./cheerio.js";
import type { SpyItem } from "./cheerio.js";
import { testQueue } from "./bullmq/queues/testQueue.js";
import { UpsertSpyJob } from "./bullmq/jobs/jobs.js";
import { Server } from "socket.io";
import { emitPriceDropNotification } from "./priceDropNotifications.js";

const app = express();
const server = createServer(app);
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});
export const LOCAL_USER_ID = "1";

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});

app.post("/spies/preview", async (req, res) => {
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

app.post("/spies", async (req, res) => {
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

app.get("/spies/:id", async (req, res) => {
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

app.get("/spies", async (req, res) => {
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

app.post("/test-job", async (req, res) => {
  const testMyData = req.body;
  try {
    await testQueue.add("testJob", { testData: "first job" });
    await testQueue.add("testJob", { testData: "second job" });
    return res.status(StatusCodes.OK).json({
      message: "Jobs added successfully",
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: error instanceof Error ? error.message : "Failed to add job",
    });
  }
});

app.post("/test-job-scheduler/:id", async (req, res) => {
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

app.post("/test-price", async (req, res) => {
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

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

io.on("connection", (socket) => {
  console.log("a user connected");
  const userId = "2";
  socket.join(userId);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

app.post("/test-emit", async (req, res) => {
  //emitPriceDropNotification("some data");
  return res.status(StatusCodes.OK).json();
});
