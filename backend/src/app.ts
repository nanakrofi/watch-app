import express from "express";
import cors from "cors";
import { rootRouter } from "./routes/rootRouter";
import { spiesRouter } from "./routes/spiesRouter";
import { testRouter } from "./routes/testRouter";
export const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.use("/", rootRouter);
app.use("/spies", spiesRouter);
app.use("/", testRouter);
