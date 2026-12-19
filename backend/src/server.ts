import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { initializeIo } from "./io.js";
import { LOCAL_USER_ID } from "./constants.js";
import { rootRouter } from "./routes/rootRouter.js";
import { spiesRouter } from "./routes/spiesRouter.js";
import { testJobSchedulerRouter } from "./routes/testJobSchedulerRouter.js";
import { testPriceDropNotificationRouter } from "./routes/testPriceDropNotificationRouter.js";
import { testPriceRouter } from "./routes/testPriceRouter.js";

const app = express();
const server = createServer(app);
export const io = initializeIo(server);
export { LOCAL_USER_ID };

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.use("/", rootRouter);
app.use("/spies", spiesRouter);
app.use("/test-job-scheduler", testJobSchedulerRouter);
app.use("/test-price-drop-notification", testPriceDropNotificationRouter);
app.use("/test-price", testPriceRouter);

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

io.on("connection", (socket) => {
  console.log("a user connected");
  const userId = LOCAL_USER_ID;
  socket.join(userId);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});
