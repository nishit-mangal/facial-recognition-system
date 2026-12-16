import express from "express";
import { scanPhotos } from "../controllers/photosController.js";

export const photosRouter = express.Router();

photosRouter.post("/scan", scanPhotos);
