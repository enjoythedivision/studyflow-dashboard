import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, login, logout } from "../api/authApi";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCurrentUser() {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setIsLoadingUser(false);
      }
    }

    loadCurrentUser();
  }, []);

  useEffect(() => {
    function handleSessionExpired() {
      setUser(null);
    }

    window.addEventListener("session-expired", handleSessionExpired);

    return () => {
      window.removeEventListener("session-expired", handleSessionExpired);
    };
  }, []);

  async function handleLogin(email, password) {
    await login(email, password);
    const currentUser = await getCurrentUser();
    setUser(currentUser);
  }

  function handleLogout() {
    logout();
    setUser(null);
    navigate("/login");
  }

  return { user, isLoadingUser, handleLogin, handleLogout };
}
