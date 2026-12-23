import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadResume } from "../api/usersApi";
import { currentUserQueryKey } from "./useGetCurrentUser";
import type { ApiResponse } from "../../../shared/types/api.types";
import type { User } from "../types/user.types";

export const useUploadResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resume: File) => uploadResume(resume),

    onSuccess: (response) => {
      queryClient.setQueryData<ApiResponse<User>>(
        currentUserQueryKey,
        (old) => {
          if (!old) return old;

          return {
            ...old,
            data: {
              ...old.data,
              resumeUrl: response.data.resumeUrl,
            },
          };
        },
      );
    },
  });
};
