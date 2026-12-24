import express from "express";

export const rootRouter = express.Router();

rootRouter.get("/", (_req, res) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});
