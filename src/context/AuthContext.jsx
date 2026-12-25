import { createContext, useState, useEffect } from "react";
import API from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = async (email, password) => {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", response.data.token);
    setUser(response.data.user);

    return response.data;
  };

  const signup = async (fullName, email, password) => {
    const response = await API.post("/auth/signup", {
      fullName,
      email,
      password,
    });

    console.log("Signup user:", response.data.user);
    console.log("Token received:", Boolean(response.data.token));

    localStorage.setItem("token", response.data.token);
    setUser(response.data.user);

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const deactivateAccount = async (password) => {
    const response = await API.patch("/auth/deactivate", {
      password,
    });

    logout();

    return response.data;
  };

  const deleteAccount = async (password) => {
    const response = await API.delete("/auth/delete-account", {
      data: {
        password,
        confirmation: "DELETE",
      },
    });

    logout();

    return response.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        deactivateAccount,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
