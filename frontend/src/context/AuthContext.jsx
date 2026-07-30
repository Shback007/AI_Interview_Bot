import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    function login(token, user = null) {

        localStorage.setItem("token", token);

        setToken(token);

        if(user){
            setUser(user);
        }
    }

    function logout() {

        localStorage.removeItem("token");

        setToken(null);

        setUser(null);
    }

    const value = {

        user,

        token,

        login,

        logout,

        isAuthenticated: !!token
    };

    return (

        <AuthContext.Provider value={value}>

            {children}

        </AuthContext.Provider>

    );
}

export { AuthProvider };

export function useAuth() {
    return useContext(AuthContext);
}