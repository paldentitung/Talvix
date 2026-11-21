import { Router } from "express";
import { submitContactController } from "./contact.controller.js";
import { validate } from "../../middleware/validate.middleware.js";
import { contactLimiter } from "../../middleware/rateLimit.middleware.js";
import { contactSchema } from "./contact.validation.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const router = Router();
router.post(
  "/",
  contactLimiter,
  validate(contactSchema),
  asyncHandler(submitContactController),
);

export default router;
