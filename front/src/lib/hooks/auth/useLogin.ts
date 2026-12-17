import { useMutation, useQueryClient } from "@tanstack/react-query";

import authService from "../../api/authService";
import type { AuthUser, LoginRequest } from "../../types/types";
import { useAuth } from "../../../features/context/useAuth";


const useLogin = () => {
  const queryClient = useQueryClient();
  const { login } = useAuth()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.Login(data),

    onSuccess: (data) => {
      const user: AuthUser = {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        role: data.role
      };

      login(data.accessToken, user)

      queryClient.setQueryData(["currentUser"], user);
    },
  });
};

export default useLogin;
