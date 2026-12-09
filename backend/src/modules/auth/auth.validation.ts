import { z } from "zod";
import { passwordSchema } from "../../utils/passwordSchema.js";

export const registerSchema = z
  .object({
    password: passwordSchema,
  })
  .passthrough();

export const resetPasswordSchema = z
  .object({
    token: z.string(),
    newPassword: passwordSchema,
  })
  .strict();
