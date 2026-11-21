import { Request, Response } from "express";
import { publicStatsService } from "./stats.service.js";

export const publicStatsController = async (req: Request, res: Response) => {
  const result = await publicStatsService();
  res.set("Cache-Control", "public, max-age=300");
  res.status(200).json({
    success: true,
    message: "Public stats retrieved successfully",
    data: result,
  });
};
