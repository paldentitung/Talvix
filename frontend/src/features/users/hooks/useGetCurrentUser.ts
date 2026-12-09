import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/usersApi";

export const currentUserQueryKey = ["currentUser"] as const;

export const useGetCurrentUser = () => {
  return useQuery({
    queryKey: currentUserQueryKey,
    queryFn: getUser,
    select: (response) => response.data,
    retry: false,
  });
};
