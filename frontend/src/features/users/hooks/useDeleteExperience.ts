import { useMutation } from "@tanstack/react-query";
import { deleteCandidateExperience } from "../api/usersApi";
import { queryClient } from "../../../shared/lib/queryClient";
import { currentUserQueryKey } from "./useGetCurrentUser";

export const useDeleteExperience = () => {
  return useMutation({
    mutationFn: (experienceId: string) =>
      deleteCandidateExperience(experienceId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: currentUserQueryKey,
      });
    },
  });
};
