import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await fetch(
                    "http://localhost:3000/api/auth/me",
                    {
                        method: "GET",
                        credentials: "include",
                    },
                );
                if (result.status === 401) {
                    setUser(null);
                    return;
                }
                const data = await result.json();
                if (!result.ok) {
                    setUser(null);
                } else if (data?.usuario) {
                    setUser(data.usuario);
                }
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    const login = (userData) => {
        setUser(userData);
    };
    const logout = async () => {
        try {
            await fetch("http://localhost:3000/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch (error) {
            throw error;
        }
        setUser(null);
    };

    const value = useMemo(
        () => ({ user, loading, login, logout }),
        [user, loading],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de AuthProvider");
    }
    return context;
}
