import { useMutation } from "@tanstack/react-query";
import { addCandidateEducation } from "../api/usersApi";
import type { AddCandidateEducationInput } from "../types/user.types";
import { queryClient } from "../../../shared/lib/queryClient";
import { currentUserQueryKey } from "./useGetCurrentUser";
export const useAddEducation = () => {
  return useMutation({
    mutationFn: (data: AddCandidateEducationInput) =>
      addCandidateEducation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: currentUserQueryKey,
      });
    },
  });
};
