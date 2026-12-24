import express from "express";
import {
  createSpy,
  getSpies,
  getSpyItemById,
  getSpyPreview,
} from "../controllers/spyController.js";

export const spiesRouter = express.Router();

spiesRouter.post("/preview", getSpyPreview);
spiesRouter.post("/", createSpy);
spiesRouter.get("/:id", getSpyItemById);
spiesRouter.get("/", getSpies);
