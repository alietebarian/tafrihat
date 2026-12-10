import { useMutation, useQueryClient } from "@tanstack/react-query";

import authService from "../../api/authService";
import type { AuthUser, LoginRequest } from "../../types/types";


const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.Login(data),

    onSuccess: (data) => {
      const user: AuthUser = {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
      };

      sessionStorage.setItem("accessToken", data.accessToken);

      sessionStorage.setItem("user", JSON.stringify(user));

      queryClient.setQueryData(["currentUser"], user);
    },
  });
};

export default useLogin;
