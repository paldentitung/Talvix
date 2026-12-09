import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadResume } from "../api/usersApi";
import { currentUserQueryKey } from "./useGetCurrentUser";

export const useUploadResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resume: File) => uploadResume(resume),

    onSuccess: (response) => {
      queryClient.setQueryData(currentUserQueryKey, (old: any) => {
        if (!old) return old;

        return {
          ...old,
          data: {
            ...old.data,
            resumeUrl: response.data.resumeUrl,
          },
        };
      });
    },
  });
};
