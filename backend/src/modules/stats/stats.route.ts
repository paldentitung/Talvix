import { Router } from "express";
import { publicStatsController } from "./stats.controller.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const router = Router();
router.get("/public", asyncHandler(publicStatsController));

export default router;
