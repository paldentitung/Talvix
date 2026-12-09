import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeResume } from "../api/usersApi";
import { currentUserQueryKey } from "./useGetCurrentUser";

export const useRemoveResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeResume,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: currentUserQueryKey,
      });
    },
  });
};
