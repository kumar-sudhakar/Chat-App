
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    // Check backend connection
    useEffect(() => {
        const checkBackend = async () => {
            try {
                if (!backendUrl) {
                    throw new Error("VITE_BACKEND_URL is missing");
                }

                const { data } = await axios.get("/api/status");

                console.log("✅ Backend Connected Successfully:", data);
            } catch (error) {
                console.error(
                    "❌ Backend Connection Failed:",
                    error.response?.data || error.message
                );
            }
        };

        checkBackend();
    }, []);

    // Check logged-in user
    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");

            if (data.success) {
                setAuthUser(data.user);
            } else {
                setAuthUser(null);
                setToken(null);
                localStorage.removeItem("token");
            }
        } catch (error) {
            console.error("Auth check error:", error);
            setAuthUser(null);
        }
    };

    // Login or Signup
    const login = async (state, credentials) => {
        try {
            const { data } = await axios.post(
                `/api/auth/${state}`,
                credentials
            );

            if (data.success) {
                axios.defaults.headers.common["token"] = data.token;

                localStorage.setItem("token", data.token);
                setToken(data.token);
                setAuthUser(data.userData);

                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error("Login error:", error);
            toast.error(
                error.response?.data?.message || error.message
            );
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");

        delete axios.defaults.headers.common["token"];

        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);

        toast.success("Logged out successfully");
    };

    // Update profile
    const updateProfile = async (body) => {
        try {
            const { data } = await axios.put(
                "/api/auth/update-profile",
                body
            );

            if (data.success) {
                setAuthUser(data.user);
                toast.success("Profile updated successfully");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error(
                error.response?.data?.message || error.message
            );
        }
    };

    // Restore authentication on page refresh
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
            checkAuth();
        } else {
            delete axios.defaults.headers.common["token"];
        }
    }, [token]);

    // Connect socket only when authenticated
    useEffect(() => {
        if (!authUser?._id || !token || !backendUrl) return;

        const newSocket = io(backendUrl, {
            query: {
                userId: authUser._id,
            },
        });

        setSocket(newSocket);

        newSocket.on("connect", () => {
            console.log("✅ Socket Connected Successfully:", newSocket.id);
        });

        newSocket.on("connect_error", (error) => {
            console.error("❌ Socket Connection Failed:", error.message);
        });

        newSocket.on("getOnlineUsers", (userIds) => {
            console.log("Online users:", userIds);
            setOnlineUsers(userIds.map(String));
        });

        newSocket.on("disconnect", (reason) => {
            console.log("Socket disconnected:", reason);
        });

        return () => {
            newSocket.disconnect();

            setSocket((currentSocket) =>
                currentSocket === newSocket ? null : currentSocket
            );

            setOnlineUsers([]);
        };
    }, [authUser?._id, token]);

    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
        updateProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
