import express from "express";
import {
  createSpy,
  getSpies,
  getSpyById,
  getSpyPreview,
} from "../controllers/spyController.js";

export const spiesRouter = express.Router();

spiesRouter.post("/preview", getSpyPreview);
spiesRouter.post("/", createSpy);
spiesRouter.get("/:id", getSpyById);
spiesRouter.get("/", getSpies);
