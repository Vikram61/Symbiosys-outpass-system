import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";
import socket from "../socket/socket";
import { toast } from "react-toastify";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔑 Restore session on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("employee");

    if (token && storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      if (!socket.connected) socket.connect();
      socket.emit("join", parsedUser.id);
    }

    setLoading(false);
  }, []);

  // 🔔 Socket notifications
  useEffect(() => {
    if (!user) return;

    const handleUpdate = (data) => {
      if (data.finalStatus === "approved") toast.success(data.message);
      else if (data.finalStatus === "rejected") toast.error(data.message);
      else toast.info(data.message);

      window.dispatchEvent(new Event("outpass-refresh"));
    };

    socket.on("outpassUpdated", handleUpdate);

    return () => {
      socket.off("outpassUpdated", handleUpdate);
    };
  }, [user]);

  // 🔐 Login
  const login = async (credentials) => {
    const res = await api.post("/auth/login", credentials);
    const { token, employee } = res.data;

    localStorage.setItem("token", token);
    localStorage.setItem("employee", JSON.stringify(employee));

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    setUser(employee);

    if (!socket.connected) socket.connect();
    socket.emit("join", employee.id);
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("employee");

    delete api.defaults.headers.common["Authorization"];

    socket.disconnect();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
