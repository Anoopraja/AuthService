import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import { developerApi } from "../api/developer.api.js";
import { api, errorMessage } from "../api/client.js";

// ==================== Auth Context ====================

const AuthContext = createContext(null);

// ==================== Auth Provider ====================

export function AuthProvider({ children }) {
  const [developer, setDeveloper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==================== Refresh Developer ====================

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const profile = await developerApi.me();

      setDeveloper(profile);
    } catch (err) {
      setDeveloper(null);

      const status = err?.response?.status;

      if (![401, 403].includes(status)) {
        setError(errorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // ==================== Initialize Authentication ====================

  useEffect(() => {
    refresh();
  }, [refresh]);

  // ==================== Axios Response Interceptor ====================

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,

      (error) => {
        const status = error?.response?.status;
        const requestUrl = error.config?.url || "";

        const isAuthRequest =
          /\/developer\/(login|register)$/.test(requestUrl);

        // Clear the session only for protected unauthorized requests.
        // Login and registration failures should not reset the session.
        if (status === 401 && !isAuthRequest) {
          setDeveloper(null);
        }

        return Promise.reject(error);
      }
    );

    // Remove interceptor on unmount
    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, []);

  // ==================== Developer Login ====================

  async function login(body) {
    await developerApi.login(body);

    // Authentication is managed through an HttpOnly cookie.
    const profile = await developerApi.me();

    setDeveloper(profile);
    setError("");
  }

  // ==================== Developer Logout ====================

  async function logout() {
    await developerApi.logout();

    setDeveloper(null);
  }

  // ==================== Remove Developer Account ====================

  async function removeAccount() {
    await developerApi.remove();

    setDeveloper(null);
  }

  // ==================== Context Value ====================

  const contextValue = {
    developer,
    loading,
    error,
    refresh,
    login,
    logout,
    removeAccount,
  };

  // ==================== Provider ====================

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// ==================== Custom Auth Hook ====================

export const useAuth = () => {
  return useContext(AuthContext);
};