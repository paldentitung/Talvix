import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import { updateAvatar } from "../api/usersApi";
import { currentUserQueryKey } from "./useGetCurrentUser";
import { queryClient } from "../../../shared/lib/queryClient";

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: (avatar: File) => updateAvatar(avatar),

    onSuccess: () => {
      toast.success("Avatar updated successfully");

      queryClient.invalidateQueries({
        queryKey: currentUserQueryKey,
      });
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update avatar");
    },
  });
};
