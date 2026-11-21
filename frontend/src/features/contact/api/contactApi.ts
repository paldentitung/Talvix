import type { ContactPayload } from "../types/contact.types";
import request from "../../../shared/services/api";

export const submitContact = async (payload: ContactPayload) => {
  await request(
    "/contact",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
    false,
  );
};
