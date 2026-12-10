import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/types";
import agent from "./axios";

const Login = async (data: LoginRequest) => {
  const res = await agent.post<AuthResponse>("/auth/login", data);
  return res.data;
};

const Register = async (data: RegisterRequest) => {
  const res = await agent.post<AuthResponse>("/auth/register", data);
  return res.data;
};

const authService = {
  Login,
  Register,
};

export default authService;
