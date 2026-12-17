import { createContext, useState, type ReactNode } from "react";

interface User {
    userId: string;
    email: string;
    fullName: string;
    role: string;
}

export interface AuthContextType {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;

    login: (token: string, user: User) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [token, setToken] = useState<string | null>(
        () => sessionStorage.getItem("accessToken")
    );

    const [user, setUser] = useState<User | null>(() => {
        const storedUser = sessionStorage.getItem("user");

        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (token: string, user: User) => {
        sessionStorage.setItem("accessToken", token);
        sessionStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setUser(user);
    };

    const logout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated: !!token,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}