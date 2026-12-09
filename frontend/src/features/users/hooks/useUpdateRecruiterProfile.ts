import { useMutation } from "@tanstack/react-query";
import { updateRecruiterProfile } from "../api/usersApi";
import type { UpdateRecruiterProfileRequest } from "../types/user.types";
import { queryClient } from "../../../shared/lib/queryClient";
import { currentUserQueryKey } from "./useGetCurrentUser";

export const useUpdateRecruiterProfile = () => {
  return useMutation({
    mutationFn: (data: UpdateRecruiterProfileRequest) =>
      updateRecruiterProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: currentUserQueryKey });
    },
  });
};
