import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthed, setIsAuthed] = useState(
    localStorage.getItem("isAuthed") === "true"
  );

  const login = () => {
    localStorage.setItem("isAuthed", "true");
    setIsAuthed(true);
  };

  const logout = () => {
    localStorage.removeItem("isAuthed");
    setIsAuthed(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthed, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
