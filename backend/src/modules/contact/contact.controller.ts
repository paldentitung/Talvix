import { Request, Response } from "express";
import { sendContactMessageService } from "./contact.service.js";

export const submitContactController = async (req: Request, res: Response) => {
  const { website, ...data } = req.body;

  // Honeypot: report success so bots don't retry
  if (!website) {
    await sendContactMessageService(data);
  }

  res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data: null,
  });
};
