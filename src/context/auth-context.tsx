import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { api } from "@/services/api";
import { toast } from "sonner";
import type { ILogin } from "@/types/login-types";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (values: ILogin) => Promise<void>;
  logout: () => void;
  token: string | null;
  userId: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const isAuthenticated = !!token;

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);

  const login = async (values: ILogin) => {
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", values);
      if (response.data.access_token) {
        const accessToken = response.data.access_token;
        const userId = response.data.user?.id;

        localStorage.setItem("token", accessToken);
        setToken(accessToken);

        if (userId) {
          localStorage.setItem("userId", userId);
          setUserId(userId);
        }

        toast.success(response.data.message || "Login realizado com sucesso");
        navigate("/agenda");
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erro ao fazer login";
      toast.error(errorMessage);
      console.error("Erro no login:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      setToken(null);
      setUserId(null);
      navigate("/");
      toast.success("Logout realizado com sucesso");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Erro ao fazer logout");
      console.error("Erro ao fazer logout:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
        token,
        userId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}
