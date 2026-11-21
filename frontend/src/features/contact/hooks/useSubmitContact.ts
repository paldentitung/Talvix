import { useMutation } from "@tanstack/react-query";
import { submitContact } from "../api/contactApi";

export const useSubmitContact = () =>
  useMutation({ mutationFn: submitContact });
