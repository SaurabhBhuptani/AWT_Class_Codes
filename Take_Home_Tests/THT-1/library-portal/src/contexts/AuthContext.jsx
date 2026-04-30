import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { addUser, getUsers } from "../services/libraryService";
import { readStorage, removeStorage, writeStorage } from "../services/storage";
import { uid } from "../utils/helpers";

const AUTH_KEY = "lms_auth";

const initialAuth = () => {
  const stored = readStorage(AUTH_KEY, null);
  return (
    stored || {
      token: null,
      role: null,
      user: null,
    }
  );
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(initialAuth);

  useEffect(() => {
    if (auth?.token) writeStorage(AUTH_KEY, auth);
    else removeStorage(AUTH_KEY);
  }, [auth]);

  const login = async ({ email, password, role }) => {
    if (!email || !password || !role) {
      throw new Error("All login fields are required");
    }

    const users = await getUsers();
    const existing = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    const user =
      existing ||
      {
        id: uid(),
        name: email.split("@")[0],
        email,
        role,
        status: "Active",
        department: role === "student" ? "Student" : "Library",
        joinedAt: new Date().toISOString(),
        borrowedBooks: [],
      };

    if (!existing) {
      await addUser(user);
    }

    const session = {
      token: `demo-${uid()}`,
      role,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
      },
    };

    setAuth(session);
    return session;
  };

  const registerUser = async ({ name, email, password, role }) => {
    if (!name || !email || !password || !role) {
      throw new Error("All registration fields are required");
    }

    const users = await getUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      throw new Error("Email already registered");
    }

    const user = await addUser({
      name,
      email,
      role,
      status: "Active",
      department: role === "student" ? "Student" : "Library",
    });

    const session = {
      token: `demo-${uid()}`,
      role,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
      },
    };

    setAuth(session);
    return session;
  };

  const logout = () => {
    setAuth({ token: null, role: null, user: null });
  };

  const value = useMemo(
    () => ({
      auth,
      isAuthenticated: Boolean(auth?.token),
      login,
      registerUser,
      logout,
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
