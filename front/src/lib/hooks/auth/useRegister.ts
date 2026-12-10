import { useMutation, useQueryClient } from "@tanstack/react-query";

import authService from "../../api/authService";
import type { AuthUser, RegisterRequest } from "../../types/types";

// import type { RegisterRequest, AuthUser } from "../../types/auth";

const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.Register(data),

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

export default useRegister;
